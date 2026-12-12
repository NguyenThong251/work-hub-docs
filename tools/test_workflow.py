"""Run a disposable Work Hub workflow. No network remote or approval data is used."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile


def run(cli, tmp):
    env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}
    env.update(WORKHUB_PROJECTS=str(tmp / "projects"), GIT_CONFIG_GLOBAL=os.devnull,
               GIT_CONFIG_NOSYSTEM="1", GIT_TERMINAL_PROMPT="0")
    repo = tmp / "projects" / "demo" / "discount"

    def command(*args, cwd=repo, expected=0):
        p = subprocess.run(args, cwd=cwd, env=env, capture_output=True, text=True, timeout=45)
        if p.returncode != expected:
            raise RuntimeError(f"Unexpected exit {p.returncode} for {args[0]}\n{p.stderr}\n{p.stdout}")
        return p.stdout.strip()

    def hub(*args, expected=0):
        return json.loads(command(sys.executable, "-B", cli, *args, cwd=tmp, expected=expected))

    def check(value, expected):
        if value != expected:
            raise ValueError(f"Unexpected workflow state {value!r}, wanted {expected!r}")

    def commit(title):
        command("git", "add", "-A")
        command("git", "-c", "user.name=Example", "-c", "user.email=demo@example.invalid",
                "commit", "-qm", title)
        return command("git", "rev-parse", "HEAD")

    project = hub("project", "new", "demo/discount")
    check(Path(project["path"]), repo)
    check(project["hook"], "installed")
    check(project["status"], "ready")
    (repo / ".workhub/profile.json").write_text(json.dumps({
        "version": 1, "rules": ["Never return a negative price."],
        "checks": {"unit": ["python3", "-m", "unittest", "-q"]}, "approvals": 1}))
    price = repo / "discount.py"
    price.write_text("def total(price, discount):\n    return price - discount\n")
    base = commit("chore: create the pricing fixture")
    command("git", "switch", "-qc", "fix/discount")
    context = hub("onboard", "--path", repo)
    check(context["head"], base)
    check(context["delivery"], None)
    check(context["branch"], "fix/discount")
    (repo / ".workhub/delivery.json").write_text(json.dumps({
        "goal": "Clamp the discounted price at zero",
        "done": [{"criterion": "Subtract 120 from 100 and return zero", "check": "unit"}]}))
    (repo / "test_discount.py").write_text(
        "import unittest\nfrom discount import total\n\n"
        "class PriceTest(unittest.TestCase):\n"
        "    def test_total(self):\n"
        "        self.assertEqual(total(100, 120), 0)\n"
        "        self.assertEqual(total(100, 20), 80)\n")
    first = commit("test: cover discounts above the original price")
    remote = tmp / "local.git"
    command("git", "init", "--bare", "-q", str(remote))

    def observe(head, action, status, exit_code):
        data = hub(action, "--path", repo, "--base", "main", "--head", "HEAD", expected=exit_code)
        check((data["base"], data["head"], data["status"]), (base, head, status))
        return data

    observe(first, "review", "needs_review", 0)
    failure = observe(first, "verify", "changes_requested", 1)
    check(failure["tests"], "failed")
    check(failure["results"]["unit"]["exit_code"], 1)
    command("git", "push", str(remote), "HEAD:refs/heads/fix/discount", expected=1)
    check(command("git", "ls-remote", str(remote)), "")
    price.write_text("def total(price, discount):\n    return max(0, price - discount)\n")
    final = commit("fix: clamp discounted totals at zero")
    observe(final, "review", "needs_review", 0)
    success = observe(final, "verify", "ready_for_review", 0)
    check(success["results"]["unit"]["exit_code"], 0)
    command("git", "push", str(remote), "HEAD:refs/heads/fix/discount")
    check(command("git", "--git-dir", str(remote), "rev-parse", "fix/discount"), final)
    gate = observe(final, "gate", "insufficient_evidence", 1)
    check(gate["missing"], ["independent approvals: 0/1"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cli", type=Path, help="Path to a trusted workhub.py")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="workflow-test-") as directory:
        run(args.cli.expanduser().resolve(strict=True), Path(directory).resolve())
    print("Workflow test passed on a disposable local repository.")
