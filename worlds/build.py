import json,random,xml.etree.ElementTree as E
from collections import deque
titles='Will Flurb make it?|Where will Flurb stop?|Missing instruction|Broken program|Become the teacher|Staircase|Do more with less|How many times?|Broken staircase|Which program is better?|Left or right?|Fix the fork|Prepare for anything|Secret rule|Three-way fork|Mystery number|Change the number|Broken calculator|Growing staircase|Shrinking staircase|Spot the pattern|Invent a block|Fix it once|One block, many sizes|Build a toolkit|Shopping list|Backpack|Instruction backpack|Corrupted map|Journey home'.split('|')
worlds=['Code Detective','Efficiency Lab','Forked Forest','Number Factory','Pattern Workshop','Fruit Expedition']
D=dict(R=(1,0),L=(-1,0),U=(0,-1),D=(0,1))
def path(p,r):
 yield p
 for d in r:
  a,b=D[d];p=p[0]+a,p[1]+b;yield p
def board(x,y,r,n=8,v=0):
 p=list(path((x,y),r)); cells={(i,j) for i in range(n) for j in range(n)}
 assert set(p)<=cells
 rng=random.Random(str(p));lava={q for q in sorted(cells-set(p)) if rng.random()<.37 or any(t in p for t in list(path(q,'R'))+list(path(q,'D'))+list(path(q,'L'))+list(path(q,'U'))) and rng.random()<.78}
 if r=='RRUR':lava.add((2,4))
 if r=='RURURU':lava.add((0,3))
 if r=='RRRRRUU':lava.add((7,5))
 assert not lava.intersection(p)
 seen={p[0]};q=deque(seen)
 while q:
  a=q.popleft()
  for d in D:
   b=list(path(a,d))[1]
   if b in cells-lava-seen:seen.add(b);q.append(b)
 assert p[-1] in seen
 return dict(gridWidth=n,gridHeight=n,flurbCellX=x,flurbCellY=y,flurbPosition=dict(x=x,y=y),fruitCellX=p[-1][0],fruitCellY=p[-1][1],lavaPos=[[i,j,'|'] for i,j in sorted(lava)],input=v,route=r)
def xml(code):
 root=E.Element('xml',xmlns='https://developers.google.com/blockly/xml')
 def seq(parent,items):
  for item in items:
   k,a,*b=item if isinstance(item,tuple) else (item,'')
   z=E.SubElement(parent,'block',type='fw_'+k)
   if a!='':E.SubElement(z,'field',name='A').text=str(a)
   for j,s in enumerate(b):
    if s:seq(E.SubElement(z,'statement',name='B'+str(j)),s)
   if item is not None:parent=E.SubElement(z,'next')
 seq(root,code)
 for z in root.iter('block'):
  if not len(z[-1]) and z[-1].tag=='next':z.remove(z[-1])
 return E.tostring(root,encoding='unicode')
