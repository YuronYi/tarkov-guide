(()=>{
// Pixel coordinates within the Customs crop, first look in panorama degrees, source second.
const stops=[
 [293,321,-42,103,'집하장 · 붉은 컨테이너'],
 [318,316,-4,125,'화물 열차 옆 통로'],
 [353,317,0,149,'창고 모퉁이'],
 [382,305,0,173,'크레인 진입로'],
 [423,311,0,188,'적재장 옆 도로'],
 [476,316,0,210,'트럭과 지게차'],
 [499,338,0,228,'정비고 앞'],
 [529,360,0,245,'담장 사이 샛길'],
 [545,385,-70,259,'화물 열차 철길'],
 [566,420,-6,277,'철길 옆 컨테이너'],
 [618,430,5,300,'공사장 출입구'],
 [678,437,0,317,'골조 아래'],
 [733,429,5,337,'파란 펜스'],
 [767,409,0,356,'탱크 화차 옆'],
 [850,409,-33,373,'벽돌 창고'],
 [906,423,-6,390,'강변 진입로'],
 [959,453,14,405,'차단기 앞'],
 [995,473,-10,422,'다리 입구'],
 [1042,432,-27,440,'강둑 · 배관'],
 [1101,402,-8,463,'강 건너편'],
 [1199,372,-10,487,'철도 둑'],
 [1257,339,-35,505,'붉은 창고 앞'],
 [1305,289,12,521,'경비 초소'],
 [1318,221,0,536,'송전탑 옆 도로'],
 [1360,191,0,553,'차량 차고 골목'],
 [1425,155,-84,575,'트레일러 파크 진입로']
]
const $=id=>document.getElementById('road'+id),dialog=$('Dialog'),canvas=dialog.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),start=$('Start'),layer=$('Pins'),track=$('Track'),list=$('List')
const pad=n=>String(n).padStart(2,'0'),url=i=>'road/'+pad(i)+'.webp'
let active=false,index=-1,yaw=0,photo,drag,raf=0,version=0
// Local panorama bearings at each end of the recorded paths, in degrees clockwise.
// A bend may have different entry and exit headings.
const paths=[
 [0,1,-17,168],[1,2,1,245],[2,3,-13,162],[3,4,-3,177],
 [4,5,1,179],[5,6,-22,170],[6,7,-42,174],[7,8,3,134],
 [8,9,-52,167],[9,10,-11,169],[10,11,-7,178],[11,12,7,167],
 [12,13,-4,152],[13,14,5,180],[14,15,-31,169],[15,16,-19,187],
 [16,17,-24,179],[17,18,14,174],[18,19,9,171],[19,20,24,211],
 [20,21,-47,171],[21,22,-31,170],[22,23,46,185],[23,24,3,181],[24,25,0,178]
]
const rad=Math.PI/180
const delta=a=>((a+180)%360+360)%360-180
const links=stops.map(()=>[])
for(const [a,b,out,back] of paths){
 links[a].push({to:b,at:out})
 links[b].push({to:a,at:back})
}
const origin=links.map((edges,i)=>{
 const e=edges.find(e=>e.to>i)||edges[0]
 const [x,y]=stops[i],[u,v]=stops[e.to]
 stops[i][2]=e.at
 return Math.atan2(v-y,u-x)/rad-e.at
})
const fan=document.createElementNS('http://www.w3.org/2000/svg','path')
fan.setAttribute('class','sight')
function makeArrows(){
 $('Ways').replaceChildren()
 for(const edge of links[index]){
  const b=document.createElement('button')
  b.dataset.num=pad(edge.to+1);b.className="way";b.hidden=true
  b.innerHTML='<svg viewBox="0 0 56 32" aria-hidden="true"><path d="M3 20 28 4 53 20 53 29 28 15 3 29Z"/></svg><span></span>'
  b.querySelector('span').textContent=pad(edge.to+1)+' '+stops[edge.to][4]
  b.onclick=()=>{
   if(!photo)return
   if(b.dataset.side){yaw=edge.at;repaint()}
   else reveal(edge.to,false,yaw+origin[index]-origin[edge.to])
   canvas.focus({preventScroll:true})
  }
  edge.el=b
  $('Ways').append(b)
 }
}
function project(w,f){
 const half=Math.atan(w/(2*f)),angle=yaw+origin[index]
 const x=stops[index][0],y=stops[index][1]-25
 const a=135*Math.cos(half),b=135*Math.sin(half)
 fan.setAttribute('d','M0 0 L'+a+' '+(-b)+' A135 135 0 0 1 '+a+' '+b+' Z')
 fan.setAttribute('transform','translate('+x+' '+y+') rotate('+angle+')')
 const sides={left:0,right:0}
 for(const edge of links[index]){
  const el=edge.el,d=delta(edge.at-yaw),outside=Math.abs(d)>half/rad
  const side=outside?(d<0?'left':'right'):''
  el.hidden=false
  if(el.dataset.side!==side){
   el.dataset.side=side
   el.setAttribute('aria-label',stops[edge.to][4]+(side?' 방향 보기':' 이동'))
  }
  el.style.top=side?(38+24*sides[side]++)+'%':'68%'
  el.style.left=side?(side==='left'?'26px':'calc(100% - 26px)'):'clamp(72px,'+(50+100*f*Math.tan(d*rad)/w)+'%,100% - 72px)'
  el.style.setProperty('--turn',(side?(d<0?-90:90):d*.75)+'deg')
 }
}

function draw(){
 raf=0
 if(!photo||!dialog.open)return
 const w=canvas.width,h=canvas.height,W=photo.naturalWidth,H=photo.naturalHeight
 const f=Math.max(h/(2*Math.tan(24*Math.PI/180)),w/(2*Math.tan(56*Math.PI/180)))
 const middle=W*yaw/360,unit=W/(2*Math.PI)
 for(let x=0;x<w;x+=2){
  const dx=x+1-w/2,sx=(middle+unit*Math.atan(dx/f)+W*2)%W
  const sh=unit*2*Math.atan(h/2/Math.hypot(f,dx))
  const sw=unit*2*f/(dx*dx+f*f)
  ctx.drawImage(photo,Math.max(0,Math.min(W-sw,sx-sw/2)),(H-sh)/2,sw,sh,x,0,2,h)
 }
 project(w,f)
 const angle=Math.round((yaw-stops[index][2]+720)%360)%360
 dialog.querySelector('output').textContent=angle===0?'정면 0°':angle===180?'뒤 180°':angle<180?'오른쪽 '+angle+'°':'왼쪽 '+(360-angle)+'°'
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
function reveal(i,preview=false,heading){
 if(i<0||i>=stops.length)return
 const token=++version
 index=i
 const [x,y,front,time,name]=stops[i]
 yaw=heading??front
 makeArrows()
 dialog.classList.toggle('preview',preview)
 $('Name').textContent=name
 $('Index').textContent='세관   '+pad(i+1)+' / 26    '+pad(Math.floor(time/60))+':'+pad(time%60)

 list.value=String(i)
 for(const group of [layer,track])group.querySelectorAll('button').forEach((el,j)=>el.classList.toggle('active',j===i))
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('Guide').textContent='풍경 불러오는 중…'
 dialog.querySelector('output').textContent=''
 photo=null;ctx.clearRect(0,0,canvas.width,canvas.height)
 const image=new Image()
 image.onload=()=>{
  if(token!==version)return
  photo=image;size()
  $('Guide').textContent='좌우로 돌리기 · 화살표로 이동'
  if(!preview)for(const edge of links[i])new Image().src=url(edge.to)
 }
 image.onerror=()=>{if(token===version)$('Guide').textContent='불러오기 실패 · 정면을 눌러 재시도'}
 image.src=url(i)
}
function locate(i){
 const [x,y]=stops[i]
 show(554+x/4,840+y/4,scale)
}
$('Close').onclick=()=>dialog.close()
dialog.onclose=()=>{version++;photo=null;drag=null;if(active&&index>=0)locate(index)}
$('Open').onclick=()=>reveal(index,false,yaw)
$('Front').onclick=()=>{if(!photo)return reveal(index,false,yaw);yaw=stops[index][2];repaint()}
list.onchange=()=>reveal(+list.value)
for(const group of [layer,track]){
 const main=group===layer
 const xy=([x,y])=>main?[554+x/4,840+y/4]:[x,y-25]
 const w=main?1536:1520,h=main?2000:500
 group.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'"><polyline points="'+stops.map(s=>xy(s).join(',')).join(' ')+'" fill="none" stroke="#89ffdf" stroke-width="3" stroke-dasharray="4 5" vector-effect="non-scaling-stroke"/></svg>')
 stops.forEach((p,i)=>{
  const [x,y]=xy(p),b=document.createElement('button')
  b.setAttribute('aria-label',pad(i+1)+' '+p[4])
  b.title=p[4]
  if(main){b.textContent=i+1;list.add(new Option(pad(i+1)+' · '+p[4],i))}
  b.style.left=x/w*100+'%';b.style.top=y/h*100+'%'
  b.onclick=()=>{if(main&&!active)toggle(true,true);reveal(i,main)}
  group.append(b)
 })
}
track.querySelector('svg').append(fan)
let suggest=true
function toggle(on,keep=false){
 active=on
 start.setAttribute('aria-pressed',String(on))
 start.textContent=on?'로드뷰 끄기':'세관 로드뷰 360°'
 $("Help").hidden=!on;dotSize()
 pins.hidden=on
 document.querySelector('#exitbar').hidden=on
 document.querySelector('#exitkey').hidden=on
 if(on&&!keep){region.value='세관';focusArea();dotSize()}
}
$("First").onclick=()=>reveal(0)
function dotSize(){layer.hidden=!active&&(!suggest||scale<2.2);layer.classList.toggle("suggest",!active);layer.style.setProperty("--rs",Math.max(7,Math.min(25,scale*7))+"px");layer.style.setProperty("--rf",scale<1.8?"0px":Math.min(12,scale*4)+"px")}
new ResizeObserver(dotSize).observe(picture)
dotSize()
start.onclick=()=>{suggest=!active;toggle(!active)}
region.addEventListener('change',()=>{if(region.value!=='세관')toggle(false)})
document.querySelector('#reset').addEventListener('click',()=>toggle(false))
if(location.hash==='#road'){toggle(true);reveal(0)}
})()
