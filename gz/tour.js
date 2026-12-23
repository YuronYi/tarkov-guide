(()=>{
// Source frame key at 4 fps, diagram coordinates, outward and return bearings.
// Diagrams keep floors separate. Connections are explicit, never inferred from frame order.
const groups=[
 ['레스토랑 · 홀',[
 [366,28,30,-5,180],[428,70,30,0,-93],[471,112,30,32,170],[517,154,30,155,-165],[565,196,30,82,-145],[615,238,30,2,165],[673,280,30,42,-80],[729,324,30,147,-92],[809,324,98,8,166],[855,277,98,64,-75],[903,230,98,-105,54]]],
 ['계단 · 레스토랑 상층',[
 [956,28,95,-122,119],[991,76,95,75,169],[1030,124,95,-124,0],[1070,170,95,-71,160],[1109,216,95,-5,143],[1166,262,95,169,-137],[1209,316,95,23,127],[1259,316,35,111,-160],[1304,264,35,100,-32],[1361,212,35,-31,135],[1424,166,35,-176,-48]]],
 ['오아시스 · 로비',[
 [1516,28,34,63,-126],[1562,78,34,-4,175],[1630,128,34,-97,111],[1686,178,34,-68,158],[1743,228,34,-98,46],[1809,278,34,5,139],[1851,328,34,-73,52],[1909,328,97,-85,24],[2475,178,97,25,-101]]],
 ['오아시스 · 상층',[
 [1970,40,35,25,108],[2026,104,35,-133,95],[2084,168,35,75,160],[2146,232,35,-33,187],[2200,296,35,-39,172],[2255,296,98,-143,148],[2319,206,98,0,173]]],
 ['산책로 · 계단',[
 [2525,24,32,70,-75],[2587,72,32,4,180],[2646,120,32,85,-85],[2702,168,32,-40,158],[2778,216,32,-86,60],[2830,264,32,-119,55],[2878,312,32,-139,158],[2935,312,98,6,-105],[2972,242,98,-70,-160]]],
 ['광장 · 정류장',[
 [3016,26,32,128,-150],[3105,84,32,-84,116],[3173,142,32,-144,41],[3365,200,32,-25,-126],[3425,258,32,-89,96],[3482,316,32,72,-90],[3561,316,98,-15,-163],[3617,246,98,82,-120]]],
 ['보행로 · 카페',[
 [3695,26,33,5,176],[3754,78,33,8,-167],[3830,130,33,-84,160],[3926,182,33,16,-123],[3976,234,33,100,-153],[4035,286,33,-8,165],[4095,336,33,4,178],[4143,336,98,-124,110],[4208,263,98,75,-166],[4308,190,98,91,-117]]],
 ['로비 · 내부 통로',[
 [4358,26,31,-13,157],[4410,74,31,5,90],[4516,122,31,0,-147],[4563,170,31,-27,172],[4664,218,31,0,-75],[4720,266,31,-20,130],[4773,314,31,123,-123],[4828,314,96,-13,169],[4872,242,96,-107,107],[4919,183,96,55,-148],[4461,74,96,2,120]]],
 ['회전문 · 매장',[
 [4978,42,66,-69,125],[5032,112,66,-19,173],[5099,182,66,-54,120],[5144,252,66,35,-131],[5206,322,66,104,-158]]],
 ['야외 정원 · 검문소',[
 [5310,26,30,-8,137],[5366,85,30,-8,162],[5427,144,30,-52,153],[5487,203,30,29,-110],[5539,262,30,-26,159],[5587,321,30,-3,-160],[5645,321,98,18,-174],[5699,248,98,-25,123],[5746,175,98,-38,161],[5801,102,98,-94,-143]]]
]
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),track=$('track'),svg=track.querySelector('svg'),select=document.querySelector('select'),out=document.querySelector('output')
const points=new Map(),chain=(...ids)=>ids.slice(1).forEach((b,i)=>connect(ids[i],b))
function connect(a,b,at=points.get(a).front,back=points.get(b).back){
 points.get(a).edges.push({to:b,at,back})
 points.get(b).edges.push({to:a,at:back,back:at})
}
groups.forEach(([name,rows],group)=>{
 select.add(new Option(name,group))
 for(const [id,x,y,front,back] of rows)points.set(id,{id,x,y,front,back,group,edges:[]})
 chain(...rows.slice(0,[2,7].includes(group)?-1:undefined).map(r=>r[0]))
})
chain(903,956);connect(1424,428,165,-150);connect(517,1516,28,-126)
connect(1909,1970);connect(1686,2475,-4,-101);connect(2475,2525)
connect(2972,3016);connect(3617,3695);connect(4308,4358);connect(4410,4461,100,120)
connect(4919,4978);connect(4978,5310,0,127)
const rad=Math.PI/180,delta=a=>((a+180)%360+360)%360-180
const url=id=>'gz/'+id+'.webp',historyStack=[]
let here,yaw=0,photo,drag,raf=0,version=0,fan
const movie=$('crossing'),skip=$('skip')
function diagram(){
 const rows=groups[here.group][1]
 select.value=here.group
 track.querySelectorAll('button').forEach(el=>el.remove())
 let lines=''
 for(const [i,x,y] of rows){
  const b=document.createElement('button')
  b.style.left=x/3.6+'%';b.style.top=y/1.32+'%'
  b.setAttribute('aria-label','동선도 왼쪽에서 '+Math.round(x/3.6)+'%, 위에서 '+Math.round(y/1.32)+'%')
  b.classList.toggle('active',here.id===i)
  b.onclick=()=>reveal(i)
  track.append(b)
  for(const {to} of points.get(i).edges){
   const p=points.get(to)
   if(p.group===here.group&&i<to)lines+='M'+x+' '+y+'L'+p.x+' '+p.y
  }
 }
 svg.innerHTML='<path d="'+lines+'" fill="none" stroke="#78cfbe" stroke-width="2" stroke-dasharray="4 3"/><path fill="#ffba4988" stroke="#ffcb77"/>'
 fan=svg.lastChild
}
function arrows(){
 $('roadWays').replaceChildren()
 for(const edge of here.edges){
  const b=document.createElement('button')
  b.className='way';b.hidden=true
  if(here.id===3173&&edge.to===3365)b.classList.add('hazard')
  b.innerHTML='<svg viewBox="0 0 56 32" aria-hidden="true"><path d="M3 20 28 4 53 20 53 29 28 15 3 29Z"/></svg>'
  b.onclick=()=>{
   if(!photo)return
   if(b.dataset.side){yaw=edge.at;repaint()}
   else if(here.id===3173&&edge.to===3365)cross()
   else reveal(edge.to,edge.to===3016?14:edge.back+180+delta(yaw-edge.at))
   canvas.focus({preventScroll:true})
  }
  edge.el=b;$('roadWays').append(b)
 }
}
function project(w,f){
 const half=Math.atan(w/(2*f))
 const base=here.edges.find(e=>points.get(e.to).group===here.group)||here.edges[0],p=points.get(base.to)
 const angle=Math.atan2(p.y-here.y,p.x-here.x)/rad+yaw-base.at
 const a=30*Math.cos(half),b=30*Math.sin(half)
 fan.setAttribute('d','M0 0 L'+a+' '+(-b)+' A30 30 0 0 1 '+a+' '+b+' Z')
 fan.setAttribute('transform','translate('+here.x+' '+here.y+') rotate('+angle+')')
 const sides={left:0,right:0},busy=[]
 for(const edge of here.edges){
  const el=edge.el,d=delta(edge.at-yaw)
  const side=Math.abs(d)>half/rad?(d<0?'left':'right'):''
  el.hidden=false;el.dataset.side=side
  el.setAttribute('aria-label',side?(d<0?'왼쪽 길 보기':'오른쪽 길 보기'):'이 방향으로 이동')
  let x=Math.max(44,Math.min(canvas.clientWidth-44,canvas.clientWidth*(.5+f*Math.tan(d*rad)/w)))
  let level=busy.filter(v=>Math.abs(v-x)<70).length
  if(!side)busy.push(x)
  el.style.top=(side?28+19*sides[side]++:72-19*level)+'%'
  el.style.left=side?(d<0?'26px':'calc(100% - 26px)'):x+'px'
  el.style.setProperty('--turn',(side?(d<0?-90:90):d*.75)+'deg')
 }
}
function draw(){
 raf=0
 if(!photo)return
 const w=canvas.width,h=canvas.height,W=photo.naturalWidth,H=photo.naturalHeight
 const f=Math.max(h/(2*Math.tan(21*Math.PI/180)),w/(2*Math.tan(56*Math.PI/180)))
 const middle=W*yaw/360,unit=W/(2*Math.PI)
 for(let x=0;x<w;x+=2){
  const dx=x+1-w/2,sx=(middle+unit*Math.atan(dx/f)+W*2)%W
  const sh=unit*2*Math.atan(h/2/Math.hypot(f,dx))
  const sw=unit*2*f/(dx*dx+f*f)
  ctx.drawImage(photo,Math.max(0,Math.min(W-sw,sx-sw/2)),(H-sh)/2,sw,sh,x,0,2,h)
 }
 project(w,f)
}
function repaint(){if(!raf)raf=requestAnimationFrame(draw)}
function size(){
 const r=Math.min(2,devicePixelRatio,1600/canvas.clientWidth)
 canvas.width=Math.round(canvas.clientWidth*r);canvas.height=Math.round(canvas.clientHeight*r)
 repaint()
}
new ResizeObserver(size).observe(canvas)
function rotate(d){yaw=(yaw+d+360)%360;repaint()}
canvas.onpointerdown=e=>{
 if(drag)return
 drag={id:e.pointerId,x:e.clientX};canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 rotate((drag.x-e.clientX)*50/canvas.clientHeight)
 drag.x=e.clientX
}
canvas.onlostpointercapture=()=>drag=null
canvas.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-8:8)}
}
function reveal(id,heading,save=true){
 if(save&&here&&here.id!==id)historyStack.push([here.id,yaw])
 const ticket=++version
 here=points.get(id);yaw=heading??(id===3016?14:here.front)
 $('back').disabled=!historyStack.length
 if(!movie.hidden)stopMovie()
 diagram();arrows()
 photo=null;out.textContent='풍경 불러오는 중…'
 const image=new Image()
 image.onload=()=>{
  if(ticket!==version)return
  photo=image;size();out.textContent=here.id===3173?'정류장 방향 이동 시 섬광과 흔들림 주의':''
  for(const edge of here.edges)new Image().src=url(edge.to)
 }
 image.onerror=()=>{if(ticket===version)out.textContent='정면을 눌러 다시 불러오세요'}
 image.src=url(id)
}
$('back').onclick=()=>{if(historyStack.length)reveal(...historyStack.pop(),false)}
$('front').onclick=()=>{if(!photo)return reveal(here.id);yaw=here.id===3016?14:here.front;repaint()}
$('light').onclick=()=>$('light').setAttribute('aria-pressed',canvas.classList.toggle('lit'))
select.onchange=()=>reveal(groups[+select.value][1][0][0],select.value==='0'?82:undefined)