levels=[]
def add(prompt,hint,sol,start='',quiz='',mode='Build'):
 i=len(levels)+1
 levels.append(dict(id=i,title=titles[i-1],world=worlds[(i-1)//5],mode='Predict' if quiz else mode,prompt=prompt,hint=hint,choices=quiz.split('|') if quiz else [],cases=cases,starter=xml(start),solution=xml(sol)))
cases=[board(0,3,'RRUR',5)]
add('Will Flurb get the fruit?','Trace each arrow.','RRUR','RRUR','Yes|Stops short|Hits lava')
add('Where does Flurb stop? Count from zero at the top left.','Right changes x.','RRU','RRU','2,2|3,2|2,3')
add('Insert one move before the last arrow.','Look above the turn.','RRUR','RRR',mode='Complete')
add('Replace one wrong arrow.','Check move three.','RRUR','RRDR',mode='Debug')
add('Why does this program fail?','Compare the third move with the fruit.','RRUR','RRDR','Wrong direction|Too many moves|Needs a loop')
cases=[board(0,4,'RURURU',5)]
s=[('repeat','3','RU')]
add('Climb the stairs with arrows.','Look for pairs.','RURURU')
add('Use at most three blocks.','Repeat a pair.',s,'RURURU',mode='Optimize')
add('Fix the repeat count.','Count the steps.',s,[('repeat','1','RU')],mode='Complete')
add('Repair the order inside the loop.','Which move is safe first?',s,[('repeat','3','UR')],mode='Debug')
add('Compare this loop with six separate arrows. Which uses fewer blocks and how many moves does it make?','Count blocks and moves separately.',s,s,'Loop, six moves|Loop, three moves|Arrows, six moves')
def forks(vals,test):return [board(3,4,'UU'+('LL' if test(v) else 'RR'),6,v) for v in vals]
cases=forks(['red','black'],lambda v:v=='red')
f=['U','U',('branch','red','LL','RR')]
add('With a red card, which side wins?','Follow the first branch.',f,f,'Left|Right')
add('Repair both card paths.','Check which color turns left.',f,['U','U',('branch','red','RR','LL')],mode='Debug')
add('Solve both colors with one program.','Move up twice before deciding.',f)
cases=forks(range(1,11),lambda v:v<=5)
g=['U','U',('branch','small','LL','RR')]
add('Predict the turns for 3, 5 and 8 in order.','Does 5 count as five or less?',g,g,'Left, left, right|Left, right, right|Right, left, left')
cases=[board(3,5,'UU'+('LL' if v<4 else 'UU' if v<7 else 'RR'),6,v) for v in range(1,11)]
add('Cards 1–3 go left, 4–6 straight, 7–10 right. Pass all ten.','Nest another decision inside else.',['U','U',('branch','low','LL',[('branch','mid','UU','RR')])])
cases=[board(1,5,'RRRRRUU')]
def calc(b='3',op='sum'):return [('a','2'),('b',b),(op,''),('repeat','c','R'),'U','U']
add('What is c, and will Flurb succeed?','Add the two values.',calc(),calc(),'5, yes|6, no|5, no')
add('Change b to reach the turn.','Count the spaces before going up.',calc(),calc('1'),mode='Complete')
add('Replace the calculation. Keep a and b.','Compare addition and multiplication.',calc(),calc(op='product'),mode='Debug')
def stairs(w,d):return [('width',w),('repeat','3',[('repeat','width','R'),'U',('change',d)])]
cases=[board(0,6,'RURRURRRU')]
add('Make each step one space wider.','Change width after moving up.',stairs('1','1'),stairs('1','0'),mode='Complete')
cases=[board(0,6,'RRRURRURU')]
add('Start three spaces wide. Shrink each step by one.','Try a negative change.',stairs('3','-1'))
cases=[board(0,6,'RURUURURRRUR')]
add('Which three-move pattern occurs three times?','Look at the beginning and end.',cases[0]['route'],cases[0]['route'],'RUR|UUR|RRR')
def climb(body):return [('define','',body),'call','U','U','call','R','call']
add('Fill in Climb so all three calls work.','Use the repeated group.',climb('RUR'),climb(''),mode='Complete')
add('Fix all three calls with one edit.','Look inside Climb.',climb('RUR'),climb('RDR'),mode='Debug')
cases=[board(0,6,'RURRRURRU')]
def step(n):return [('define','',[('repeat','distance','R'),'U']),('step','1'),('step',n),('step','2')]
add('Find the middle distance.','Count spaces between upward turns.',step('3'),step('1'),mode='Complete')
cases=[board(6,6,'LULUULULLU')]
add('Define Climb and call it twice.','Find a repeated left turn.',[('define','','LUL'),'call','U','U','call','L','U'])
cases=[board(1,6,'RRUULU')]
add('Collect apple, banana, then strawberry.','Follow the numbered fruit.','RRUULU')
cases=[board(2,2,'R',5)]
p=[('branch','fruit','R','L')]
add('Backpack = apple, banana, strawberry, orange. Positions start at 1. Which way?','Count to item three.',p,p,'Right|Left')
for x,y,r,b,t in [(5,5,'LLURUU','LLRUU','Insert the missing letter.'),(2,2,'DDLDRR','DDLURR','Repair one wrong letter.')]:
 cases=[board(x,y,r)]
 add(t+' Use R, L, U, D in the direction list.','Trace one letter at a time.',[('list',r),'follow'],[('list',b),'follow'],mode='Debug')
cases=[board(1,6,'RRUULU'),board(1,6,'RUURUL')]
add('Collect the numbered fruit, then use the recorded trail to retrace every step home on both maps. The outward list changes automatically.','Reverse the trail, then walk the opposite of each arrow.',['follow','reverse','opposite'],['follow'])
open('levels.js','w').write('const levels = '+json.dumps([{k:v for k,v in l.items() if k!='solution'} for l in levels],indent=2)+';\n')
with open('TeacherGuide.md','w') as out:
 print('# Flurb teacher guide\n\nAsk students to predict, trace, then explain one change. R, L, U and D each move one square. Coordinates start at the upper left. For level 2 the prediction stops one move before the full board route. For level 30 reverse the outward route and invert each move.\n',file=out)
 for l in levels:
  print(f"## {l['id']} {l['title']}\n\n"+l['prompt']+'\n\nHint — '+l['hint'],file=out)
  if l['choices']:print('\nAnswer — '+l['choices'][0],file=out)
  for r in dict.fromkeys(c['route'] for c in l['cases']):
   print('\nBoard route',r,'for',', '.join(str(c['input'] or 'map '+str(i+1)) for i,c in enumerate(l['cases']) if c['route']==r),file=out)
  print('\n<details><summary>Blockly solution XML</summary>\n\n```xml\n'+l['solution']+'\n```\n</details>',file=out)
 if l is not levels[-1]:print(file=out)
