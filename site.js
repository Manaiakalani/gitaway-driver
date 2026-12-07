'use strict';
const $ = id => document.getElementById(id);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const colors = ['#30243c','#692bd7','#b13bee','#fe2d96','#fd9a3e'];
const dates = new Intl.DateTimeFormat('en', {month:'short', day:'numeric', year:'numeric', timeZone:'UTC'});
let mode = 'profile', manual = null, requestId = 0;
const assetPath = () => `assets/${mode}-drive${$('model').value==='coupe'?'':'-'+$('model').value}`;
function paint() {
  const path = assetPath(), still = manual ?? motion.matches;
  $('poster').media = still ? 'all' : 'not all';
  $('poster').srcset = path+'.png'; $('mobile').srcset = path+'-mobile.webp?v=chassis'; $('desktop').srcset = path+'.webp?v=chassis';
  $('road').src = path+(still ? '.png' : '.gif');
  $('road').alt = `${mode==='commit'?'Repository commits':'Profile contributions'} by day, ${still?'fully revealed':'revealed by a drifting '+$('model').selectedOptions[0].text.toLowerCase()}.`;
  $('motion').setAttribute('aria-pressed',String(still));
}
async function select(key) {
  const id=++requestId; mode = key; paint(); const repo = key==='commit';
  const labels = repo ? ['0','1–2','3–5','6–9','10+'] : ['Less','','','','More'];
  $('legend').replaceChildren(...labels.map((text,i)=>{const s=document.createElement('span'), dot=document.createElement('i');dot.style.background=colors[i];s.append(dot,text);return s}));
  $('name').textContent=repo?'Repository commits':'Profile contributions'; $('range').textContent=''; $('stats').textContent='Loading snapshot…';
  try {
    const r=await fetch(`${assetPath()}.json`); if(!r.ok)throw Error(); const d=await r.json(); if(id!==requestId)return;
    $('name').textContent=repo?d.source:'@'+d.source;
    $('range').textContent=[d.first,d.last].map(x=>dates.format(new Date(x+'T00:00:00Z'))).join(' – ');
    $('stats').textContent=repo?`${d.commits} default-branch commits across ${d.active_days} active days. Each tile is one UTC day.`:`${d.active_days} active days out of ${d.days}. Colors follow GitHub’s public contribution levels.`;
  } catch {if(id===requestId)$('stats').textContent='Snapshot details unavailable. Serve this folder over HTTP and check the generated JSON file.'}
}
document.querySelector('fieldset').onchange=e=>select(e.target.value);
$('model').onchange=()=>select(mode);
$('motion').onclick=()=>{manual=!(manual??motion.matches);paint()}; motion.onchange=()=>{manual=null;paint()};
select(document.querySelector('input[name=mode]:checked').value);