function stopMovie(){
 movie.onended=movie.onerror=null
 movie.pause();movie.hidden=skip.hidden=true
}
function cross(){
 if(!movie.hidden)return
 const finish=()=>{
  if(movie.hidden)return
  stopMovie();reveal(3365,-150)
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches || $('safe').checked)return reveal(3365,-150)
 skip.onclick=movie.onended=movie.onerror=finish
 movie.src='gz/crossing.mp4'
 movie.hidden=skip.hidden=false
 movie.play().catch(finish)
}
const gallery=$('gallery')
const keys=[...points.keys()].sort((a,b)=>a-b)
$('total').textContent=groups.length+'개 구역 · '+keys.length+'곳'
for(const [name,rows] of groups){
 const heading=document.createElement('h2'),grid=document.createElement('div')
 heading.textContent=name+' · '+rows.length+'곳'
 grid.className='grid'
 for(const [id] of rows){
  const i=keys.indexOf(id),b=document.createElement('button')
  b.style.backgroundPosition=(i%7)*100/6+'% '+Math.floor(i/7)*100/12+'%'
  b.setAttribute('aria-label',name+' 풍경 열기')
  b.onclick=()=>{gallery.close();reveal(id,id===366?82:undefined);window.scrollTo(0,0)}
  grid.append(b)
 }
 $('tiles').append(heading,grid)
}
$('browse').onclick=()=>{
 if(!movie.hidden)stopMovie()
 gallery.showModal()
 gallery.scrollTop=0
 const buttons=gallery.querySelectorAll('.grid button')
 ;[...points.keys()].forEach((id,i)=>buttons[i].classList.toggle('current',id===here.id))
}
$('close').onclick=()=>gallery.close()
reveal(366,82)
})()
