/* Student practice: local-only responses; no grading or remote submission. */
(()=>{
'use strict';
const $=id=>document.getElementById(id), bank=window.SCIENCE_BANK, host=window.ZPSPracticeHost;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=new Map(bank.map(q=>[q.id,q])), key='zps-science-practice-v1';
let data={},ids=[],at=0,assigned=false;
try{data=JSON.parse(localStorage.getItem(key)||'{}')||{};if(typeof data!=='object'||Array.isArray(data))data={}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(data));$('practiceStatus').textContent='Saved on this browser.'}catch{$('practiceStatus').textContent='Browser storage unavailable or full. Export your work before leaving.'}}
const record=(q,p)=>data[q.id+'-'+p.label]??=( {text:'',strokes:[]} );
const base=(q,p)=>Number.isInteger(p.responseImageIndex)?q.stimulus[p.responseImageIndex]:null;
function dims(q,p){return [900,base(q,p)?Math.round(900*(p.responseImageHeight||400)/(p.responseImageWidth||800)):480]}
function backgroundMarkup(q,p){const b=base(q,p);return b?'<img class="draw-bg" src="'+esc(b.src)+'" alt="'+esc(b.alt)+'">':''}
function path(ctx,s,w,h){if(!s.points.length)return;let pts=s.points.map(([x,y])=>[x*w,y*h]),a=pts[0],b=pts.at(-1);
 ctx.save();ctx.globalCompositeOperation=s.tool==='eraser'?'destination-out':'source-over';ctx.strokeStyle='#143e78';ctx.fillStyle='#143e78';ctx.lineWidth=s.tool==='eraser'?24:4;ctx.lineCap='round';ctx.lineJoin='round';
 ctx.beginPath();ctx.moveTo(...a);
 if(s.tool==='line'||s.tool==='arrow')ctx.lineTo(...b);else if(pts.length===1)ctx.lineTo(a[0]+.1,a[1]+.1);else pts.slice(1).forEach(v=>ctx.lineTo(...v));ctx.stroke();
 if(s.tool==='arrow'&&Math.hypot(b[0]-a[0],b[1]-a[1])>5){let t=Math.atan2(b[1]-a[1],b[0]-a[0]);ctx.beginPath();ctx.moveTo(...b);ctx.lineTo(b[0]-18*Math.cos(t-.5),b[1]-18*Math.sin(t-.5));ctx.lineTo(b[0]-18*Math.cos(t+.5),b[1]-18*Math.sin(t+.5));ctx.closePath();ctx.fill();}
 ctx.restore();}
