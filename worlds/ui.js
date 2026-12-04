const $=id=>document.getElementById(id)
const labels={R:'→ right',L:'← left',U:'↑ up',D:'↓ down',repeat:'repeat',branch:'if',a:'set a to',b:'set b to',width:'set width to',change:'change width by',sum:'set c to a + b',product:'set c to a × b',define:'define Climb (distance)',call:'Climb',step:'Climb with distance',list:'directions',follow:'walk each direction',reverse:'set directions to reversed trail',opposite:'walk opposite of each direction'}
const conditions=[['card is red','red'],['card ≤ 5','small'],['card < 4','low'],['card < 7','mid'],['backpack item 3 is strawberry','fruit']]
for(const [k,label] of Object.entries(labels)){
 Blockly.Blocks['fw_'+k]={init(){
  const row=this.appendDummyInput().appendField(label)
  if(k==='branch')row.appendField(new Blockly.FieldDropdown(conditions),'A')
  else if(['repeat','a','b','width','change','step','list'].includes(k))row.appendField(new Blockly.FieldTextInput(k==='list'?'R':'1'),'A')
  if(['repeat','branch','define'].includes(k))this.appendStatementInput('B0')
  if(k==='branch')this.appendStatementInput('B1').appendField('else')
  this.setPreviousStatement(true);this.setNextStatement(true)
  this.setColour(k.length===1?185:k==='branch'?235:285)
 }}
}
let ws,l,c,trace,index,timer,message,answered,passed
const done=i=>localStorage.getItem('flurb.world.'+i)==='yes'
function menu(){
 $('level').replaceChildren(...levels.map(t=>new Option((done(t.id)?'✓ ':'')+t.id+' · '+t.title,t.id)))
 $('level').value=l.id
}
function clear(){
 clearInterval(timer);trace=null;index=0;passed=false
 if(ws)ws.highlightBlock(null)
}
function draw(f,fruit){
 const g=$('grid');g.replaceChildren();g.style.gridTemplateColumns='repeat('+c.gridWidth+',1fr)'
 for(let y=0;y<c.gridHeight;y++)for(let x=0;x<c.gridWidth;x++){
  const e=document.createElement('span'),j=fruit.findIndex(p=>p[0]===x&&p[1]===y)
  e.title=x+', '+y
  if(c.lavaPos.some(p=>p[0]===x&&p[1]===y)){e.className='hot';e.textContent='🔥'}
  if(j>=f.taken)e.textContent=['🍎','🍌','🍓'][j]+(j+1)
  if(!fruit.length&&x===c.fruitCellX&&y===c.fruitCellY)e.textContent='🍎'
  if(l.id===30&&x===c.flurbCellX&&y===c.flurbCellY)e.textContent='🏠'
  if(x===f.x&&y===f.y)e.textContent='👾'
  g.append(e)
 }
 $('state').textContent='('+f.x+', '+f.y+')  '+f.state+(fruit.length?'  •  Collected '+f.taken+'/3':'')
 ws.highlightBlock(f.id||null)
}
function map(){
 clear();c=l.cases[+$('map').value];answered=!l.choices.length
 $('result').textContent='';const r=simulate(l,c,[]);draw(r.frames[0],r.fruit)
 $('legend').textContent='👾 Flurb   🔥 Lava   •   '+(l.id===30?'Outward list '+c.route:l.id===26?'1 apple → 2 banana → 3 strawberry':'Reach the apple. Right adds x. Down adds y.')
}
function load(){
 clear();if(ws)ws.dispose()
 menu();$('title').textContent=l.world+' / '+l.title
 $('prompt').textContent=l.mode+' · '+l.prompt;$('hint').textContent=l.hint
 $('map').replaceChildren(...l.cases.map((b,i)=>new Option(b.input?'Card '+b.input:'Map '+(i+1),i)))
 const keys=['R','L','U','D']
 if(l.id>=7)keys.push('repeat')
 if(l.id>=11&&l.id<=15)keys.push('branch')
 if(l.id>=16&&l.id<=20)keys.push('a','b','sum','product','width','change')
 if(l.id>=21&&l.id<=25)keys.push('define','call','step')
 if(l.id>=28)keys.push('list','follow','reverse','opposite')
 const quiz=!!l.choices.length
 ws=Blockly.inject('editor',{readOnly:quiz,toolbox:quiz?undefined:{kind:'flyoutToolbox',contents:keys.map(k=>({kind:'block',type:'fw_'+k}))},scrollbars:true,trashcan:!quiz,zoom:{controls:true,startScale:.85}})
 Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(l.starter),ws)
 const first=ws.getTopBlocks(false)[0];if(first)first.moveBy(24,24)
 if(ws.scrollCenter)ws.scrollCenter()
 ws.addChangeListener(e=>{if(!e.isUiEvent&&!quiz&&trace){clear();$('result').textContent='Program changed. Run again.'}})
 $('answers').replaceChildren()
 for(const a of l.choices.slice().sort(()=>Math.random()-.5)){
  const b=document.createElement('button');b.textContent=a;b.onclick=()=>{
   if(a!==l.choices[0]){clear();answered=false;$('result').textContent='Try again. '+l.hint;return}
   answered=true;clear();play()
  };$('answers').append(b)
 }
 map()
}
function read(b){
 const out=[]
 while(b){out.push({id:b.id,k:b.type.slice(3),a:b.getFieldValue('A')||'',body:read(b.getInputTargetBlock('B0')),other:read(b.getInputTargetBlock('B1'))});b=b.getNextBlock()}
 return out
}
function prepare(){
 if(!answered){$('result').textContent='Choose a prediction first.';return false}
 const roots=ws.getTopBlocks(true)
 if(roots.length!==1){$('result').textContent='Connect your blocks in one stack.';return false}
 const p=read(roots[0]);trace=simulate(l,c,p);index=0
 let error=''
 if(!l.choices.length){
  for(const b of l.cases){
   const r=simulate(l,b,p)
   if(r.error){error=(b.input?'Card '+b.input:'Map '+(l.cases.indexOf(b)+1))+' · '+r.error;break}
  }
  const all=ws.getAllBlocks(false),has=k=>all.some(b=>b.type==='fw_'+k)
  if(l.id===7&&(all.length>3||!has('repeat')))error='Use a loop and three blocks or fewer.'
  if([8,9].includes(l.id)&&!has('repeat'))error='Keep the repeat block.'
  if([12,13].includes(l.id)&&!has('branch'))error='Use a card decision.'
  if([17,18].includes(l.id)&&!(p.length===6&&p[0].k==='a'&&p[0].a==='2'&&p[1].k==='b'&&p[1].a==='3'&&p[2].k==='sum'&&p[3].k==='repeat'&&p[3].a==='c'))error='Keep the calculation and repeat c times.'
  if([19,20].includes(l.id)&&(!has('change')||!all.some(b=>b.type==='fw_repeat'&&b.getFieldValue('A')==='width')))error='Change width and repeat using width.'
  if([22,23].includes(l.id)&&(!has('define')||p.filter(b=>b.k==='call').length!==3))error='Keep Climb and its three calls.'
  if(l.id===24&&p.filter(b=>b.k==='step').length!==3)error='Use all three calls.'
  if([28,29].includes(l.id)&&(!has('list')||!has('follow')))error='Repair the direction list and walk it.'
  if(l.id===30&&(!has('reverse')||!has('opposite')))error='Use the reversed trail and opposite moves.'
 }
 passed=!error;message=error||(l.id===5?'Correct! The third arrow leads into lava.':l.choices.length?'Correct prediction!':'Success on all '+l.cases.length+' map(s)!')
 $('result').textContent='Tracing your program…';return true
}
function tick(){
 draw(trace.frames[index++],trace.fruit)
 if(index===trace.frames.length){
  clearInterval(timer);$('result').textContent=message
  if(passed){localStorage.setItem('flurb.world.'+l.id,'yes');menu()}
 }
}
function play(){clear();if(prepare())timer=setInterval(tick,280)}
$('play').onclick=play
$('step').onclick=()=>{clearInterval(timer);if(trace&&index<trace.frames.length||prepare())tick()}
$('reset').onclick=load
$('next').onclick=()=>{l=levels[l.id%levels.length];load()}
$('level').onchange=e=>{l=levels[e.target.value-1];load()}
$('map').onchange=map
l=levels[0];load()
