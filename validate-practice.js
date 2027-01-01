const vm=require('vm'),fs=require('fs'),assert=require('assert');
const bank=JSON.parse(fs.readFileSync('questions.json'));
const store=new Map(),elements={};
let mode='',printed=false;
const ctx2d={clearRect(){},save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},fill(){},closePath(){}};
function fake(id){
 if(elements[id])return elements[id];
 const o={id,value:'',innerHTML:'',textContent:'',listeners:{},hidden:false,disabled:false,width:900,height:313,dataset:{},setAttribute(){},select(){},replaceChildren(...opts){this.options=opts;this.value=opts[0]?.value||''},addEventListener(n,fn){this.listeners[n]=fn},querySelector(s){return fake(id+s)},querySelectorAll(s){return s==='[data-tool]'?['pen','arrow','line','eraser'].map(t=>Object.assign(fake(id+t),{dataset:{tool:t}})):[]},getContext(){return ctx2d},getBoundingClientRect(){return {left:0,top:0,width:900,height:313}},setPointerCapture(){},toDataURL(){return 'data:image/png;base64,TEST'}};
 return elements[id]=o;
}
const win={SCIENCE_BANK:bank,ZPSPracticeHost:{showMode:m=>mode=m,selected:()=>['P4-HE-06','P5-RP-23'],stimulus:()=>'<p>Stimulus</p>'},print(){printed=true}};
const context={window:win,document:{getElementById:fake,createElement:fake},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},location:{search:'?practice=P4-HE-06,P5-RP-23',href:'https://example.com/index.html?practice=P4-HE-06,P5-RP-23'},URL,URLSearchParams,Option:class{constructor(text,value){this.text=text;this.value=value}},confirm:()=>true,navigator:{},console};
vm.createContext(context);vm.runInContext(fs.readFileSync('practice.js','utf8'),context);
assert.equal(mode,'practice');assert(fake('practiceProgress').textContent.includes('P4-HE-06'));assert(fake('practiceQuestion').innerHTML.includes('data-tool="arrow"'));
let root=fake('practiceQuestion[data-part="a"]'),c=fake(root.id+'canvas'),e={button:0,pointerId:1,clientX:100,clientY:60,preventDefault(){}};
c.listeners.pointerdown(e);c.listeners.pointermove({...e,clientX:600});c.listeners.pointerup({...e,clientX:600});
const read=()=>JSON.parse(store.get('zps-science-practice-v1'));
assert.equal(read()['P4-HE-06-a'].strokes[0].tool,'arrow');
fake('response-b').listeners.input({target:{value:'A is hotter than B.'}});assert.equal(read()['P4-HE-06-b'].text,'A is hotter than B.');
root.querySelector('[data-undo]').onclick();assert.equal(read()['P4-HE-06-a'].strokes.length,0);
fake('practiceNext').onclick();assert(fake('practiceProgress').textContent.includes('P5-RP-23'));
fake('practiceExport').onclick();assert(fake('printArea').innerHTML.includes('A is hotter than B.'));assert(fake('printArea').innerHTML.includes('Student drawing'));assert(!fake('printArea').innerHTML.includes('Teacher marking guide'));
fake('practiceReset').onclick();assert.deepEqual(read(),{});
setImmediate(()=>{assert(printed);console.log('PASS mock DOM: direct link, typed answer, pointer drawing and local storage, undo, navigation, export content, reset. Real browser not tested.')});
