const trace = [
  {
    "rev": "\u2014",
    "action": "project new",
    "status": "ready",
    "hook": "installed"
  },
  {
    "rev": "B",
    "action": "onboard",
    "status": "fix/discount",
    "delivery": null
  },
  {
    "rev": "H1",
    "action": "review",
    "status": "needs_review",
    "tests": "not_run"
  },
  {
    "rev": "H1",
    "action": "verify",
    "status": "changes_requested",
    "tests": "failed",
    "unit": 1
  },
  {
    "rev": "H1",
    "action": "git push",
    "status": "blocked"
  },
  {
    "rev": "H2",
    "action": "review",
    "status": "needs_review",
    "tests": "not_run"
  },
  {
    "rev": "H2",
    "action": "verify",
    "status": "ready_for_review",
    "tests": "passed",
    "unit": 0
  },
  {
    "rev": "H2",
    "action": "git push",
    "status": "pushed"
  },
  {
    "rev": "H2",
    "action": "gate",
    "status": "insufficient_evidence",
    "tests": "passed",
    "unit": 0,
    "missing": [
      "independent approvals: 0/1"
    ]
  }
];
