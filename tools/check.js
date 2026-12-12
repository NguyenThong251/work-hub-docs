// Static consistency checks for the data files loaded by the documentation page.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..', 'docs');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const context = vm.createContext({});
for (const file of ['notes.js', 'guide.js', 'operations.js', 'practice.js', 'cases-ui.js']) {
  assert.ok(html.includes('src="' + file + '"'));
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, {filename:file, timeout:1000});
}
const data = JSON.parse(vm.runInContext('JSON.stringify({notes,stages,chapters,forms,situations,practice,applyTo,profile,delivery})', context));
const {notes, stages, chapters, forms, situations, practice, applyTo, profile, delivery} = data;
assert.deepEqual(stages.map(s => s.cmd), [
  'project adopt','onboard','delivery.json','code + test','review','verify','pre-push','gate'
]);
assert.ok(delivery.done.every(c => profile.checks[c.check]));
assert.equal(forms.length,7);
assert.deepEqual(JSON.parse(forms[5][3]),profile);
assert.deepEqual(JSON.parse(forms[6][3]),delivery);
const keys = new Set(notes.map(n=>n.id));
assert.equal(keys.size,9);
assert.deepEqual(new Set(Object.keys(practice)),keys);
const readme = fs.readFileSync(path.join(root,'..','README.md'),'utf8');
for (const [id,c] of Object.entries(practice)) {
  assert.ok(stages[applyTo[id][1]] && forms[c.template-1],id);
  assert.ok(readme.includes('#case-'+id+')'),id);
  for (const k of ['title','brief','method','prompt','artifact','sample','stop'])
    assert.ok(c[k].trim(),id+' '+k);
  assert.ok(c.steps.length>=3 && c.steps.some(([n])=>n!==null),id);
  for (const [n,label,body] of c.steps)
    assert.ok((n===null||stages[n-1]) && label && body,id);
}
assert.ok(JSON.parse(practice.speckit.sample).done.every(c=>profile.checks[c.check]));
for (const s of stages) {
  assert.ok(s.action && s.engine && s.code && s.output && s.stop && s.source && forms[s.template]);
  assert.ok(s.refs.every(id => keys.has(id)));
}
for (const [, , , refs, k] of situations) assert.ok(forms[k] && refs.every(id => keys.has(id)));
const routes=new Set(['ap-dung','ci-gate','tong-quan','tinh-huong','mau','danh-sach',...Object.keys(chapters)]);
for (const [name,items] of Object.entries({'buoc':stages,'mau':forms,'tinh-huong':situations}))
  items.forEach((_,i)=>routes.add(name+'-'+(i+1)));
for (const ch of Object.values(chapters))
  for(const [, , , target] of ch.sections) assert.ok(routes.has(target), target);
console.log('Checked workflow steps, nine community guides, templates and cross-references.');
