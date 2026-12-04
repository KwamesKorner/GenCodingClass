import json,subprocess,xml.etree.ElementTree as E, pathlib
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
import build
def parse(s):
 def seq(z):
  out=[]
  while z is not None:
   out.append(dict(k=z.get('type')[3:],a=z.findtext('field',''),body=seq(z.find("statement[@name='B0']/block")),other=seq(z.find("statement[@name='B1']/block"))))
   z=z.find('next/block')
  return out
 return seq(E.fromstring(s.replace(' xmlns="https://developers.google.com/blockly/xml"','')).find('block'))
data=build.levels
assert len(data)==30
for l in data:
 for k in ('solution','starter'):l[k]=parse(l[k])
js=Path('engine.js').read_text()+'\nconst levels='+json.dumps(data)+r'''
let n=0
for(const l of levels)for(const c of l.cases){
 const r=simulate(l,c,l.solution)
 if(r.error||!r.moves.startsWith(l.id===2?'RRU':c.route))throw Error(l.id+' '+r.error+' '+r.moves)
 if(!l.choices.length&&!simulate(l,c,l.starter).error&&l.id!==7)throw Error('starter passes '+l.id)
 if(l.id===5&&!simulate(l,c,l.starter).error)throw Error('expected lava')
 n++
}
console.log(n+' cases passed')
'''
import shutil
subprocess.run(['node'] if shutil.which('node') else ['osascript','-l','JavaScript'],input=js,text=True,check=True)
