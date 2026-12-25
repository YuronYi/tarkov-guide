(()=>{
// Video frame, diagram position and local bearings. Paths are independent of shooting order.
const stops=[
[366, 128, 231, -3, 180, "퓨전", "2층", "올리브·홀"],
[428, 127, 234, 6, -116, "퓨전", "1층", "올리브·나선계단"],
[471, 124, 239, -167, 155, "퓨전", "1층", "올리브·나선계단"],
[517, 120, 243, 150, -170, "퓨전", "1층", "올리브·갈림길"],
[565, 134, 239, 78, -133, "퓨전", "1층", "올리브·홀"],
[615, 143, 236, -3, 125, "퓨전", "1층", "올리브·홀"],
[673, 134, 227, -51, -95, "퓨전", "1층", "올리브·홀"],
[729, 145, 223, 150, -76, "퓨전", "1층", "올리브·창가"],
[809, 128, 223, 4, -173, "퓨전", "1층", "올리브·홀"],
[855, 121, 224, 85, -75, "퓨전", "1층", "올리브·홀"],
[903, 119, 230, -102, 50, "퓨전", "1층", "올리브·홀"],
[956, 114, 229, -125, 117, "퓨전", "1층", "뒷방"],
[991, 112, 234, 76, -165, "퓨전", "1층", "뒷방"],
[1030, 110, 239, 4, -122, "퓨전", "1층", "뒷방"],
[1070, 116, 244, -97, 164, "퓨전", "1층", "뒤쪽계단"],
[1109, 110, 246, 14, 132, "퓨전", "1→2층", "계단참"],
[1166, 112, 241, -79, -151, "퓨전", "2층", "계단"],
[1209, 113, 236, 24, 133, "퓨전", "2층", "계단"],
[1259, 116, 231, 112, -165, "퓨전", "2층~", "뒤쪽복도"],
[1304, 121, 235, 96, -26, "퓨전", "2층~", "뒤쪽복도"],
[1361, 137, 230, -44, 128, "퓨전", "2층", "올리브·홀"],
[1424, 141, 222, 150, -45, "퓨전", "2층", "올리브·홀"],
[1516, 118, 248, 58, -125, "퓨전", "1층", "연결복도"],
[1562, 123, 251, 0, 170, "오아시스", "1층", "연결복도"],
[1630, 132, 252, -46, 133, "오아시스", "1층", "로비"],
[1686, 139, 257, -51, 153, "오아시스", "1층", "로비"],
[1743, 135, 261, -90, 35, "오아시스", "1층", "로비"],
[1809, 129, 264, 2, 143, "오아시스", "1층", "로비"],
[1851, 126, 268, -70, 50, "오아시스", "1층", "로비"],
[1909, 124, 273, -86, 22, "오아시스", "1층", "계단"],
[1970, 128, 272, 26, 110, "오아시스", "2층", "계단"],
[2026, 134, 269, -127, 92, "오아시스", "2층", "복도"],
[2084, 145, 268, 74, 151, "오아시스", "2층", "창가"],
[2146, 137, 262, -36, 182, "오아시스", "2층", "복도"],
[2200, 135, 256, -39, 155, "오아시스", "2층", "복도"],
[2255, 145, 255, -113, 127, "오아시스", "2층", "복도"],
[2319, 144, 261, 15, 165, "오아시스", "2층", "복도"],
[2475, 146, 259, 25, -105, "오아시스", "1층", "출입문"],
[2525, 153, 259, 73, -92, "오아시스", "야외", "정문"],
[2587, 153, 243, 1, 175, "퓨전", "야외", "보행로"],
[2646, 153, 226, -91, 91, "퓨전", "야외", "보행로"],
[2702, 153, 209, -42, 146, "퓨전", "야외", "모퉁이"],
[2778, 132, 209, -79, 68, "퓨전", "야외", "측면"],
[2830, 115, 209, -118, 71, "퓨전", "야외", "측면"],
[2878, 104, 209, -128, 153, "퓨전", "야외", "바깥계단"],
[2935, 99, 211, 17, -108, "퓨전", "야외", "바깥계단"],
[2972, 90, 210, -68, -156, "타르타워", "야외", "공사장"],
[3016, 64, 225, 129, -151, "타르타워", "야외", "공사장"],
[3105, 60, 238, -85, 136, "타르타워", "야외", "입구"],
[3173, 54, 254, -143, 38, "타르타워", "1층", "사무실"],
[3365, 46, 242, -24, -123, "타르타워", "야외", "정류장"],
[3425, 49, 219, -87, 103, "미라대로", "야외", "도로"],
[3482, 50, 194, 79, -88, "미라대로", "야외", "도로"],
[3561, 57, 184, 5, 173, "미라대로", "야외", "도로"],
[3617, 76, 185, 90, -119, "미라대로", "야외", "버스"],
[3695, 78, 171, -3, 173, "스카이사이드", "야외", "계단"],
[3754, 102, 171, 5, -168, "스카이사이드", "야외", "광장"],
[3830, 134, 171, -82, 170, "ASAP와이너리", "야외", "입구"],
[3926, 137, 158, -45, -142, "ASAP와이너리", "1층", "매장"],
[3976, 129, 155, 98, -162, "ASAP와이너리", "1층", "매장"],
[4035, 131, 148, 123, 170, "ASAP와이너리", "1층", "매장"],
[4095, 142, 148, -72, 164, "ASAP와이너리", "1층", "매장"],
[4143, 145, 155, -121, 111, "ASAP와이너리", "1층", "매장"],
[4208, 130, 143, 68, -167, "ASAP와이너리", "1층", "창고"],
[4308, 124, 139, 86, -117, "스카이사이드", "1층", "로비"],
[4358, 131, 131, -11, 149, "스카이사이드", "1층", "로비"],
[4410, 138, 128, 0, 83, "스카이사이드", "1층", "로비"],
[4461, 147, 126, 0, 115, "스카이사이드", "1층", "회전문"],
[4516, 128, 117, 0, -144, "스카이사이드", "1층", "복도"],
[4563, 114, 117, -34, 174, "스카이사이드", "1층", "계단"],
[4664, 107, 121, 4, -72, "스카이사이드", "지하~", "연결통로"],
[4720, 99, 123, -21, 135, "스카이사이드", "지하~", "연결통로"],
[4773, 90, 123, 126, -130, "스카이사이드", "지하~", "연결통로"],
[4828, 84, 128, 1, 177, "스카이사이드", "1층~", "서쪽복도"],
[4872, 78, 128, -107, 111, "스카이사이드", "1층~", "서쪽복도"],
[4919, 76, 135, 50, -145, "스카이사이드", "1층~", "서쪽복도"],
[4978, 70, 136, -73, 120, "스카이사이드", "1층", "서쪽로비"],
[5032, 71, 130, -60, 165, "스카이사이드", "1층", "매장"],
[5099, 73, 121, -49, 129, "스카이사이드", "1층", "매장"],
[5144, 79, 118, 43, -126, "스카이사이드", "1층", "매장계단"],
[5206, 80, 124, 104, -161, "스카이사이드", "2층~", "매장"],
[5310, 58, 137, 17, 150, "스카이사이드", "야외", "서문"],
[5366, 55, 150, 16, 159, "스카이사이드", "야외", "서쪽도로"],
[5427, 58, 159, -45, 150, "스카이사이드", "야외", "서쪽도로"],
[5487, 47, 151, 18, -118, "미라대로", "야외", "길가"],
[5539, 44, 136, -9, 149, "미라대로", "야외", "길가"],
[5587, 46, 109, 0, -177, "미라대로", "야외", "탈출구방면"],
[5645, 48, 78, 32, -166, "미라대로", "야외", "모퉁이"],
[5699, 66, 66, -26, 134, "EMERCOM", "야외", "진입로"],
[5746, 92, 64, -45, 159, "EMERCOM", "야외", "진입로"],
[5801, 120, 61, -95, -156, "EMERCOM", "야외", "검문소"],
[10499, 145, 71, 88, -61, "EMERCOM", "야외", "버스정류장"],
[10594, 158, 72, 5, -174, "EMERCOM", "야외", "횡단보도"],
[10671, 180, 70, -42, 128, "메인도로", "야외", "버스옆"],
[10761, 194, 53, 10, -115, "테라그룹", "야외", "주차장진입로"],
[10862, 209, 48, 33, -118, "테라그룹", "야외", "교차로"],
[10948, 232, 59, -10, 156, "테라그룹", "1층", "주차장입구"],
[11030, 251, 72, -18, 157, "테라그룹", "1층", "주차장·A구역"],
[11136, 270, 87, 0, 149, "테라그룹", "1층", "주차장·흰색밴"],
[11236, 251, 106, 4, -140, "테라그룹", "야외", "측면출입구"],
[11326, 276, 101, 86, -157, "테라그룹", "1층", "연결복도"],
[11427, 280, 117, -15, 168, "테라그룹", "1층", "계단앞"],
[11520, 288, 132, -42, 136, "테라그룹", "1층", "로비·잔해"],
[11623, 301, 139, -102, 164, "테라그룹", "1층", "막힌복도"],
[11838, 284, 121, -58, 118, "테라그룹", "1층", "전광판"],
[11906, 289, 113, 81, -157, "테라그룹", "2층", "계단"],
[11978, 296, 120, -26, 85, "테라그룹", "2층", "대기실"],
[12054, 301, 127, 8, 155, "테라그룹", "2층", "출입문"],
[12138, 299, 133, 4, -92, "테라그룹", "2층", "사무실복도"],
[12235, 295, 138, 60, -175, "테라그룹", "2층", "4호실앞"],
[12318, 289, 141, 42, -105, "테라그룹", "2층", "연구실앞"],
[12407, 285, 147, -36, 159, "테라그룹", "2층", "연구실"],
[12489, 284, 158, 82, -130, "테라그룹", "2층", "창가"],
[12594, 278, 161, 97, -64, "테라그룹", "2층", "외벽난간"],
[12981, 291, 156, 80, -137, "테라그룹", "2층", "사무실·창가"],
[13078, 298, 151, -164, 82, "테라그룹", "2층", "사무실·책상"],
[13241, 267, 144, 10, 168, "테라그룹", "1층", "정문"],
[13339, 237, 146, -8, 140, "테라그룹", "야외", "분수광장"],
[13449, 218, 121, -86, 61, "테라그룹", "야외", "정원"],
[13556, 201, 92, 23, 156, "메인도로", "야외", "차단기"],
[13712, 175, 111, 12, 165, "메인도로", "야외", "교차로"],
[13834, 155, 143, 2, -104, "스카이사이드", "야외", "회전문앞"],
[13945, 172, 181, 8, -114, "메인도로", "야외", "중앙분리대"],
[14262, 224, 211, 9, 138, "테라그룹", "야외", "남쪽산책로"],
[14375, 247, 220, 23, -104, "메인도로", "야외", "정류장"],
[14492, 251, 237, 47, -127, "메인도로", "야외", "차량행렬"],
[14613, 248, 265, 46, -176, "엠파이어", "야외", "측면통로"],
[14701, 234, 265, 38, -143, "엠파이어", "야외", "정문앞"],
[14821, 214, 236, 9, 148, "메인도로", "야외", "노란택시"],
[14915, 212, 260, -65, 121, "타르뱅크", "야외", "입구앞"],
[14999, 219, 263, -94, 102, "타르뱅크", "야외", "유리문"],
[15080, 213, 272, -13, 151, "타르뱅크", "1층", "로비입구"],
[15182, 233, 283, -32, 168, "엠파이어", "1층", "로비"],
[15294, 242, 288, 36, -116, "엠파이어", "1층", "에스컬레이터"],
[15493, 230, 291, -70, 164, "엠파이어", "1층", "비상계단입구"],
[15591, 225, 293, 13, -158, "엠파이어", "1–5층", "계단참"],
[15710, 224, 299, 13, -101, "엠파이어", "5층", "계단출입문"],
[15787, 232, 299, -32, -153, "엠파이어", "5층", "유리벽복도"],
[15881, 239, 301, 75, -120, "엠파이어", "5층", "사무실옆"],
[15978, 244, 297, -17, 71, "엠파이어", "5층", "복도끝"],
[16074, 237, 293, 135, -164, "엠파이어", "5층", "창가사무실"],
[16351, 220, 278, 94, -5, "타르뱅크", "1층", "계단쪽복도"],
[16433, 208, 279, -79, 104, "타르뱅크", "1층", "창구"],
[16525, 216, 285, -9, 153, "타르뱅크", "1층", "복도모퉁이"],
[16612, 210, 288, 15, -165, "타르뱅크", "1층", "사무실앞"]
]
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),track=$('track'),svg=track.querySelector('svg'),out=document.querySelector('output')
const points=new Map(),chain=(...ids)=>ids.slice(1).forEach((b,i)=>connect(ids[i],b))
function connect(a,b,at=points.get(a).front,back=points.get(b).back){
 points.get(a).edges.push({to:b,at,back})
 points.get(b).edges.push({to:a,at:back,back:at})
}
for(const [id,x,y,front,back,building,level,spot] of stops){
 const floor=level.replace('~',' 추정').replace('1→2층','1–2층')
 const name=[building,floor,spot.replace('·',' · ')].join(' · ')
 points.set(id,{id,x,y,front,back,building,floor,spot,name,edges:[]})
}
chain(366,428,471,517,565,615,673,729,809,855,903,956,991,1030,1070,1109,1166,1209,1259,1304,1361,1424)
connect(1424,366,-144,95)
connect(517,1516,28,-126)
chain(1516,1562,1630,1686,1743,1809,1851,1909,1970,2026,2084,2146,2200,2255,2319)
connect(1686,2475,-4,-101)
chain(2475,2525,2587,2646,2702,2778,2830,2878,2935,2972,3016,3105,3173,3365,3425,3482,3561,3617,3695,3754,3830,3926,3976,4035,4095,4143,4208,4308,4358,4410,4516,4563,4664,4720,4773,4828,4872,4919,4978,5032,5099,5144,5206)
connect(4410,4461,100,120)
connect(4978,5310,0,127)
chain(5310,5366,5427,5487,5539,5587,5645,5699,5746,5801)
// Connections follow traversable openings. Revisited spaces share the same node.
chain(10499,10594,10671,10761,10862,10948,11030,11136,11326,11427,11520,11623)
connect(11136,11236,-98,164)
connect(11427,11838,-92,-94)
chain(11838,11906,11978,12054,12138,12235,12318,12407,12489,12594)
connect(12138,12981,98,-139)
chain(12981,13078)
connect(12318,13078,-14,3)
connect(11520,13241,86,168)
chain(13241,13339,13449,13556,13712,13834,13945,14262,14375,14492,14613,14701,14821,14915,14999,15080)
connect(10671,13556,53,-92)
connect(13339,13945,60,-55)
connect(13945,14821,62,-97)
connect(14492,14821,109,89)
connect(14701,15182,-95,176)
connect(15080,16433,-13,143)
connect(16433,16351,-79,-101)
connect(16351,15182,-7,93)
chain(15182,15294)
connect(15182,15493,37,174)
chain(15493,15591,15710,15787,15881,15978,16074)
connect(15493,16351,6,166)
connect(16351,16525,94,153)
chain(16525,16612)
connect(5801,10499,-92,-61)
connect(4461,13834,0,94)
connect(3830,13945,16,158)
connect(2702,13945,3,104)
const rad=Math.PI/180,delta=a=>((a+180)%360+360)%360-180
const url=id=>'gz/'+id+'.webp?v='+(id>10000?5:3),historyStack=[]
let here,yaw=0,photo,drag,raf=0,version=0,fan
const movie=$('crossing'),skip=$('skip')
const world=$('world'),pins=[]
let zoom=6,cx=0,cy=0
function layout(){
 const w=track.clientWidth,h=track.clientHeight
 cx=Math.max(0,Math.min(349,cx));cy=Math.max(0,Math.min(489,cy))
 Object.assign(world.style,{width:349*zoom+'px',height:489*zoom+'px',left:w/2-cx*zoom+'px',top:h/2-cy*zoom+'px'})
 track.classList.toggle('small',zoom<3.5)
 $('plus').disabled=zoom>=15
 $('minus').disabled=zoom<=.6
}
function center(){cx=here.x;cy=here.y;layout()}
$('center').onclick=()=>{zoom=6;center()}
$('overview').onclick=()=>{zoom=Math.min(track.clientHeight/310,track.clientWidth/340);cx=168;cy=171;layout()}
function scale(z,x=0,y=0){
 const next=Math.max(.6,Math.min(15,z))
 cx+=x*(1/zoom-1/next);cy+=y*(1/zoom-1/next);zoom=next;layout()
}
$('plus').onclick=()=>scale(zoom*1.6)
$('minus').onclick=()=>scale(zoom/1.6)
const touches=new Map()
let moved=false,origin
function gesture(){
 const [a,b=a]=touches.values(),r=track.getBoundingClientRect()
 return [(a.clientX+b.clientX)/2-r.left-r.width/2,(a.clientY+b.clientY)/2-r.top-r.height/2,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)]
}
track.onpointerdown=e=>{
 if(!touches.size)moved=false
 touches.set(e.pointerId,e);e.target.setPointerCapture(e.pointerId);origin=gesture()
 if(touches.size>1)moved=true
}
track.onpointermove=e=>{
 if(!touches.has(e.pointerId))return
 touches.set(e.pointerId,e)
 const [x,y,d]=gesture(),[u,v,s]=origin
 if(!moved&&Math.hypot(x-u,y-v)<5)return
 moved=true;cx+=(u-x)/zoom;cy+=(v-y)/zoom
 scale(s?zoom*d/s:zoom,x,y);origin=[x,y,d]
}
track.onpointerup=track.onpointercancel=e=>{touches.delete(e.pointerId);if(touches.size)origin=gesture()}
track.onwheel=e=>{
 e.preventDefault()
 const r=track.getBoundingClientRect()
 scale(zoom*Math.exp(-e.deltaY*.002),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
}
new ResizeObserver(layout).observe(track)
function place(el,x,y){
 el.style.left=x/349*100+'%';el.style.top=y/489*100+'%'
 world.append(el)
}
function diagram(){
 $('where').textContent=here.name
 if(!fan){
 let lines=''
 for(const p of points.values()){
  const b=document.createElement('button')
  b.className=/^[25]층/.test(p.floor)?'upper':/지하|–/.test(p.floor)?'lower':''
  b.title=p.name;b.setAttribute('aria-label',p.name)
  b.onclick=e=>{
   if(moved&&e.detail)return
   if(zoom<4){zoom=7;cx=p.x;cy=p.y;layout();return}
   reveal(p.id)
  }
  place(b,p.x,p.y);pins.push([p,b])
  for(const {to} of p.edges){
   const q=points.get(to)
   if(p.id<to)lines+='M'+p.x+' '+p.y+'L'+q.x+' '+q.y
  }
 }
 svg.innerHTML='<path d="'+lines+'" fill="none" stroke="#cbf4f0" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-dasharray="4 4"/><path fill="#ffba4980" stroke="#ffd78a" stroke-width="1.5" vector-effect="non-scaling-stroke"/>'
 fan=svg.lastChild
 for(const [x,y,t] of [[112,46,'EMERCOM'],[25,103,'미라 대로'],[105,101,'스카이사이드'],[158,144,'ASAP 와이너리'],[115,192,'메인 도로'],[128,216,'퓨전 · 올리브'],[128,282,'오아시스'],[69,264,'타르타워'],[302,97,'테라그룹'],[248,54,'주차장'],[234,167,'분수 광장'],[188,281,'타르뱅크'],[235,325,'엠파이어'],[134,409,'캐피탈 인사이트'],[247,448,'나카타니']]){
  const el=document.createElement('span');el.textContent=t;place(el,x,y)
 }
 }
 for(const [p,b] of pins)b.classList.toggle('active',p===here)
 if(zoom<4)zoom=6
 center()
}
function arrows(){
 $('roadWays').replaceChildren()
 const ways=here.edges.slice()
 if(here.id===16612&&!$('safe').checked&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  ways.push({to:here.id,at:here.front,office:true})
 here.ways=ways
 for(const edge of ways){
  const b=document.createElement('button')
  b.className='way';b.hidden=true
  if(here.id===3173&&edge.to===3365)b.classList.add('hazard')
  b.innerHTML='<svg viewBox="0 0 56 32" aria-hidden="true"><path d="M3 20 28 4 53 20 53 29 28 15 3 29Z"/></svg>'
  const dest=points.get(edge.to)
  b.title=dest.name
  const label=here.building!==dest.building?dest.building:here.floor!==dest.floor?dest.floor:here.edges.length>2?dest.spot.split('·').pop():''
  if(label){
   const tag=document.createElement('span');tag.textContent=label;b.append(tag)
  }
  b.onclick=()=>{
   if(!photo)return
   if(b.dataset.side){yaw=edge.at;repaint()}
   else if(edge.office)office()
   else if(here.id===3173&&edge.to===3365)cross()
   else {
    // Face the next opening even when the passage bends or changes levels.
    const forward=edge.back+180
    const options=dest.edges.filter(e=>e.to!==here.id)
    options.sort((a,b)=>Math.abs(delta(a.at-forward))-Math.abs(delta(b.at-forward)))
    reveal(edge.to,options[0]?.at??forward)
   }
   canvas.focus({preventScroll:true})
  }
  edge.el=b;$('roadWays').append(b)
 }
}
function project(w,f){
 const half=Math.atan(w/(2*f))
 const base=here.edges.find(e=>points.get(e.to).floor===here.floor&&e.to>here.id)??here.edges.find(e=>points.get(e.to).floor===here.floor)??here.edges[0],p=points.get(base.to)
 const angle=Math.atan2(p.y-here.y,p.x-here.x)/rad+yaw-base.at
 const a=17*Math.cos(half),b=17*Math.sin(half)
 fan.setAttribute('d','M0 0 L'+a+' '+(-b)+' A17 17 0 0 1 '+a+' '+b+' Z')
 fan.setAttribute('transform','translate('+here.x+' '+here.y+') rotate('+angle+')')
 const sides={left:0,right:0},busy=[]
 for(const edge of here.ways){
  const el=edge.el,d=delta(edge.at-yaw)
  const side=Math.abs(d)>half/rad?(d<0?'left':'right'):''
  el.hidden=false;el.dataset.side=side
  el.setAttribute('aria-label',(side?(d<0?'왼쪽 보기 · ':'오른쪽 보기 · '):'이동 · ')+el.title)
  let x=Math.max(53,Math.min(canvas.clientWidth-53,canvas.clientWidth*(.5+f*Math.tan(d*rad)/w)))
  let level=busy.filter(v=>Math.abs(v-x)<88).length
  if(!side)busy.push(x)
  el.style.top=(side?24+16*sides[side]++:71-21*level)+'%'
  el.style.left=side?(d<0?'26px':'calc(100% - 26px)'):x+'px'
  el.style.setProperty('--turn',(side?(d<0?-90:90):d*.75)+'deg')
 }
}
function draw(){
 raf=0
 if(!photo)return
 const w=canvas.width,h=canvas.height,W=photo.naturalWidth,H=photo.naturalHeight
 const f=Math.max(h/(2*Math.tan((H-3)*Math.PI/W)),h/(2*Math.tan(21*Math.PI/180)),w/(2*Math.tan(56*Math.PI/180)))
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
 movie.pause();movie.hidden=skip.hidden=true;movie.muted=true;movie.removeAttribute('src');movie.load()
}
$('safe').onchange=()=>{
 if($('safe').checked&&!movie.hidden)stopMovie()
 arrows();repaint()
}
$('sound').onchange=()=>{if(!movie.hidden)movie.muted=!$('sound').checked}
function office(){
 if(!movie.hidden||$('safe').checked)return
 const ticket=version,previous=yaw
 const finish=()=>{
  if(ticket!==version||movie.hidden)return
  stopMovie();yaw=previous;repaint()
 }
 movie.muted=!$('sound').checked
 movie.src='gz/office.mp4?v=5'
 skip.onclick=movie.onended=finish
 movie.onerror=()=>{finish();if(ticket===version)out.textContent='영상을 불러오지 못했어요'}
 movie.hidden=skip.hidden=false
 movie.play().catch(finish)
}
function cross(){
 movie.muted=true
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
  if(id>10000){
   const j=i-91
   b.style.backgroundImage='url(gz/preview5.webp?v=5)'
   b.style.backgroundSize='600% 900%'
   b.style.backgroundPosition=(j%6)*20+'% '+Math.floor(j/6)*12.5+'%'
  }
  b.setAttribute('aria-label',points.get(id).name)
  b.title=points.get(id).name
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
const landings={'#terragroup':13241,'#parking':10948,'#empire':15182,'#road':10499}
function landing(){
 const id=landings[location.hash]||366
 reveal(id,id===366?82:undefined)
}
window.addEventListener('hashchange',landing)
landing()
})()
