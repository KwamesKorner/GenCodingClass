// Interpret a small set of blocks. Each case starts with fresh state.
function simulate(level,c,program){
 const id=level.id, v=c.input, vars={}, frames=[], calls=[], bag=['apple','banana','strawberry','orange']
 const trail=[],fruit=[],delta={R:[1,0],L:[-1,0],U:[0,-1],D:[0,1]}
 let x=c.flurbCellX,y=c.flurbCellY,def=null,budget=500,taken=0,list=id===30?c.route:'',moves=''
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 const frame=b=>frames.push({x,y,taken,id:b&&b.id,state:JSON.stringify(vars)+' '+list})
 if(id===26||id===30){
  let a=x,b=y
  for(let i=0;i<c.route.length;i++){
   const d=delta[c.route[i]];a+=d[0];b+=d[1]
   if([1,3,5].includes(i))fruit.push([a,b])
  }
 }
 frame()
 function move(d,b){
  check(--budget>0,'Try a shorter program.')
  check(delta[d],'Use only R, L, U and D.')
  x+=delta[d][0];y+=delta[d][1];moves+=d
  check(x>=0&&y>=0&&x<c.gridWidth&&y<c.gridHeight,'Off the board at '+x+','+y)
  check(!c.lavaPos.some(p=>p[0]===x&&p[1]===y),'Lava at '+x+','+y)
  const j=fruit.findIndex(p=>p[0]===x&&p[1]===y)
  check(j<=taken,'Collect fruit in order.')
  if(j===taken)taken++
  trail.push(d);frame(b)
 }
 function num(a){
  const n=Object.prototype.hasOwnProperty.call(vars,a)?vars[a]:Number(a)
  check(String(a).trim()&&Number.isInteger(n)&&Math.abs(n)<=50,'Use a whole number from −50 to 50 or a defined variable.')
  return n
 }
 function exec(seq,depth){
  check(depth<20,'Too many nested calls.')
  for(const b of seq){
   check(--budget>0,'Try a shorter program.')
   const {k,a,body,other}=b
   if(delta[k])move(k,b)
   else switch(k){
    case 'define':def=body;break
    case 'call':case 'step':{
     check(def,'Define Climb first.');calls.push(k)
     const old=vars.distance;vars.distance=k==='step'?num(a):1
     exec(def,depth+1);vars.distance=old;break
    }
    case 'repeat':{
     const n=num(a);check(n>=0,'Repeat needs a nonnegative count.')
     for(let i=0;i<n;i++)exec(body,depth+1);break
    }
    case 'branch':exec(({red:v==='red',small:v<=5,low:v<4,mid:v<7,fruit:bag[2]==='strawberry'})[a]?body:other,depth+1);break
    case 'a':case 'b':case 'width':vars[k]=num(a);break
    case 'change':vars.width=num('width')+num(a);break
    case 'sum':case 'product':vars.c=k==='sum'?num('a')+num('b'):num('a')*num('b');break
    case 'list':
     list=a.toUpperCase().replace(/[ ,]/g,'')
     check(/^[RLUD]{1,499}$/.test(list),'Enter up to 499 directions using R, L, U and D.')
     break
    case 'follow':for(const d of list)move(d,b);break
    case 'reverse':list=trail.slice().reverse().join('');break
    case 'opposite':for(const d of list)move(({R:'L',L:'R',U:'D',D:'U'})[d],b);break
    default:throw Error('Unknown block')
   }
   frame(b)
  }
 }
 let error=''
 try{
  exec(program,0)
  if(!level.choices.length){
   check(taken===fruit.length,'Collect every fruit.')
   if(id===30)check(moves===c.route+c.route.split('').reverse().map(d=>({R:'L',L:'R',U:'D',D:'U'})[d]).join(''),'Retrace the whole trail home.')
   else check(x===c.fruitCellX&&y===c.fruitCellY,'Keep going to the fruit.')
   if(id===25)check(calls.length>=2&&def.length,'Reuse Climb twice.')
  }
 }catch(e){error=e.message}
 return {frames,fruit,moves,error}
}
