// Offline regression: delayed responses must not relabel the selected car.
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

test('model selection refreshes the matching metadata and ignores stale responses', async () => {
  const el = () => ({style:{}, append(){}, replaceChildren(){}, setAttribute(){}});
  const nodes = new Map();
  const byId = id => { if (!nodes.has(id)) nodes.set(id, el()); return nodes.get(id); };
  const model = byId('model'); model.value='coupe'; model.selectedOptions=[{text:'Coupe'}];
  const requests=[];
  vm.runInNewContext(fs.readFileSync(require.resolve('./site.js'),'utf8'), {
    document:{getElementById:byId,createElement:el,querySelector:s=>s==='fieldset'?el():{value:'profile'}},
    matchMedia:()=>({matches:false}), fetch:url=>new Promise(resolve=>requests.push({url,resolve}))
  });
  model.value='rally'; model.selectedOptions=[{text:'Rally hatch'}]; const change=model.onchange();
  assert.deepEqual(requests.map(r=>r.url), ['assets/profile-drive.json','assets/profile-drive-rally.json']);
  const reply=source=>({ok:true,json:async()=>({source,first:'2025-03-01',last:'2026-03-01',active_days:42,days:366})});
  requests[1].resolve(reply('rally-owner')); await change;
  requests[0].resolve(reply('coupe-owner')); await new Promise(setImmediate);
  assert.equal(byId('name').textContent,'@rally-owner');
});
