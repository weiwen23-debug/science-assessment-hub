const fs=require('fs'),vm=require('vm'),assert=require('assert');
class Fake{
  constructor(id){this.id=id;this.value='';this.checked=true;this.innerHTML='';this.textContent='';this.listeners={};this.dataset={};const classes=new Set();this.classList={toggle(k,on){const v=on===undefined?!classes.has(k):on;v?classes.add(k):classes.delete(k);return v},add(k){classes.add(k)},remove(k){classes.delete(k)},contains(k){return classes.has(k)}};this.attrs={};}
  replaceChildren(...opts){this.options=opts;if(!opts.some(o=>o.value===this.value))this.value='';}
  addEventListener(e,f){this.listeners[e]=f;} setAttribute(k,v){this.attrs[k]=v} querySelectorAll(){return []} focus(){} scrollIntoView(){}
  trigger(e='click',event={}){return this.listeners[e]?.(event)}
}
const store=new Map(),code=fs.readFileSync('app.js','utf8'),bankCode=fs.readFileSync('bank.js','utf8');
function start(search='', opts={}){
  const elements={};const get=id=>elements[id]||=new Fake(id);get('worksheetTitle').value='P3 Science — Practice';get('releaseBanner').hidden=true;
  // Real static options in the HTML. Dynamic options are populated by app.js.
  for(const [id,values] of Object.entries({difficulty:['','Foundation','Standard','Challenging'],marks:['','1-2','3-4','5-99'],verb:['','identify','explain','suggest','compare','rank','classify','evaluate','conclude']}))get(id).options=values.map(value=>({value}));
  const window={location:{search,protocol:opts.protocol||'file:',href:'https://example.com/science-assessment/index.v1.14.0.html'+search},fetch:opts.fetch,addEventListener(){},scrollTo(){},print(){window.didPrint=true}};
  const document={getElementById:get,querySelectorAll(){return []}};
  const ctx={window,document,URLSearchParams,Option:class{constructor(text,value){this.text=text;this.value=value}},localStorage:{getItem(k){return store.get(k)},setItem(k,v){store.set(k,v)}},URL,confirm:()=>true,console};
  vm.createContext(ctx);vm.runInContext(bankCode,ctx);vm.runInContext(code,ctx);
  return {get,window};
}
let {get,window}=start();
const bank=window.SCIENCE_BANK;
assert.deepEqual(JSON.parse(JSON.stringify(bank)),JSON.parse(fs.readFileSync('questions.json','utf8')));
assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);
for(const q of bank){assert.equal(q.parts.reduce((s,p)=>s+p.marks,0),q.marks);assert(q.source.url.startsWith('https://'));assert(q.syllabus.properties.length>0)}
assert.equal(bank.filter(q=>q.id.startsWith('P3-MAT')).flatMap(q=>q.stimulus).filter(s=>s.type==='table').length,19);
assert.equal(bank.flatMap(q=>q.stimulus).filter(s=>s.type==='image').length,48);
assert.equal(bank.length,387);assert.equal(bank.reduce((s,q)=>s+q.parts.length,0),961);assert.equal(bank.reduce((s,q)=>s+q.marks,0),1149);
const cnt=()=>Number(get('resultCount').textContent.split(' ')[0]), nCards=()=> (get('resultsList').innerHTML.match(/<article class="question /g)||[]).length;
const click=(id)=>get(id).trigger();
const nav=(id,data)=>get(id).trigger('click',{target:{closest(){return {dataset:data}}}});
const action=(id,action,id2)=>nav(id,{action,id:id2});
const field=(id,value)=>{get(id).value=value;get(id).trigger(id==='search'?'input':'change')};
const materials='Diversity of Materials',lnt='Diversity of Living and Non-living Things';
assert.equal(get('topicPanel').hidden,false);assert.equal(get('questionPanel').hidden,true);assert.equal(nCards(),0);
assert(get('topicCards').innerHTML.includes(materials));assert(get('topicCards').innerHTML.includes('33 question groups'));assert(get('topicCards').innerHTML.includes('22 question groups'));assert(!get('topicCards').innerHTML.includes('Planned'));const cardText=get('topicCards').innerHTML;const order=['Diversity of Living and Non-living Things','Diversity of Plants','Diversity of Animals','Fungi and Bacteria','Diversity of Materials','Life Cycles','Magnets'];assert.deepEqual(order.map(t=>cardText.indexOf(t)),order.map(t=>cardText.indexOf(t)).sort((a,b)=>a-b));assert(order.every(t=>cardText.includes(t)));
nav('levelTabs',{level:'P4'});assert(get('topicCards').innerHTML.includes('Plant System'));assert.equal(nCards(),0);
nav('levelTabs',{level:'P3'});nav('topicCards',{topic:materials});assert.equal(get('questionPanel').hidden,false);assert.equal(cnt(),33);assert.equal(nCards(),12);assert.equal(get('scopeFilters').hidden,true);assert.equal(get('pagination').hidden,false);assert.equal(get('pageInfo').textContent,'Showing 1–12 of 33');
click('nextPage');assert.equal(nCards(),12);assert.equal(get('pageInfo').textContent,'Showing 13–24 of 33');click('nextPage');assert.equal(nCards(),9);assert.equal(get('nextPage').disabled,true);click('prevPage');assert.equal(nCards(),12);
nav('subtopicTabs',{subtopic:'Strength'});assert.equal(cnt(),5);assert.equal(nCards(),5);assert.equal(get('pagination').hidden,true);click('addVisible');assert.equal(get('tabCount').textContent,5);assert.equal(get('selectedMarks').textContent,16);
click('reset');assert.equal(cnt(),33);field('skill','Fair test');assert.equal(cnt(),2);click('reset');field('difficulty','Foundation');assert.equal(cnt(),12);click('reset');field('marks','5-99');assert.equal(cnt(),1);click('reset');
field('search','viewing a display of insects');assert.equal(cnt(),1);action('resultsList','expand','P3-MAT-10');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));assert(get('resultsList').innerHTML.includes('Maha Bodhi'));action('resultsList','select','P3-MAT-10');assert.equal(get('tabCount').textContent,6);
click('backTopics');assert.equal(nCards(),0);nav('topicCards',{topic:lnt});assert.equal(cnt(),22);assert.equal(get('tabCount').textContent,6);nav('subtopicTabs',{subtopic:'Reproduction'});assert.equal(cnt(),2);action('resultsList','expand','P3-LNT-22');assert(get('resultsList').innerHTML.includes('Syllabus verified'));click('addVisible');assert.equal(get('tabCount').textContent,8);
click('openBuilder');assert.equal(get('builder').hidden,false);action('selectedList','up','P3-MAT-10');assert.equal(JSON.parse(store.get('zps-science-assessment-v1')).selected[4],'P3-MAT-10');
click('printStudent');assert.equal((get('printArea').innerHTML.match(/class="print-question"/g)||[]).length,8);assert(!get('printArea').innerHTML.includes('class="answer"'));assert(!get('printArea').innerHTML.includes('Source reference:'));assert(get('printArea').innerHTML.includes('writing-line'));
click('printTeacher');assert.equal((get('printArea').innerHTML.match(/class="source"/g)||[]).length,8);assert(get('printArea').innerHTML.includes('class="answer"'));assert(get('printArea').innerHTML.includes('MOE syllabus'));assert(!get('printArea').innerHTML.includes('writing-line'));
click('backToBank');assert.equal(cnt(),2);assert.equal(get('tabCount').textContent,8);
click('backTopics');nav('topicCards',{topic:'Diversity of Animals'});assert.equal(cnt(),26);assert.equal(nCards(),12);nav('subtopicTabs',{subtopic:'Classification keys'});assert.equal(cnt(),5);action('resultsList','expand','P3-ANI-18');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));assert(get('resultsList').innerHTML.includes('Source answer key'));action('resultsList','select','P3-ANI-18');assert.equal(get('tabCount').textContent,9);
click('backTopics');nav('topicCards',{topic:'Diversity of Plants'});assert.equal(cnt(),22);nav('subtopicTabs',{subtopic:'Classification keys'});assert.equal(cnt(),4);action('resultsList','expand','P3-PLT-16');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));assert(get('resultsList').innerHTML.includes('Source answer key'));action('resultsList','select','P3-PLT-16');assert.equal(get('tabCount').textContent,10);
click('backTopics');nav('topicCards',{topic:'Fungi and Bacteria'});assert.equal(cnt(),22);nav('subtopicTabs',{subtopic:'Mould growth conditions'});assert.equal(cnt(),4);action('resultsList','expand','P3-FB-12');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));action('resultsList','select','P3-FB-12');assert.equal(get('tabCount').textContent,11);click('reset');nav('subtopicTabs',{subtopic:'Recognising bacteria'});assert.equal(cnt(),3);action('resultsList','expand','P3-FB-17');assert(get('resultsList').innerHTML.includes('not a school paper'));
click('backTopics');nav('topicCards',{topic:'Life Cycles'});assert.equal(cnt(),29);nav('subtopicTabs',{subtopic:'Three-stage animal life cycles'});assert.equal(cnt(),5);action('resultsList','expand','P3-LC-02');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));action('resultsList','select','P3-LC-02');assert.equal(get('tabCount').textContent,12);click('reset');nav('subtopicTabs',{subtopic:'Data and timeline interpretation'});assert.equal(cnt(),4);action('resultsList','expand','P3-LC-22');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
click('backTopics');nav('topicCards',{topic:'Magnets'});assert.equal(cnt(),31);nav('subtopicTabs',{subtopic:'Poles and interactions'});assert.equal(cnt(),5);action('resultsList','expand','P3-MAG-05');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));action('resultsList','select','P3-MAG-05');assert.equal(get('tabCount').textContent,13);click('reset');nav('subtopicTabs',{subtopic:'Magnetic strength and fair tests'});assert.equal(cnt(),5);
nav('levelTabs',{level:'P4'});nav('topicCards',{topic:'Plant System'});assert.equal(cnt(),28);nav('subtopicTabs',{subtopic:'Recognising plant parts'});assert.equal(cnt(),4);action('resultsList','expand','P4-PS-01');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));action('resultsList','select','P4-PS-01');assert.equal(get('tabCount').textContent,14);click('reset');nav('subtopicTabs',{subtopic:'Investigations and data'});assert.equal(cnt(),5);
click('backTopics');assert(get('topicCards').innerHTML.indexOf('Human System')<get('topicCards').innerHTML.indexOf('Plant System'));nav('topicCards',{topic:'Human System'});assert.equal(cnt(),32);nav('subtopicTabs',{subtopic:'Digestive pathway and organs'});assert.equal(cnt(),6);action('resultsList','expand','P4-HS-01');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));action('resultsList','select','P4-HS-01');assert.equal(get('tabCount').textContent,15);
click('backTopics');assert(get('topicCards').innerHTML.indexOf('States of Matter')<get('topicCards').innerHTML.indexOf('Human System'));nav('topicCards',{topic:'States of Matter'});assert.equal(cnt(),35);nav('subtopicTabs',{subtopic:'Measuring volume'});assert.equal(cnt(),7);action('resultsList','expand','P4-SM-16');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));action('resultsList','select','P4-SM-16');assert.equal(get('tabCount').textContent,16);
click('backTopics');assert(get('topicCards').innerHTML.indexOf('Plant System')<get('topicCards').innerHTML.indexOf('Light and Shadows'));nav('topicCards',{topic:'Light and Shadows'});assert.equal(cnt(),36);nav('subtopicTabs',{subtopic:'Straight-line travel'});assert.equal(cnt(),4);action('resultsList','expand','P4-LS-11');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));action('resultsList','select','P4-LS-11');assert.equal(get('tabCount').textContent,17);
click('backTopics');assert(get('topicCards').innerHTML.indexOf('Light and Shadows')<get('topicCards').innerHTML.indexOf('Heat Energy'));nav('topicCards',{topic:'Heat Energy'});assert.equal(cnt(),37);nav('subtopicTabs',{subtopic:'Heat and temperature'});assert.equal(cnt(),5);action('resultsList','expand','P4-HE-02');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));action('resultsList','select','P4-HE-02');assert.equal(get('tabCount').textContent,18);
click('globalSearch');assert.deepEqual(Array.from(get('topic').options).map(o=>o.value),['','Diversity of Living and Non-living Things','Diversity of Plants','Diversity of Animals','Fungi and Bacteria','Diversity of Materials','Life Cycles','Magnets','States of Matter','Human System','Plant System','Light and Shadows','Heat Energy','Reproduction in Plants and Animals']);assert.equal(cnt(),387);assert.equal(nCards(),12);assert.equal(get('scopeFilters').hidden,false);assert.equal(get('subtopicTabs').hidden,true);field('verb','suggest');assert(cnt()>0&&cnt()<387);field('search','zzzzzzzzz');assert.equal(cnt(),0);assert(get('addVisible').disabled);click('reset');assert.equal(cnt(),387);field('skill','Fair test');assert(cnt()>0);assert(get('resultsList').innerHTML.includes('P3-MAT'));assert(get('resultsList').innerHTML.includes('P3-LNT'));click('reset');field('topic',lnt);assert.equal(cnt(),22);field('subtopic','Reproduction');assert.equal(cnt(),2);click('reset');assert.equal(cnt(),387);
click('addVisible');assert.equal(get('tabCount').textContent,387);assert.equal(get('selectedMarks').textContent,1149);assert.equal(get('addVisible').disabled,true);
({get,window}=start());assert.equal(get('tabCount').textContent,387);assert.equal(nCards(),0);click('clearSelection');assert.equal(get('tabCount').textContent,0);
({get,window}=start('?level=P3&topic=Diversity%20of%20Materials&subtopic=Strength'));assert.equal(cnt(),5);assert.equal(get('questionPanel').hidden,false);
({get,window}=start('?question=P3-MAT-10'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P3-LNT-01'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('Source answer key'));
({get,window}=start('?level=P4'));assert.equal(get('topicPanel').hidden,false);assert(get('topicCards').innerHTML.includes('Plant System'));
({get,window}=start('?mode=global&skill=Fair%20test'));assert(cnt()>0);assert(get('resultsList').innerHTML.includes('P3-MAT'));assert(get('resultsList').innerHTML.includes('P3-LNT'));
({get,window}=start('?question=P3-ANI-18'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P3-PLT-16'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P3-FB-12'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P3-LC-02'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P3-MAG-05'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P4-PS-01'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P4-HS-01'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P4-SM-16'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P4-LS-11'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
({get,window}=start('?question=P4-HE-02'));assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
console.log('PASS: source data and totals, default topic landing, level tabs, topic navigation, subtopic tabs, pagination, global and topic search, advanced filters, cross-topic selections, all matching results across pages, persistent selections, worksheet reordering, separate print outputs and deep links.');

(async()=>{
 const manifest=JSON.parse(fs.readFileSync('module-manifest.json','utf8')),release=JSON.parse(fs.readFileSync('release.json','utf8'));
 const index=fs.readFileSync('index.html','utf8');assert.equal(index,fs.readFileSync(release.entrypoint,'utf8'));assert.equal(release.version,manifest.version);assert(index.includes('Version 1.14.0'));
 for(const filename of manifest.release.assets){assert(index.includes(filename));assert.equal(fs.readFileSync(filename,'utf8'),fs.readFileSync(filename.replace('.v1.14.0',''),'utf8'))}
 const before=JSON.stringify(store.get('zps-science-assessment-v1'));
 let requested=false;const next=start('?question=P3-PLT-16',{protocol:'https:',fetch:async(url,opts)=>{assert(url.startsWith('release.json?check='));assert.equal(opts.cache,'no-store');requested=true;return {ok:true,json:async()=>({version:'1.15.0',entrypoint:'index.v1.15.0.html'})}}});
 await new Promise(resolve=>setImmediate(resolve));assert(requested);assert.equal(next.get('releaseBanner').hidden,false);assert.equal(next.get('releaseLink').href,'https://example.com/science-assessment/index.v1.15.0.html?question=P3-PLT-16&v=1.15.0');
 for(const data of [{version:'1.14.0',entrypoint:'index.v1.14.0.html'},{version:'1.4.0',entrypoint:'index.v1.4.0.html'},{version:'1.15.0',entrypoint:'https://evil.invalid'}]){
 const same=start('',{protocol:'https:',fetch:async()=>({ok:true,json:async()=>data})});await new Promise(resolve=>setImmediate(resolve));assert.equal(same.get('releaseBanner').hidden,true);
 }
 const offline=start('',{protocol:'file:',fetch:async()=>{throw Error('Offline preview must not request update metadata');}});assert.equal(offline.get('releaseBanner').hidden,true);
 const failure=start('',{protocol:'https:',fetch:async()=>{throw Error('network failed')}});await new Promise(resolve=>setImmediate(resolve));assert.equal(failure.get('releaseBanner').hidden,true);assert.equal(JSON.stringify(store.get('zps-science-assessment-v1')),before);
 console.log('PASS: release entrypoint and assets, cache-busting metadata request, safe new-version link preserving deep link, same/older/invalid versions, offline and failed network, local selections unchanged.');
})().catch(error=>{console.error(error);process.exitCode=1;});
