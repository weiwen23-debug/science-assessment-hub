(() => {
'use strict';
const bank=window.SCIENCE_BANK||[], byId=new Map(bank.map(q=>[q.id,q]));
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const unique=a=>[...new Set(a)], sum=(a,f)=>a.reduce((n,x)=>n+f(x),0);
const safeUrl=s=>{try{const u=new URL(s);return ['https:','http:'].includes(u.protocol)?u.href:'#'}catch{return '#'}};
let selected=[],expanded=new Set(),teacherExpanded=new Set(),mode='browse', filtered=[];
let navMode='catalog', catalogLevel='P3', page=1;
const pageSize=12, levels=['P3','P4','P5','P6'];
const topicOrder={P3:["Diversity of Living and Non-living Things", "Diversity of Plants", "Diversity of Animals", "Fungi and Bacteria", "Diversity of Materials", "Life Cycles", "Magnets"],P4:["States of Matter","Human System","Plant System","Light and Shadows","Heat Energy"]};
const planned={P3:[]};
const orderedTopics=(topics,level)=>{const preferred=level?(topicOrder[level]||[]):Object.values(topicOrder).flat();return [...preferred.filter(t=>topics.includes(t)),...topics.filter(t=>!preferred.includes(t))]};
const storage='zps-science-assessment-v1'; const legacyStorage='zps-assessment-hub-v1';
try{let s=JSON.parse(localStorage.getItem(storage)||localStorage.getItem(legacyStorage)||'{}');selected=unique((s.selected||[]).filter(id=>byId.has(id)));if(typeof s.title==='string')$('worksheetTitle').value=s.title;if(typeof s.showMarks==='boolean')$('showMarks').checked=s.showMarks;if(typeof s.answerLines==='boolean')$('answerLines').checked=s.answerLines;}catch{}
function save(){try{localStorage.setItem(storage,JSON.stringify({selected,title:$('worksheetTitle').value,showMarks:$('showMarks').checked,answerLines:$('answerLines').checked}))}catch{}}
function fill(id,values,first){let el=$(id),old=el.value;el.replaceChildren(new Option(first,''),...values.map(v=>new Option(v,v)));if(values.includes(old))el.value=old;}
const scope=()=>bank.filter(q=>(!$('level').value||q.level===$('level').value)&&(!$('topic').value||q.topic===$('topic').value));
function options(){fill('level',unique([...levels,...bank.map(x=>x.level)]),'All levels');fill('topic',orderedTopics(unique(bank.filter(q=>!$('level').value||q.level===$('level').value).map(x=>x.topic)),$('level').value),'All topics');fill('subtopic',unique(scope().map(x=>x.subtopic)),'All subtopics');fill('skill',unique(scope().flatMap(q=>q.skills)).sort(),'All process skills');}
const verbs={identify:/\b(state|name|identify|what property|which property|what is the|what other property)\b/i,explain:/\b(explain|reason[s]?)\b/i,suggest:/\bsuggest\b/i,compare:/\b(compare|similarity|difference)\b/i,rank:/\b(rank|arrange)\b/i,classify:/\b(classify|match|groups)\b/i,evaluate:/\b(agree|evaluate)\b/i,conclude:/\b(conclusion|relationship)\b/i};
function query(){const term=$('search').value.trim().toLowerCase(),sub=$('subtopic').value,skill=$('skill').value,diff=$('difficulty').value,mr=$('marks').value,verb=$('verb').value;const [lo,hi]=mr?mr.split('-').map(Number):[0,Infinity];return scope().filter(q=>(!sub||q.subtopic===sub)&&(!skill||q.skills.includes(skill))&&(!diff||q.difficulty===diff)&&q.marks>=lo&&q.marks<=hi&&(!verb||q.parts.some(p=>verbs[verb].test(p.prompt)))&&(!term||[q.id,q.title,q.concept,q.topic,q.subtopic,q.source.school,q.source.year,...q.skills,...q.parts.map(p=>p.prompt),...q.stimulus.filter(s=>s.type==='text').map(s=>s.text)].join(' ').toLowerCase().includes(term)));}
function stimulus(q){return '<div class="stimulus">'+q.stimulus.map(s=>s.type==='text'?'<p>'+esc(s.text)+'</p>':s.type==='table'?'<div class="table-wrap"><table class="data-table"><thead><tr>'+s.rows[0].map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+s.rows.slice(1).map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':s.type==='image'?'<img class="graph" src="'+esc(s.src)+'" alt="'+esc(s.alt)+'">':'').join('')+'</div>'}
function parts(q,marks=true,lines=false){return q.parts.map(p=>'<div class="part"><span>('+esc(p.label)+')</span><div class="part-main">'+esc(p.prompt)+(lines?Array.from({length:Math.max(1,p.marks)},()=>'<div class="writing-line"></div>').join(''):'')+'</div>'+(marks?'<span class="part-mark">['+p.marks+']</span>':'')+'</div>').join('')}
function source(q){return '<p class="source"><strong>Source reference:</strong> <a target="_blank" rel="noopener noreferrer" href="'+esc(safeUrl(q.source.url))+'">'+esc(q.source.school)+' · '+q.source.year+' '+esc(q.source.exam)+' '+esc(q.source.question)+'</a> · Original source marks: '+esc(q.source.marks)+'<br><strong>Source pattern:</strong> '+esc(q.source.pattern)+'<br><strong>Verification:</strong> '+esc(q.source.status)+(q.source.answerKeyUrl?' · <a href="'+esc(safeUrl(q.source.answerKeyUrl))+'" target="_blank" rel="noopener noreferrer">Source answer key</a>':'')+'<br><strong>Origin:</strong> '+esc(q.origin)+'</p>'}
function answers(q){return q.parts.map(p=>'<p class="answer"><strong>('+esc(p.label)+') ['+p.marks+']</strong> '+esc(p.answer)+'</p>').join('')+'<p class="teacher-note"><strong>Local assessment caution:</strong> '+esc(q.misconception)+'</p>'+source(q)}
function card(q){const added=selected.includes(q.id), open=expanded.has(q.id);return '<article class="question '+(added?'selected':'')+'" data-id="'+q.id+'"><div class="q-top"><div class="q-info"><div class="meta"><span>'+esc(q.id)+'</span><span>'+esc(q.topic)+'</span><span>'+esc(q.subtopic)+'</span><span>'+q.marks+' marks</span></div><h4 class="q-title">'+esc(q.title)+'</h4><p class="concept">'+esc(q.concept)+'</p></div><button class="select-btn '+(added?'secondary':'primary')+'" data-action="select" data-id="'+q.id+'" aria-pressed="'+added+'">'+(added?'✓ Added':'+ Add')+'</button></div><div class="tags"><span class="tag difficulty">'+esc(q.difficulty)+'</span>'+q.skills.map(s=>'<span class="tag">'+esc(s)+'</span>').join('')+'</div><button class="details-toggle" data-action="expand" data-id="'+q.id+'" aria-expanded="'+open+'">'+(open?'Hide question ▴':'View question ▾')+'</button>'+(open?'<div class="details">'+stimulus(q)+parts(q)+'<details class="teacher-details" data-teacher="'+q.id+'" '+(teacherExpanded.has(q.id)?'open':'')+'><summary>Teacher answers and source</summary>'+answers(q)+'</details></div>':'')+'</article>'}
function clearFilters(){for(const id of ['search','skill','difficulty','marks','verb'])$(id).value='';}
function applyScope(level,topic='',subtopic=''){
  $('level').value=level;options();$('topic').value=topic;options();$('subtopic').value=subtopic;
}
function openCatalog(level){navMode='catalog';catalogLevel=level;clearFilters();applyScope(level);page=1;renderResults();}
function openTopic(topic){navMode='topic';clearFilters();applyScope(catalogLevel,topic);$('questionPanel').classList.remove('filters-open');$('toggleFilters').setAttribute('aria-expanded','false');page=1;renderResults();}
function openGlobal(){if(navMode!=='global'){navMode='global';clearFilters();applyScope('');page=1;renderResults();}$('questionPanel').classList.add('filters-open');$('toggleFilters').setAttribute('aria-expanded','true');$('search').focus();}
function renderNavigation(){
  $('levelTabs').innerHTML=levels.map(l=>{const n=bank.filter(q=>q.level===l).length,active=navMode!=='global'&&catalogLevel===l;return '<button class="level-tab '+(active?'active':'')+'" data-level="'+esc(l)+'" aria-pressed="'+active+'"><strong>Primary '+esc(l.slice(1))+'</strong><span>'+n+' groups</span></button>'}).join('');
  $('globalSearch').classList.toggle('active',navMode==='global');$('globalSearch').setAttribute('aria-pressed',String(navMode==='global'));
  $('topicPanel').hidden=navMode!=='catalog';$('questionPanel').hidden=navMode==='catalog';
  if(navMode==='catalog'){
    const qs=bank.filter(q=>q.level===catalogLevel),topics=orderedTopics(unique(qs.map(q=>q.topic)),catalogLevel),future=(planned[catalogLevel]||[]).filter(t=>!topics.includes(t)),display=orderedTopics([...topics,...future],catalogLevel);
    $('topicHeading').textContent='Primary '+catalogLevel.slice(1)+' topics';
    $('levelSummary').textContent=topics.length+' available · '+qs.length+' question groups';
    $('topicCards').innerHTML=display.map(t=>{if(!topics.includes(t))return '<article class="topic-card planned"><div class="topic-card-main"><h4>'+esc(t)+'</h4></div><p>Planned</p></article>';const arr=qs.filter(q=>q.topic===t),sub=unique(arr.map(q=>q.subtopic));return '<button class="topic-card" data-topic="'+esc(t)+'"><div class="topic-card-main"><h4>'+esc(t)+'</h4><span aria-hidden="true" class="topic-arrow">→</span></div><p>'+arr.length+' question groups · '+sum(arr,q=>q.marks)+' marks</p><div class="topic-meta">'+sub.length+' subtopics</div></button>'}).join('');
    if(!topics.length&&!future.length)$('topicCards').innerHTML='<div class="empty catalog-empty">No question bank for '+esc(catalogLevel)+' yet. Search all available questions or choose another level.</div>';
    return;
  }
  const global=navMode==='global',topic=$('topic').value;
  $('activeTopic').textContent=global?'Search all questions':topic;
  $('scopeSummary').textContent=global?'Search across levels and topics, or narrow by filter.':'Primary '+catalogLevel.slice(1)+' · '+scope().length+' question groups';
  $('scopeFilters').hidden=!global;
  $('searchLabel').textContent=global?'Search whole bank':'Search this topic';
  $('subtopicTabs').hidden=global;
  if(!global){const a=scope(),v=$('subtopic').value;const entries=[['','All subtopics',a.length],...unique(a.map(q=>q.subtopic)).map(s=>[s,s,a.filter(q=>q.subtopic===s).length])];
    $('subtopicTabs').innerHTML=entries.map(([s,label,n])=>'<button class="subtopic-tab '+(v===s?'active':'')+'" data-subtopic="'+esc(s)+'" aria-pressed="'+(v===s)+'">'+esc(label)+' <span>'+n+'</span></button>').join('');}
}
function renderResults(){
  renderNavigation();
  if(navMode==='catalog'){filtered=[];$('resultsList').innerHTML='';$('resultCount').textContent='0 question groups';$('resultMarks').textContent='';$('addVisible').disabled=true;$('pagination').hidden=true;return;}
  filtered=query();if(navMode==='global'){const ranks=orderedTopics(unique(filtered.map(q=>q.topic)),$('level').value);filtered.sort((a,b)=>levels.indexOf(a.level)-levels.indexOf(b.level)||ranks.indexOf(a.topic)-ranks.indexOf(b.topic));}const count=filtered.length,pages=Math.max(1,Math.ceil(count/pageSize));page=Math.min(Math.max(1,page),pages);const first=(page-1)*pageSize,shown=filtered.slice(first,first+pageSize);
  $('resultCount').textContent=count+' question group'+(count===1?'':'s');$('resultMarks').textContent=sum(filtered,q=>q.marks)+' marks · '+sum(filtered,q=>q.parts.length)+' subquestions';
  $('addVisible').disabled=!filtered.some(q=>!selected.includes(q.id));$('addVisible').textContent='Add all '+count+' results';
  $('resultsList').innerHTML=shown.length?shown.map(card).join(''):'<div class="empty">No matching questions. Try changing the filters or resetting the search.</div>';
  $('pagination').hidden=pages<=1;$('prevPage').disabled=page<=1;$('nextPage').disabled=page>=pages;$('pageInfo').textContent='Showing '+(first+1)+'–'+Math.min(first+pageSize,count)+' of '+count;
  document.querySelectorAll('details[data-teacher]').forEach(el=>el.addEventListener('toggle',()=>{if(el.open)teacherExpanded.add(el.dataset.teacher);else teacherExpanded.delete(el.dataset.teacher)}));
}
function renderSelection(){let arr=selected.map(id=>byId.get(id));let marks=sum(arr,q=>q.marks),p=sum(arr,q=>q.parts.length);$('tabCount').textContent=arr.length;$('selectionText').textContent=arr.length+' selected';$('selectionMarks').textContent=marks+' marks';$('selectedCount').textContent=arr.length;$('selectedParts').textContent=p;$('selectedMarks').textContent=marks;['printStudent','printTeacher','clearSelection'].forEach(id=>$(id).disabled=!arr.length);$('selectedList').innerHTML=arr.length?arr.map((q,i)=>'<article class="selected-row"><div><div class="meta"><span>Q'+(i+1)+'</span><span>'+esc(q.id)+'</span><span>'+q.marks+' marks</span></div><h4>'+esc(q.title)+'</h4><p class="small muted">'+esc(q.subtopic)+'</p></div><div class="controls"><button class="icon-btn" data-action="up" data-id="'+q.id+'" aria-label="Move question '+(i+1)+' up" '+(i===0?'disabled':'')+'>↑</button><button class="icon-btn" data-action="down" data-id="'+q.id+'" aria-label="Move question '+(i+1)+' down" '+(i===arr.length-1?'disabled':'')+'>↓</button><button class="icon-btn" data-action="remove" data-id="'+q.id+'" aria-label="Remove question '+(i+1)+'">Remove</button></div></article>').join(''):'<div class="empty">No questions selected yet. Browse the question bank to add questions.</div>';let groups={};arr.forEach(q=>groups[q.topic]=(groups[q.topic]||0)+q.marks);$('breakdown').innerHTML=Object.entries(groups).map(([t,n])=>'<div class="break-row"><span>'+esc(t)+'</span><strong>'+n+' marks</strong></div>').join('');}
function update(){save();renderResults();renderSelection();}
function showMode(next){mode=next;$('browse').hidden=next!=='browse';$('builder').hidden=next!=='builder';$('bottomBar').hidden=next!=='browse';for(const [id,active] of [['browseTab',next==='browse'],['worksheetTab',next==='builder']]){$(id).classList.toggle('active',active);$(id).setAttribute('aria-pressed',String(active))}renderSelection();window.scrollTo({top:0,behavior:'smooth'});}
function toggle(id){selected=selected.includes(id)?selected.filter(x=>x!==id):[...selected,id];update()}
function printWorksheet(key){const arr=selected.map(id=>byId.get(id));if(!arr.length)return;const marks=$('showMarks').checked,lines=$('answerLines').checked,title=$('worksheetTitle').value.trim()||'Science Practice',total=sum(arr,q=>q.marks);$('printArea').className=key?'print-key':'';$('printArea').innerHTML='<div class="print-heading"><p>ZHONGHUA PRIMARY SCHOOL · SCIENCE</p><h1>'+esc(title)+(key?' — Teacher marking guide':'')+'</h1>'+(key?'<p>Suggested answers and marking points. Accept scientifically equivalent responses. For 1-mark selection with explanation, both elements are required unless otherwise stated. Original practice questions; source links locate reference papers.</p>':'<div class="student-info"><span>Name: ______________________</span><span>Class: _________</span><span>Date: __________</span></div><p>Answer the questions. Use the information provided where required.</p>')+'<p>'+arr.length+' question groups'+(key||marks?' · Total: '+total+' marks':'')+'</p></div>'+arr.map((q,i)=>'<div class="print-question"><h2>Q'+(i+1)+'. '+esc(q.title)+(key||marks?' ['+q.marks+' marks]':'')+'</h2>'+(key?'<p class="teacher-note">'+esc(q.id)+' · '+esc(q.subtopic)+' · '+esc(q.skills.join('; '))+'</p>'+answers(q):stimulus(q)+parts(q,marks,lines))+'</div>').join('');$('printArea').setAttribute('aria-hidden','false');const images=[...$('printArea').querySelectorAll('img')];Promise.all(images.map(img=>img.decode?img.decode().catch(()=>{}):Promise.resolve())).then(()=>window.print());}
window.addEventListener('afterprint',()=>{$('printArea').setAttribute('aria-hidden','true')});
$('bankCount').textContent=bank.length;$('partCount').textContent=sum(bank,q=>q.parts.length);$('markCount').textContent=sum(bank,q=>q.marks);
options();applyScope(catalogLevel);
// Deep links from the future Master Portal continue to work.
try{
 const params=new URLSearchParams(window.location.search),q=byId.get(params.get('question'));
 const level=params.get('level'),topic=params.get('topic');
 const validLevel=levels.includes(level),validTopic=bank.some(item=>item.topic===topic&&(!validLevel||item.level===level));
 const anyFilters=['subtopic','skill','difficulty','marks','verb','search'].some(k=>params.has(k));
 if(q){navMode='topic';catalogLevel=q.level;applyScope(q.level,q.topic);expanded.add(q.id);$('search').value=q.id;}
 else if(validTopic){catalogLevel=validLevel?level:bank.find(item=>item.topic===topic).level;navMode='topic';applyScope(catalogLevel,topic);}
 else if(anyFilters||params.get('mode')==='global'){navMode='global';applyScope(validLevel?level:'');}
 else if(validLevel){catalogLevel=level;applyScope(level);}
 if(!q&&navMode!=='catalog'){
   for(const id of ['subtopic','skill','difficulty','marks','verb']){const val=params.get(id);if(val&&[...$(id).options].some(o=>o.value===val))$(id).value=val;}
   $('search').value=params.get('search')||'';
 }
}catch{}
$('levelTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-level]');if(b&&levels.includes(b.dataset.level)){openCatalog(b.dataset.level);[...document.querySelectorAll('button[data-level]')].find(x=>x.dataset.level===b.dataset.level)?.focus({preventScroll:true});}});
$('topicCards').addEventListener('click',e=>{const b=e.target.closest('button[data-topic]');if(b){openTopic(b.dataset.topic);$('activeTopic').focus({preventScroll:true});}});
$('globalSearch').addEventListener('click',openGlobal);
$('backTopics').addEventListener('click',()=>openCatalog(catalogLevel));
$('subtopicTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-subtopic]');if(b){$('subtopic').value=b.dataset.subtopic;page=1;renderResults();[...document.querySelectorAll('button[data-subtopic]')].find(x=>x.dataset.subtopic===b.dataset.subtopic)?.focus({preventScroll:true});}});
$('toggleFilters').addEventListener('click',()=>{const active=$('questionPanel').classList.toggle('filters-open');$('toggleFilters').setAttribute('aria-expanded',String(active))});
['level','topic'].forEach(id=>$(id).addEventListener('change',()=>{options();page=1;renderResults()}));
['subtopic','skill','difficulty','marks','verb'].forEach(id=>$(id).addEventListener('change',()=>{page=1;renderResults()}));
$('search').addEventListener('input',()=>{page=1;renderResults()});
$('reset').addEventListener('click',()=>{clearFilters();if(navMode==='global')applyScope('');else $('subtopic').value='';page=1;renderResults()});
$('prevPage').addEventListener('click',()=>{page--;renderResults();$('resultCount').scrollIntoView({block:'start',behavior:'smooth'})});
$('nextPage').addEventListener('click',()=>{page++;renderResults();$('resultCount').scrollIntoView({block:'start',behavior:'smooth'})});
$('addVisible').addEventListener('click',()=>{selected=unique([...selected,...filtered.map(q=>q.id)]);update()});
$('resultsList').addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;const id=b.dataset.id;if(b.dataset.action==='select')toggle(id);else if(b.dataset.action==='expand'){expanded.has(id)?expanded.delete(id):expanded.add(id);renderResults();const replacement=[...document.querySelectorAll('button[data-action="expand"]')].find(x=>x.dataset.id===id);replacement?.focus({preventScroll:true});}});
$('selectedList').addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;const i=selected.indexOf(b.dataset.id);if(i<0)return;if(b.dataset.action==='remove')selected.splice(i,1);else{const j=i+(b.dataset.action==='up'?-1:1);if(j>=0&&j<selected.length)[selected[i],selected[j]]=[selected[j],selected[i]];}update()});
['browseTab','backToBank'].forEach(id=>$(id).addEventListener('click',()=>showMode('browse')));['worksheetTab','openBuilder'].forEach(id=>$(id).addEventListener('click',()=>showMode('builder')));
['worksheetTitle','showMarks','answerLines'].forEach(id=>$(id).addEventListener('input',save));
$('clearSelection').addEventListener('click',()=>{if(confirm('Remove all selected questions from this worksheet?')){selected=[];update()}});
$('printStudent').addEventListener('click',()=>printWorksheet(false));$('printTeacher').addEventListener('click',()=>printWorksheet(true));
update();

 // Release freshness: unique asset files prevent mixed-version scripts; check latest metadata only on hosted pages.
 const currentRelease='1.10.0';
 const isNewer=(latest,current)=>{if(!/^\d+\.\d+\.\d+$/.test(latest))return false;const a=latest.split('.').map(Number),b=current.split('.').map(Number);for(let i=0;i<3;i++){if(a[i]!==b[i])return a[i]>b[i];}return false;};
 if(window.fetch&&/^https?:$/.test(window.location.protocol)){
   let checkTime=0;
   const checkRelease=async()=>{if(Date.now()-checkTime<60000)return;checkTime=Date.now();try{
      const response=await window.fetch('release.json?check='+Date.now(),{cache:'no-store'});if(!response.ok)return;const latest=await response.json();
      if(!isNewer(latest.version,currentRelease)||latest.entrypoint!=='index.v'+latest.version+'.html')return;
      const fresh=new URL(latest.entrypoint,window.location.href);fresh.search=window.location.search;fresh.searchParams.set('v',latest.version);
      $('releaseLink').href=fresh.href;$('releaseBanner').hidden=false;
   }catch{/* Offline or network unavailable: keep current bank working. */}};
   checkRelease();window.addEventListener('focus',checkRelease);
 }
})();
