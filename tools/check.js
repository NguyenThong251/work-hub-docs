// Static consistency checks for the data files loaded by the documentation page.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..', 'docs');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const context = vm.createContext({});
for (const file of ['notes.js', 'guide.js', 'operations.js', 'trace.js']) {
  assert.ok(html.includes('src="' + file + '"'));
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, {filename:file, timeout:1000});
}
const data = JSON.parse(vm.runInContext('JSON.stringify({notes,stages,chapters,forms,situations,trace,eventNotes,applyTo,profile,delivery})', context));
const {notes, stages, chapters, forms, situations, trace, eventNotes, applyTo, profile, delivery} = data;
assert.deepEqual(stages.map(s => s.cmd), [
  'project adopt','onboard','delivery.json','code + test','review','verify','pre-push','gate'
]);
assert.ok(delivery.done.every(c => profile.checks[c.check]));
assert.equal(forms.length,7);
assert.deepEqual(JSON.parse(forms[5][3]),profile);
assert.deepEqual(JSON.parse(forms[6][3]),delivery);
assert.equal(trace.length,9);
assert.equal(trace.length,eventNotes.length);
assert.deepEqual(trace.filter(e=>e.action==='verify').map(e=>e.unit), [1,0]);
assert.deepEqual(trace.filter(e=>e.action==='git push').map(e=>e.status), ['blocked','pushed']);
assert.equal(trace.at(-1).status,'insufficient_evidence');
assert.deepEqual(trace.at(-1).missing,['independent approvals: 0/1']);
const keys = new Set(notes.map(n=>n.id));
for (const id of keys) assert.ok(stages[applyTo[id][1]]);
for (const s of stages) {
  assert.ok(s.action && s.engine && s.code && s.output && s.stop && s.source && forms[s.template]);
  assert.ok(s.refs.every(id => keys.has(id)));
}
for (const [, , , refs, k] of situations) assert.ok(forms[k] && refs.every(id => keys.has(id)));
const routes=new Set(['nhat-ky','tong-quan','tinh-huong','mau','danh-sach',...Object.keys(chapters)]);
for (const [name,items] of Object.entries({'buoc':stages,'mau':forms,'tinh-huong':situations}))
  items.forEach((_,i)=>routes.add(name+'-'+(i+1)));
for (const ch of Object.values(chapters))
  for(const [, , , target] of ch.sections) assert.ok(routes.has(target), target);
console.log('Checked workflow steps, examples, CLI trace, templates and cross-references.');