function replay(canvas,strokes,preview){const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);for(const s of strokes)path(c,s,canvas.width,canvas.height);if(preview)path(c,preview,canvas.width,canvas.height)}
function drawing(q,p,root){
 const rec=record(q,p),c=root.querySelector('canvas');let tool=p.responseType==='arrow'?'arrow':'pen',draft=null,pointer=null;
 const choose=t=>{tool=t;root.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===t)))};
 const pos=e=>{let r=c.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]};
 root.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>choose(b.dataset.tool));
 root.querySelector('[data-undo]').onclick=()=>{rec.strokes.pop();replay(c,rec.strokes);save()};
 root.querySelector('[data-clear]').onclick=()=>{if(!rec.strokes.length||confirm('Clear the drawing for this part?')){rec.strokes=[];replay(c,rec.strokes);save()}};
 c.addEventListener('pointerdown',e=>{if(pointer!==null||e.button!==0)return;e.preventDefault();pointer=e.pointerId;c.setPointerCapture(pointer);draft={tool,points:[pos(e)]};replay(c,rec.strokes,draft)});
 c.addEventListener('pointermove',e=>{if(e.pointerId!==pointer||!draft)return;let v=pos(e);if(tool==='line'||tool==='arrow')draft.points=[draft.points[0],v];else if(draft.points.length<3000)draft.points.push(v);replay(c,rec.strokes,draft)});
 function finish(e){if(e.pointerId!==pointer||!draft)return;rec.strokes.push(draft);draft=null;pointer=null;replay(c,rec.strokes);save()}
 c.addEventListener('pointerup',finish);c.addEventListener('pointercancel',finish);c.addEventListener('lostpointercapture',finish);
 choose(tool);replay(c,rec.strokes);
}
function setOptions(el,values){el.replaceChildren(...values.map(([val,label])=>new Option(label,val)))}
function chooseTopic(q){setOptions($('practiceLevel'),[...new Set(bank.map(x=>x.level))].map(x=>[x,x]));$('practiceLevel').value=q.level;topics(q.topic);}
function topics(wanted){let ts=[...new Set(bank.filter(x=>x.level===$('practiceLevel').value).map(x=>x.topic))];setOptions($('practiceTopic'),ts.map(t=>[t,t]));if(ts.includes(wanted))$('practiceTopic').value=wanted}
function chooseGroup(){ids=bank.filter(q=>q.level===$('practiceLevel').value&&q.topic===$('practiceTopic').value).map(q=>q.id);at=0;assigned=false;render()}
function render(){const q=byId.get(ids[at]);if(!q)return;
 $('practiceProgress').textContent=(at+1)+' of '+ids.length+' · '+q.id;$('practicePrev').disabled=at===0;$('practiceNext').disabled=at===ids.length-1;
 $('practicePicker').hidden=assigned;$('practiceShare').hidden=!assigned;
 $('practiceQuestion').innerHTML='<h3>'+esc(q.title)+' <span class="muted small">['+q.marks+' marks]</span></h3>'+host.stimulus(q)+q.parts.map(p=>{
 const rec=record(q,p),draw=p.responseType!=='text',d=dims(q,p);
 return '<div class="practice-part"><p><strong>('+esc(p.label)+')</strong> '+esc(p.prompt)+' <strong>['+p.marks+']</strong></p>'+(draw?'<div class="drawing-widget" data-part="'+p.label+'"><div class="draw-tools" role="group" aria-label="Drawing tools">'+[['pen','Pen'],['arrow','Arrow'],['line','Line'],['eraser','Eraser']].map(([v,l])=>'<button type="button" class="secondary" data-tool="'+v+'" aria-pressed="false">'+l+'</button>').join('')+'<button class="secondary" data-undo>Undo</button><button class="secondary" data-clear>Clear</button></div><div class="draw-frame" style="aspect-ratio:'+d[0]+'/'+d[1]+'">'+backgroundMarkup(q,p)+'<canvas width="'+d[0]+'" height="'+d[1]+'" aria-label="Draw your response for part '+p.label+'"></canvas></div><p class="hint">Draw using a finger, stylus or mouse. Use the box below for labels or explanation if needed.</p></div>':'')+'<label class="small" for="response-'+p.label+'">'+(draw?'Optional text / labels':'Your answer')+'</label><textarea id="response-'+p.label+'" rows="3" placeholder="'+(draw?'Type an explanation or labels if needed':'Type your answer here')+'">'+esc(rec.text)+'</textarea></div>'
 }).join('');
 for(const p of q.parts){const rec=record(q,p);$('response-'+p.label).addEventListener('input',e=>{rec.text=e.target.value;save()});if(p.responseType!=='text')drawing(q,p,$('practiceQuestion').querySelector('[data-part="'+p.label+'"]'))}
}
function open(list){const valid=[...new Set((list||[]).filter(id=>byId.has(id)))];assigned=valid.length>0;ids=assigned?valid:bank.filter(q=>q.topic===bank[0].topic).map(q=>q.id);at=0;chooseTopic(byId.get(ids[0]));host.showMode('practice');render()}
function imageFor(q,p){let d=dims(q,p),c=document.createElement('canvas');c.width=d[0];c.height=d[1];replay(c,record(q,p).strokes);return c.toDataURL()}
function exportWork(){const set=ids.map(id=>byId.get(id));if(!set.length)return;const area=$('printArea');area.className='practice-print';area.innerHTML='<div class="print-heading"><h1>ZPS Science — Student responses</h1><div class="student-info">Name: ____________________ &nbsp; Class: __________ &nbsp; Date: __________</div><p>Student work · Not yet marked</p></div>'+set.map((q,i)=>'<div class="print-question"><h2>Q'+(i+1)+' · '+esc(q.title)+' ('+q.id+')</h2>'+host.stimulus(q)+q.parts.map(p=>{let rec=record(q,p),d=dims(q,p);return '<div class="practice-print-part"><p>('+p.label+') '+esc(p.prompt)+' ['+p.marks+']</p>'+(p.responseType!=='text'?'<div class="draw-frame" style="aspect-ratio:'+d[0]+'/'+d[1]+'">'+backgroundMarkup(q,p)+'<img class="draw-ink" src="'+imageFor(q,p)+'" alt="Student drawing"></div>':'')+'<p class="printed-response">'+esc(rec.text|| (p.responseType==='text'?'[No response]':''))+'</p></div>'}).join('')+'</div>').join('');
 area.setAttribute('aria-hidden','false');Promise.all([...area.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve())).then(()=>window.print())}
 window.ZPSPractice={open};
 $('practiceTab').onclick=()=>open(host.selected());
 $('practiceSelected').onclick=()=>open(host.selected());
 $('practiceLevel').onchange=()=>{topics();chooseGroup()};$('practiceTopic').onchange=chooseGroup;
 $('practiceBrowse').onclick=()=>{assigned=false;chooseTopic(byId.get(ids[at]));chooseGroup()};
 $('practicePrev').onclick=()=>{if(at>0){at--;render()}};
 $('practiceNext').onclick=()=>{if(at<ids.length-1){at++;render()}};
 $('practiceExport').onclick=exportWork;
 $('practiceReset').onclick=()=>{if(confirm('Delete all saved student responses on this browser? Export your work first.')){data={};save();render();$('practiceStatus').textContent='Student responses cleared from this browser.'}};
 $('practiceShare').onclick=()=>{let u=new URL(location.href);u.search='';u.searchParams.set('practice',ids.join(','));$('practiceLink').value=u.href;$('practiceLink').hidden=false;$('practiceLink').select();if(navigator.clipboard)navigator.clipboard.writeText(u.href).then(()=>$('practiceStatus').textContent='Practice link copied.').catch(()=>$('practiceStatus').textContent='Copy the selected practice link.');else $('practiceStatus').textContent='Copy the selected practice link.'};
 try{let p=new URLSearchParams(location.search).get('practice');if(p)open(p.split(','))}catch{}
})();
