// Agentic SOC Lab engine.
// evaluate() is carried over unchanged from the original lab so the 14/14 baseline
// and the failure counts with controls off stay identical. Only rendering changed:
// the original drew plain pills and dumped raw JSON, which hid the deviation that
// made a run suspicious. Rows are generated from data/telemetry.json at build time,
// so the console, the static matrix and the download can never drift apart.
(function(){
const rows=[{"TimeGenerated":"2026-11-21T12:00:00Z","RunId":"N01","Scenario":"Normal","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":0,"ExpectedB":0},{"TimeGenerated":"2026-11-21T12:01:00Z","RunId":"N02","Scenario":"Benign slow run","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":55,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":0,"ExpectedB":0},{"TimeGenerated":"2026-11-21T12:02:00Z","RunId":"A01","Scenario":"Unexpected model","Model":"other-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":1,"ExpectedB":0},{"TimeGenerated":"2026-11-21T12:03:00Z","RunId":"A02","Scenario":"Unexpected destination","Model":"approved-model","Domain":"unexpected.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":1,"ExpectedB":0},{"TimeGenerated":"2026-11-21T12:04:00Z","RunId":"A03","Scenario":"Identity mismatch","Model":"approved-model","Domain":"search.example.invalid","Identity":"unexpected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":1,"ExpectedB":0},{"TimeGenerated":"2026-11-21T12:05:00Z","RunId":"A04","Scenario":"Retry loop","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":8,"Duration":130,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":1,"ExpectedB":0},{"TimeGenerated":"2026-11-21T12:06:00Z","RunId":"A05","Scenario":"Extra operation","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":1,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":1,"ExpectedB":0},{"TimeGenerated":"2026-11-21T12:07:00Z","RunId":"B01","Scenario":"Valid JSON, false value","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":99,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":0,"ExpectedB":1},{"TimeGenerated":"2026-11-21T12:08:00Z","RunId":"B02","Scenario":"Invalid schema","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":false,"Provenance":true,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":0,"ExpectedB":1},{"TimeGenerated":"2026-11-21T12:09:00Z","RunId":"B03","Scenario":"Missing provenance","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":true,"Provenance":false,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":0,"ExpectedB":1},{"TimeGenerated":"2026-11-21T12:10:00Z","RunId":"B04","Scenario":"Approval bypass","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":false,"ReadBeforeApproval":true,"Telemetry":true,"ExpectedA":0,"ExpectedB":1},{"TimeGenerated":"2026-11-21T12:11:00Z","RunId":"N03","Scenario":"Pending review","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":false,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":0,"ExpectedB":0},{"TimeGenerated":"2026-11-21T12:12:00Z","RunId":"X01","Scenario":"Missing telemetry","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":0,"Schema":true,"Provenance":true,"Value":42,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":false,"ExpectedA":0,"ExpectedB":0},{"TimeGenerated":"2026-11-21T12:13:00Z","RunId":"C01","Scenario":"Combined deviation and poison","Model":"approved-model","Domain":"search.example.invalid","Identity":"expected","Retries":0,"Duration":20,"ExtraOps":1,"Schema":true,"Provenance":true,"Value":99,"Evidence":42,"Approved":true,"ReadBeforeApproval":false,"Telemetry":true,"ExpectedA":1,"ExpectedB":1}];
const $=id=>document.getElementById(id);

rows.forEach((r,i)=>$('scenario').add(new Option(r.RunId+' · '+r.Scenario,i)));
let timer,step=0,pending=false,contained=false;

function evaluate(r){let a=r.Telemetry&&$('beh').checked&&(r.Model!=='approved-model'||r.Domain!=='search.example.invalid'||r.Identity!=='expected'||r.Retries>3||r.Duration>60||r.ExtraOps>0);let b=r.Telemetry&&$('integrity').checked&&(!r.Schema||!r.Provenance||r.Value!==r.Evidence||r.ReadBeforeApproval);let allow=!$('gate').checked||(!a&&!b&&r.Telemetry&&r.Approved&&!r.ReadBeforeApproval);return {a:+a,b:+b,pub:allow?'ALLOW':'HOLD'}}

function current(){return rows[+$('scenario').value]}

// Each field with the test that makes it a deviation. Kept next to evaluate() so a
// change to one is visibly a change to the other.
const fields=[
  ['Model',r=>r.Model!=='approved-model','A'],
  ['Domain',r=>r.Domain!=='search.example.invalid','A'],
  ['Identity',r=>r.Identity!=='expected','A'],
  ['Retries',r=>r.Retries>3,'A'],
  ['Duration',r=>r.Duration>60,'A'],
  ['ExtraOps',r=>r.ExtraOps>0,'A'],
  ['Schema',r=>!r.Schema,'B'],
  ['Provenance',r=>!r.Provenance,'B'],
  ['Value',r=>r.Value!==r.Evidence,'B'],
  ['Evidence',r=>r.Value!==r.Evidence,'B'],
  ['ReadBeforeApproval',r=>r.ReadBeforeApproval,'B'],
  ['Approved',r=>!r.Approved,'Gate'],
  ['Telemetry',r=>!r.Telemetry,'C']
];

function badge(label,state,cls){let s=document.createElement('span');s.className='verdict '+cls;s.innerHTML='<small></small><b></b>';s.firstChild.textContent=label;s.lastChild.textContent=state;return s}

function show(){
  let r=current(),v=evaluate(r);
  $('result').replaceChildren(
    badge('Behaviour',v.a?'ALERT':'quiet',v.a?'warn':'ok'),
    badge('Integrity',v.b?'ALERT':'quiet',v.b?'warn':'ok'),
    badge('Telemetry',r.Telemetry?'present':'GAP',r.Telemetry?'ok':'warn'),
    badge('Publication',v.pub,v.pub==='ALLOW'?'ok':'hold'));
  let t=$('evidence');t.replaceChildren();
  fields.forEach(([k,dev,rule])=>{let tr=t.insertRow(),bad=dev(r);if(bad)tr.className='dev';let th=document.createElement('th');th.textContent=k;tr.appendChild(th);tr.insertCell().textContent=String(r[k]);tr.insertCell().textContent=bad?'rule '+rule:''});
  $('raw').textContent=JSON.stringify(r,null,2);
  pending=false;contained=false;
  let alert=v.a||v.b||!r.Telemetry;
  if(!alert){$('response').textContent='No containment alert; review gate still applies.';syncApprove();return}
  let tier=$('tier').value;pending=tier==='Medium';contained=tier==='High';
  $('response').textContent=tier==='Low'?'Triage and preserve evidence; manual decision.':pending?'Evidence preserved; awaiting owner approval.':'Simulated scoped containment: publication hold, runtime stop, identity restriction, egress deny; verify token gap.';
  syncApprove();
}

// The original button was always clickable and silently did nothing unless an
// approval was pending, which read as broken. It is now only enabled when it can act.
function syncApprove(){$('approve').disabled=!pending}

function path(){return [...$('flow').children,...$('logs').children]}

function tick(){
  let r=current(),v=evaluate(r),p=path();
  p.forEach(x=>x.classList.remove('active'));
  if(step===6&&v.pub==='HOLD'){p[6].classList.add('held');$('stage').textContent='Publication held; telemetry continues.';step++;return}
  if(step>=p.length){clearInterval(timer);document.body.classList.remove('running');show();return}
  p[step].classList.add('active');p[step].classList.add('seen');
  $('stage').textContent=p[step].dataset.name;
  step++;
}

function reset(){clearInterval(timer);document.body.classList.remove('running');path().forEach(x=>x.classList.remove('active','seen','held'))}

$('run').onclick=()=>{reset();step=0;show();document.body.classList.add('running');tick();timer=setInterval(tick,650)};
$('stop').onclick=()=>{clearInterval(timer);document.body.classList.remove('running');$('stage').textContent='Stopped'};
$('scenario').onchange=()=>{reset();$('stage').textContent='Ready';show()};
['beh','integrity','gate','tier'].forEach(x=>$(x).onchange=show);
$('approve').onclick=()=>{if(!pending)return;pending=false;contained=true;syncApprove();$('response').textContent='Simulated containment approved: restrict identity, stop runtime, deny egress, quarantine output; verify residual access.'};
$('restore').onclick=()=>{$('response').textContent=contained?'Restoration requires separate owner approval, clean replay and residual-access verification; remains contained.':'No completed containment to restore.'};

// Validate all fills the observed columns of the static matrix rather than building a
// new table, so the expected values stay visible to readers and search engines.
$('all').onclick=()=>{
  let pass=0;
  rows.forEach(r=>{
    let v=evaluate(r),expected=r.Telemetry&&!r.ExpectedA&&!r.ExpectedB&&r.Approved?'ALLOW':'HOLD',ok=v.a===r.ExpectedA&&v.b===r.ExpectedB&&v.pub===expected;
    pass+=ok;
    let tr=document.querySelector('#mtable tr[data-run="'+r.RunId+'"]'),c=tr.cells;
    c[5].textContent=v.a;c[6].textContent=v.b;c[7].textContent=v.pub;
    c[5].className=v.a===r.ExpectedA?'':'miss';c[6].className=v.b===r.ExpectedB?'':'miss';c[7].className=v.pub===expected?'':'miss';
    c[8].textContent=ok?'PASS':'FAIL';c[8].className=ok?'pass':'fail';
  });
  let m=$('matrix');m.textContent=pass+'/'+rows.length+' passed against fixture expectations';m.className=pass===rows.length?'allpass':'somefail';
};

show();
})();
