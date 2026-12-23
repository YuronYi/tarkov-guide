(()=>{
// Video frame, diagram position and local bearings. Paths are independent of shooting order.
const stops=[
 [366, 15, 15, -5, 180],
 [428, 45, 15, 0, -93],
 [471, 45, 45, 32, 170],
 [517, 45, 75, 155, -165],
 [565, 75, 75, 82, -145],
 [615, 105, 75, 2, 165],
 [673, 135, 75, 42, -80],
 [729, 165, 75, 147, -92],
 [809, 195, 75, 8, 166],
 [855, 225, 75, 64, -75],
 [903, 255, 75, -105, 54],
 [956, 285, 75, -122, 119],
 [991, 315, 45, 75, 169],
 [1030, 315, 15, -124, 0],
 [1070, 285, 15, -71, 160],
 [1109, 255, 15, -5, 143],
 [1166, 225, 15, 169, -137],
 [1209, 195, 15, 23, 127],
 [1259, 165, 15, 111, -160],
 [1304, 135, 15, 100, -32],
 [1361, 105, 15, -31, 135],
 [1424, 75, 15, -176, -48],
 [1516, 45, 105, 63, -126],
 [1562, 75, 105, -4, 175],
 [1630, 105, 105, -97, 111],
 [1686, 135, 105, -68, 158],
 [1743, 165, 105, -98, 46],
 [1809, 195, 105, 5, 139],
 [1851, 225, 105, -73, 52],
 [1909, 255, 105, -85, 24],
 [1970, 285, 105, 25, 108],
 [2026, 315, 105, -133, 95],
 [2084, 345, 105, 75, 160],
 [2146, 375, 105, -33, 187],
 [2200, 375, 135, -39, 172],
 [2255, 345, 135, -143, 148],
 [2319, 315, 135, 0, 173],
 [2475, 135, 135, 25, -101],
 [2525, 105, 135, 70, -75],
 [2587, 75, 135, 4, 180],
 [2646, 45, 135, 85, -85],
 [2702, 15, 135, -40, 158],
 [2778, 15, 165, -86, 60],
 [2830, 45, 165, -119, 55],
 [2878, 75, 165, -139, 158],
 [2935, 105, 165, 6, -105],
 [2972, 135, 165, -70, -160],
 [3016, 165, 165, 128, -150],
 [3105, 195, 165, -84, 116],
 [3173, 225, 165, -144, 41],
 [3365, 255, 165, -25, -126],
 [3425, 285, 165, -89, 96],
 [3482, 315, 165, 72, -90],
 [3561, 345, 165, -15, -163],
 [3617, 375, 165, 82, -120],
 [3695, 375, 195, 5, 176],
 [3754, 345, 195, 8, -167],
 [3830, 315, 195, -84, 160],
 [3926, 285, 195, 16, -123],
 [3976, 255, 195, 100, -153],
 [4035, 225, 195, -8, 165],
 [4095, 195, 195, 4, 178],
 [4143, 165, 195, -124, 110],
 [4208, 135, 195, 75, -166],
 [4308, 105, 195, 91, -117],
 [4358, 75, 195, -13, 157],
 [4410, 45, 195, 5, 90],
 [4461, 15, 195, 2, 120],
 [4516, 45, 225, 0, -147],
 [4563, 75, 225, -27, 172],
 [4664, 105, 225, 0, -75],
 [4720, 135, 225, -20, 130],
 [4773, 165, 225, 123, -123],
 [4828, 195, 225, -13, 169],
 [4872, 225, 225, -107, 107],
 [4919, 255, 225, 55, -148],
 [4978, 285, 225, -69, 125],
 [5032, 315, 225, -19, 173],
 [5099, 345, 225, -54, 120],
 [5144, 375, 225, 35, -131],
 [5206, 375, 255, 104, -158],
 [5310, 285, 255, -8, 137],
 [5366, 255, 255, -8, 162],
 [5427, 225, 255, -52, 153],
 [5487, 195, 255, 29, -110],
 [5539, 165, 255, -26, 159],
 [5587, 135, 255, -3, -160],
 [5645, 105, 255, 18, -174],
 [5699, 75, 255, -25, 123],
 [5746, 45, 255, -38, 161],
 [5801, 15, 255, -94, -143]
]
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),track=$('track'),svg=track.querySelector('svg'),out=document.querySelector('output')
const points=new Map(),chain=(...ids)=>ids.slice(1).forEach((b,i)=>connect(ids[i],b))
function connect(a,b,at=points.get(a).front,back=points.get(b).back){
 points.get(a).edges.push({to:b,at,back})
 points.get(b).edges.push({to:a,at:back,back:at})
}
for(const [id,x,y,front,back] of stops)points.set(id,{id,x,y,front,back,edges:[]})
chain(366,428,471,517,565,615,673,729,809,855,903,956,991,1030,1070,1109,1166,1209,1259,1304,1361,1424)
connect(1424,428,165,-150)
connect(517,1516,28,-126)
chain(1516,1562,1630,1686,1743,1809,1851,1909,1970,2026,2084,2146,2200,2255,2319)
connect(1686,2475,-4,-101)
chain(2475,2525,2587,2646,2702,2778,2830,2878,2935,2972,3016,3105,3173,3365,3425,3482,3561,3617,3695,3754,3830,3926,3976,4035,4095,4143,4208,4308,4358,4410,4516,4563,4664,4720,4773,4828,4872,4919,4978,5032,5099,5144,5206)
connect(4410,4461,100,120)
connect(4978,5310,0,127)
chain(5310,5366,5427,5487,5539,5587,5645,5699,5746,5801)
const rad=Math.PI/180,delta=a=>((a+180)%360+360)%360-180
const url=id=>'gz/'+id+'.webp?v=3',historyStack=[]
let here,yaw=0,photo,drag,raf=0,version=0,fan
const movie=$('crossing'),skip=$('skip')
function diagram(){
 if(fan){
  track.querySelectorAll('button').forEach((el,i)=>el.classList.toggle('active',stops[i][0]===here.id))
  return
 }
 let lines=''
 for(const [i,x,y] of stops){
  const b=document.createElement('button')
  b.style.left=x/3.9+'%';b.style.top=y/2.7+'%'
  b.setAttribute('aria-label','동선도 왼쪽에서 '+Math.round(x/3.9)+'%, 위에서 '+Math.round(y/2.7)+'%')
  b.classList.toggle('active',here.id===i)
  b.onclick=()=>reveal(i)
  track.append(b)
  for(const {to} of points.get(i).edges){
   const p=points.get(to)
   if(i<to)lines+='M'+x+' '+y+'L'+p.x+' '+p.y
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
 const base=here.edges[0],p=points.get(base.to)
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
 for(let x=0;x<w;x++){
  const dx=x+.5-w/2,sx=(middle+unit*Math.atan(dx/f)+W*2)%W
  const sh=unit*2*Math.atan(h/2/Math.hypot(f,dx))
  const sw=unit*f/(dx*dx+f*f)
  ctx.drawImage(photo,Math.max(0,Math.min(W-sw,sx-sw/2)),(H-sh)/2,sw,sh,x,0,1,h)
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
$('total').textContent='전체 동선 · '+keys.length+'곳'
const grid=document.createElement('div')
grid.className='grid'
for(const [id] of stops){
  const i=keys.indexOf(id),b=document.createElement('button')
  b.style.backgroundPosition=(i%7)*100/6+'% '+Math.floor(i/7)*100/12+'%'
  b.setAttribute('aria-label','풍경 열기 · '+(i+1))
  b.onclick=()=>{gallery.close();reveal(id,id===366?82:undefined);window.scrollTo(0,0)}
  grid.append(b)
}
$('tiles').append(grid)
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
