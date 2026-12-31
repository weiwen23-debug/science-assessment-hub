const fs=require('fs'),vm=require('vm'),assert=require('assert');
class Fake{
 constructor(id){this.id=id;this.value='';this.checked=true;this.innerHTML='';this.textContent='';this.listeners={};this.dataset={};this.classList={toggle(){}}}
 replaceChildren(...opts){this.options=opts;if(!opts.some(o=>o.value===this.value))this.value='';}
 addEventListener(e,f){this.listeners[e]=f;} setAttribute(){} querySelectorAll(){return []}
 trigger(e='click',event={}){return this.listeners[e]?.(event)}
}
const elements={};const get=id=>elements[id]||=new Fake(id);
get('worksheetTitle').value='P3 Science — Diversity of Materials Practice';
const store=new Map(),window={addEventListener(){},scrollTo(){},print(){window.didPrint=true}};
const document={getElementById:get,querySelectorAll(){return []}};
const ctx={window,document,URLSearchParams,Option:class{constructor(text,value){this.text=text;this.value=value}},localStorage:{getItem(k){return store.get(k)},setItem(k,v){store.set(k,v)}},URL,confirm:()=>true,console};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('bank.js','utf8'),ctx);
vm.runInContext(fs.readFileSync('app.js','utf8'),ctx);
const bank=window.SCIENCE_BANK;
assert.deepEqual(JSON.parse(JSON.stringify(bank)),JSON.parse(fs.readFileSync('questions.json','utf8')));
assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);
for(const q of bank){assert.equal(q.parts.reduce((s,p)=>s+p.marks,0),q.marks);assert(q.source.url.startsWith('https://'));assert(q.syllabus.properties.length>0);}
assert.equal(bank.filter(q=>q.id.startsWith('P3-MAT')).flatMap(q=>q.stimulus).filter(s=>s.type==='table').length,19);assert.equal(bank.flatMap(q=>q.stimulus).filter(s=>s.type==='image').length,3);
assert.equal(bank.length,55);assert.equal(bank.reduce((s,q)=>s+q.parts.length,0),131);assert.equal(bank.reduce((s,q)=>s+q.marks,0),169);
const cnt=()=>Number(get('resultCount').textContent.split(' ')[0]);
assert.equal(cnt(),55);
get('subtopic').value='Strength';get('subtopic').trigger('change');assert.equal(cnt(),5);get('addVisible').trigger();assert.equal(get('tabCount').textContent,5);assert.equal(get('selectedMarks').textContent,16);
get('reset').trigger();assert.equal(cnt(),55);
get('search').value='viewing a display of insects';get('search').trigger('input');assert.equal(cnt(),1);
function action(el,action,id){get(el).trigger('click',{target:{closest(){return {dataset:{action,id}}}}})}
action('resultsList','expand','P3-MAT-10');assert(get('resultsList').innerHTML.includes('data:image/png;base64'));assert(get('resultsList').innerHTML.includes('Maha Bodhi'));
action('resultsList','select','P3-MAT-10');assert.equal(get('tabCount').textContent,6);assert.equal(get('selectedMarks').textContent,18);
get('openBuilder').trigger();assert.equal(get('builder').hidden,false);
action('selectedList','up','P3-MAT-10');assert(JSON.parse(store.get('zps-science-assessment-v1')).selected[4]==='P3-MAT-10');
get('printStudent').trigger();assert.equal((get('printArea').innerHTML.match(/class="print-question"/g)||[]).length,6);assert(!get('printArea').innerHTML.includes('class="answer"'));assert(!get('printArea').innerHTML.includes('Source reference:'));assert(get('printArea').innerHTML.includes('writing-line'));
get('printTeacher').trigger();assert.equal((get('printArea').innerHTML.match(/class="source"/g)||[]).length,6);assert(get('printArea').innerHTML.includes('class="answer"'));assert(!get('printArea').innerHTML.includes('writing-line'));
get('reset').trigger();get('verb').value='suggest';get('verb').trigger('change');assert(cnt()>0&&cnt()<55);get('search').value='zzzzzzzzz';get('search').trigger('input');assert.equal(cnt(),0);assert(get('addVisible').disabled);
get('reset').trigger();get('topic').value='Diversity of Materials';get('topic').trigger('change');get('skill').value='Fair test';get('skill').trigger('change');assert.equal(cnt(),2);
get('reset').trigger();get('topic').value='Diversity of Materials';get('topic').trigger('change');get('difficulty').value='Foundation';get('difficulty').trigger('change');assert.equal(cnt(),12);
get('reset').trigger();get('topic').value='Diversity of Materials';get('topic').trigger('change');get('marks').value='5-99';get('marks').trigger('change');assert.equal(cnt(),1);
action('selectedList','remove','P3-MAT-10');assert.equal(get('tabCount').textContent,5);
get('clearSelection').trigger();assert.equal(get('tabCount').textContent,0);assert(get('printTeacher').disabled);
get('reset').trigger();window.location={search:'?level=P3&topic=Diversity%20of%20Materials&subtopic=Strength'};
vm.runInContext(fs.readFileSync('app.js','utf8'),ctx);assert.equal(cnt(),5);
get('reset').trigger();window.location={search:'?question=P3-MAT-10'};
vm.runInContext(fs.readFileSync('app.js','utf8'),ctx);assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('data:image/png;base64'));
console.log('PASS: data, filters, question expansion, select/add all, reordering, worksheet student/teacher isolation, local persistence writes and removal.');

get('reset').trigger();get('topic').value='Diversity of Living and Non-living Things';get('topic').trigger('change');assert.equal(cnt(),22);
get('subtopic').value='Reproduction';get('subtopic').trigger('change');assert.equal(cnt(),2);
action('resultsList','expand','P3-LNT-22');assert(get('resultsList').innerHTML.includes('Syllabus verified'));
get('addVisible').trigger();assert.equal(get('tabCount').textContent,2);
get('printStudent').trigger();assert(!get('printArea').innerHTML.includes('class="answer"'));assert(!get('printArea').innerHTML.includes('Source reference:'));
get('printTeacher').trigger();assert(get('printArea').innerHTML.includes('class="answer"'));assert(get('printArea').innerHTML.includes('MOE syllabus'));
get('clearSelection').trigger();get('reset').trigger();
window.location={search:'?question=P3-LNT-01'};vm.runInContext(fs.readFileSync('app.js','utf8'),ctx);assert.equal(cnt(),1);assert(get('resultsList').innerHTML.includes('Source answer key'));
console.log('PASS: new-topic filtering, syllabus supplement provenance, new-topic worksheet printing and direct source-key link.');
