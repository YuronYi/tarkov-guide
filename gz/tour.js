(()=>{
// Video frame, diagram position and local bearings. Paths are independent of shooting order.
const stops=[
[366,128,231,-2,"퓨전","2층","올리브·홀"],
[428,127,234,-4,"퓨전","1층","올리브·나선계단"],
[471,124,239,-6,"퓨전","1층","올리브·나선계단"],
[517,120,243,29,"퓨전","1층","올리브·갈림길"],
[565,134,239,90,"퓨전","1층","올리브·홀"],
[615,143,236,-17,"퓨전","1층","올리브·홀"],
[673,134,227,-40,"퓨전","1층","올리브·홀"],
[729,145,223,155,"퓨전","1층","올리브·창가"],
[809,128,223,-4,"퓨전","1층","올리브·홀"],
[855,121,224,143,"퓨전","1층","올리브·홀"],
[903,119,230,-99,"퓨전","1층","올리브·홀"],
[956,114,229,-90,"퓨전","1층","뒷방"],
[991,112,234,82,"퓨전","1층","뒷방"],
[1030,110,239,-6,"퓨전","1층","뒷방"],
[1070,116,244,-78,"퓨전","1층","뒤쪽계단"],
[1109,110,246,14,"퓨전","1–2층","계단참"],
[1166,112,241,-35,"퓨전","2층","계단"],
[1209,113,236,24,"퓨전","2층","계단"],
[1259,116,231,110,"퓨전","2층~","뒤쪽복도"],
[1304,121,235,100,"퓨전","2층~","뒤쪽복도"],
[1361,137,230,8,"퓨전","2층","올리브·홀"],
[1424,141,222,-149,"퓨전","2층","올리브·홀"],
[1516,118,248,75,"퓨전","1층","연결복도"],
[1562,123,251,1,"오아시스","1층","연결복도"],
[1630,132,252,73,"오아시스","1층","로비"],
[1686,139,257,-48,"오아시스","1층","로비"],
[1743,135,261,-33,"오아시스","1층","로비"],
[1809,129,264,6,"오아시스","1층","로비"],
[1851,126,268,-72,"오아시스","1층","로비"],
[1909,124,273,-80,"오아시스","1층","계단"],
[1970,128,272,59,"오아시스","2층","계단"],
[2026,134,269,-87,"오아시스","2층","복도"],
[2084,145,268,97,"오아시스","2층","창가"],
[2146,137,262,-34,"오아시스","2층","복도"],
[2200,135,256,-37,"오아시스","2층","복도"],
[2255,145,255,-130,"오아시스","2층","복도"],
[2319,144,261,-114,"오아시스","2층","복도"],
[2475,146,259,45,"오아시스","1층","출입문"],
[2525,153,259,69,"오아시스","야외","정문"],
[2587,153,243,-2,"퓨전","야외","보행로"],
[2646,153,226,-94,"퓨전","야외","보행로"],
[2702,153,209,-27,"퓨전","야외","모퉁이"],
[2778,132,209,-165,"퓨전","야외","측면"],
[2830,115,209,-145,"퓨전","야외","측면"],
[2878,104,209,-76,"퓨전","야외","바깥계단"],
[2935,99,211,-108,"퓨전","야외","바깥계단"],
[2972,90,210,-96,"타르타워","야외","공사장"],
[3016,64,225,11,"타르타워","야외","공사장"],
[3105,60,238,-110,"타르타워","야외","입구"],
[3173,54,257,172,"타르타워","1층","사무실"],
[3365,46,242,29,"타르타워","야외","정류장"],
[3425,49,219,-84,"미라대로","야외","도로"],
[3482,50,194,-78,"미라대로","야외","도로"],
[3561,57,184,94,"미라대로","야외","도로"],
[3617,76,185,90,"미라대로","야외","버스"],
[3695,78,171,-7,"스카이사이드","야외","계단"],
[3754,102,171,16,"스카이사이드","야외","광장"],
[3830,134,169,-158,"ASAP와이너리","야외","입구"],
[3926,139,157,-31,"ASAP와이너리","1층","매장"],
[3976,129,155,134,"ASAP와이너리","1층","매장"],
[4035,125,149,73,"ASAP와이너리","1층","매장"],
[4095,142,148,5,"ASAP와이너리","1층","매장"],
[4143,144,154,-121,"ASAP와이너리","1층","매장"],
[4208,124,141,92,"ASAP와이너리","1층","창고"],
[4308,119,134,92,"스카이사이드","1층","로비"],
[4358,128,128,-21,"스카이사이드","1층","로비"],
[4410,138,128,4,"스카이사이드","1층","로비"],
[4461,146,125,0,"스카이사이드","1층","회전문"],
[4516,127,115,0,"스카이사이드","1층","복도"],
[4563,111,115,-58,"스카이사이드","1층","계단"],
[4664,107,121,4,"스카이사이드","지하~","연결통로"],
[4720,99,123,-37,"스카이사이드","지하~","연결통로"],
[4773,90,123,136,"스카이사이드","지하~","연결통로"],
[4828,77,125,2,"스카이사이드","1층~","서쪽복도"],
[4872,73,130,-109,"스카이사이드","1층~","서쪽복도"],
[4919,72,138,47,"스카이사이드","1층~","서쪽복도"],
[4978,72,128,106,"스카이사이드","1층","서쪽로비"],
[5032,70,119,-88,"스카이사이드","1층","매장"],
[5099,65,116,-17,"스카이사이드","1층","매장"],
[5144,74,115,34,"스카이사이드","1층","매장계단"],
[5206,76,120,104,"스카이사이드","2층~","매장"],
[5310,58,137,-6,"스카이사이드","야외","서문"],
[5366,55,150,10,"스카이사이드","야외","서쪽도로"],
[5427,58,159,0,"스카이사이드","야외","서쪽도로"],
[5487,47,151,48,"미라대로","야외","길가"],
[5539,44,136,72,"미라대로","야외","길가"],
[5587,46,109,-4,"미라대로","야외","탈출구방면"],
[5645,48,78,72,"미라대로","야외","모퉁이"],
[5699,66,66,-26,"EMERCOM","야외","진입로"],
[5746,92,64,-38,"EMERCOM","야외","진입로"],
[5801,120,61,1,"EMERCOM","야외","검문소"],
[10499,145,71,82,"EMERCOM","야외","버스정류장"],
[10594,158,72,82,"EMERCOM","야외","횡단보도"],
[10671,180,70,143,"메인도로","야외","버스옆"],
[10761,194,53,-31,"테라그룹","야외","주차장진입로"],
[10862,209,48,40,"테라그룹","야외","교차로"],
[10948,218,66,5,"테라그룹","1층","주차장입구"],
[11030,240,79,-34,"테라그룹","1층","주차장·A구역"],
[11136,261,90,14,"테라그룹","1층","주차장·흰색밴"],
[11236,251,106,133,"테라그룹","야외","측면출입구"],
[11326,273,100,87,"테라그룹","1층","연결복도"],
[11427,277,117,-35,"테라그룹","1층","계단 앞"],
[11520,288,132,132,"테라그룹","1층","로비·잔해"],
[11623,301,149,-92,"테라그룹","1층","막힌 복도"],
[11838,284,121,-58,"테라그룹","1층","계단 직전 · 전광판"],
[11906,289,113,81,"테라그룹","2층","계단"],
[11978,296,120,82,"테라그룹","2층","대기실"],
[12054,301,127,23,"테라그룹","2층","출입문"],
[12138,299,133,2,"테라그룹","2층","사무실복도"],
[12235,295,138,57,"테라그룹","2층","4호실앞"],
[12318,289,141,-130,"테라그룹","2층","사무실·연구실 앞"],
[12407,285,147,-79,"테라그룹","2층","연구실"],
[12489,277,150,33,"테라그룹","2층","연구실·창가"],
[12594,271,147,88,"테라그룹","2층","연구실과 사무실 사이 외벽 난간"],
[12981,277,144,80,"테라그룹","2층","사무실·창가"],
[13078,284,141,62,"테라그룹","2층","사무실·책상"],
[13241,260,156,9,"테라그룹","1층","정문"],
[13339,231,155,-75,"테라그룹","야외","분수광장"],
[13449,218,121,16,"테라그룹","야외","정원"],
[13556,201,92,-105,"메인도로","야외","차단기"],
[13712,175,111,-84,"메인도로","야외","교차로"],
[13834,155,143,-17,"스카이사이드","야외","회전문앞"],
[13945,172,181,6,"메인도로","야외","중앙분리대"],
[14262,224,211,7,"테라그룹","야외","남쪽산책로"],
[14375,245,231,65,"메인도로","야외","정류장"],
[14492,251,242,-22,"메인도로","야외","차량행렬"],
[14613,248,257,49,"엠파이어","야외","측면통로"],
[14701,230,254,33,"엠파이어","야외","정문앞"],
[14821,214,243,33,"메인도로","야외","노란택시"],
[14915,203,255,-96,"타르뱅크","야외","입구앞"],
[14999,203,261,-102,"타르뱅크","야외","유리문"],
[15080,203,270,37,"타르뱅크","1층","로비입구"],
[15182,219,274,91,"엠파이어","1층","로비"],
[15294,232,280,36,"엠파이어","1층","에스컬레이터"],
[15493,210,280,-70,"엠파이어","1층","비상계단입구"],
[15591,207,286,17,"엠파이어","1–5층","계단참"],
[15710,211,290,12,"엠파이어","5층","계단출입문"],
[15787,219,286,-32,"엠파이어","5층","유리벽복도"],
[15881,226,286,-115,"엠파이어","5층","사무실옆"],
[15978,237,282,-20,"엠파이어","5층","복도끝"],
[16074,229,277,135,"엠파이어","5층","창가사무실"],
[16351,199,276,97,"타르뱅크","1층","계단쪽복도"],
[16433,190,278,-69,"타르뱅크","1층","창구"],
[16525,194,285,5,"타르뱅크","1층","복도모퉁이"],
[16612,190,291,15,"타르뱅크","1층","사무실앞"],
[20324,170,329,10,"메인도로","야외","통제선·장갑차"],
[20399,170,307,-21,"메인도로","야외","테라그룹·화물차"],
[20475,168,286,0,"메인도로","야외","내리막·중앙분리대"],
[20558,167,269,62,"지하차도","야외","차단봉"],
[20630,178,263,-159,"지하차도","야외","주차장·진입로"],
[20709,186,254,0,"지하차도","야외","조명·방호벽"],
[20819,186,233,32,"지하주차장","지하","요금소·흰색밴"],
[20909,186,219,14,"지하주차장","지하","검은색·SUV"],
[21015,183,207,158,"지하주차장","지하","버스·뒷길"],
[21106,180,198,12,"지하주차장","지하","화물차·통로"],
[21200,180,182,20,"지하주차장","지하","3구역·횡단보도"],
[21304,194,179,154,"지하주차장","지하","적재장·셔터"],
[21425,201,179,-47,"지하주차장","지하","벤치·카트"],
[21497,207,179,-6,"지하주차장","지하","설비·복도"],
[21577,209,171,-39,"지하주차장","지하","배관·철망"],
[21661,198,165,110,"지하주차장","지하","서비스·출입문"],
[21792,186,161,-19,"지하주차장","지하","철망·입구"],
[21898,191,153,116,"지하주차장","지하","A구역·표지판"],
[22048,178,153,-26,"지하주차장","지하","유조차·옆길"],
[22139,176,140,20,"지하주차장","지하","차량·갈림길"],
[22274,161,139,-143,"지하주차장","지하","드럼통·창고"],
[22377,168,131,158,"지하주차장","지하","지게차·적재함"],
[22485,170,119,0,"지하주차장","지하","트레일러·사이"],
[22601,175,108,6,"지하주차장","지하","중장비·차량"],
[22718,188,107,14,"지하주차장","지하","녹색기둥·경사로"],
[22839,200,110,11,"지하주차장","지하","트럭·하역장"],
[22964,193,117,-4,"지하주차장","지하","열린·양개문"],
[23044,204,120,14,"지하주차장","지하","낙서·통로"],
[23127,213,122,-32,"연결계단","지하","목재벽·출입문"],
[23207,221,123,2,"연결계단","계단참","상자·계단"],
[23289,230,121,-3,"연결계단","1층~","로비·갈림길"],
[23447,185,123,-160,"지하주차장","지하","소화전·환풍기"],
[23903,217,168,-2,"비상계단","지하","배관실·계단문"],
[23993,224,169,36,"비상계단","계단참","중간·계단"],
[24115,231,170,-4,"비상계단","3층","계단·끝"],
[24287,164,184,2,"지하주차장","지하","컨테이너·옆문"],
[24359,144,214,-33,"지하주차장","지하2층","낙서·방화문"],
[24439,127,232,-73,"연결계단","지하2층","초록색·계단실"],
[24559,122,244,-21,"연결계단","1층","로비·계단"],
[24723,168,165,-77,"지하주차장","지하","세차장·표지판"],
[24864,160,115,-49,"지하차도","지하","출구·정산소"],
[25055,166,85,127,"메인도로","야외","덤프트럭·교차로"],
[25709,86,55,-4,"EMERCOM","야외","의료텐트"],
[30526,157,356,-105,"메인도로","야외","빨간·승용차"],
[30660,167,345,0,"메인도로","야외","중앙·화단"],
[30759,181,321,0,"메인도로","야외","녹색·트럭"],
[30856,163,327,-19,"메인도로","야외","구급차"],
[30954,164,363,-35,"메인도로","야외","경찰차"],
[31041,188,363,-20,"메인도로","야외","차단기"],
[31155,220,425,44,"나카타니","야외","횡단보도"],
[31269,245,453,-67,"나카타니","1층","안내·데스크"],
[31349,240,457,14,"나카타니","1층","승강기·복도"],
[31416,238,461,19,"나카타니","지하 계단","지하·탈출구·방면"],
[31520,199,397,56,"메인도로","야외","버스·정류장"],
[31757,200,352,-43,"가가린","야외","정문·계단"],
[31870,194,344,1,"가가린","야외","화단·모퉁이"],
[31958,195,332,-22,"가가린","야외","안내판"],
[32072,189,320,-70,"메인도로","야외","건물·사잇길"],
[32203,140,320,-26,"퓨전","1층","에스컬레이터"],
[32293,137,316,20,"퓨전","2층","마네킹"],
[32383,138,302,27,"퓨전","2층","난간·끝"],
[32751,153,302,6,"퓨전","야외","매장·앞"],
[32839,139,305,109,"퓨전","1층","유리·출입문"],
[32893,136,298,0,"퓨전","1층","보안업체·안내대"],
[33005,128,268,0,"퓨전","1층","초록·벽·복도"],
[33316,158,343,-39,"자동차전시장","야외","횡단보도"],
[33412,153,348,109,"자동차전시장","1층","전시차"],
[33506,148,344,100,"자동차전시장","2층~","소파"],
[33727,154,384,-13,"캐피털인사이트","야외","앞마당"],
[33822,143,389,18,"캐피털인사이트","야외","회전문"],
[34012,136,397,-109,"캐피털인사이트","1층","로비"],
[34173,125,396,-23,"캐피털인사이트","1층","계단·아래"],
[34243,116,398,-142,"캐피털인사이트","1층","옷걸이"],
[34310,121,404,0,"캐피털인사이트","1층","탕비실"],
[34455,131,418,-141,"캐피털인사이트","1층","승강기·앞"],
[34520,137,411,-13,"캐피털인사이트","1층","승강기·홀"],
[34619,144,405,4,"캐피털인사이트","1층","에스컬레이터"],
[34677,146,412,98,"캐피털인사이트","2층","계단·갈림길"],
[34849,136,419,13,"캐피털인사이트","2층","205호·앞"],
[34932,136,428,53,"캐피털인사이트","2층","205호"],
[35160,140,409,81,"캐피털인사이트","계단참","위층·출입문"],
[35231,134,403,-50,"캐피털인사이트","3층~","유리벽·앞"],
[35312,127,407,15,"캐피털인사이트","3층~","빨간·칸막이"],
[35415,130,396,84,"캐피털인사이트","3층~","카페·카운터"],
[35517,119,394,20,"캐피털인사이트","3층~","창가·사무실"]
]
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),track=$('track'),svg=track.querySelector('svg'),out=document.querySelector('output')
const points=new Map()
for(const [id,x,y,front,building,level,spot] of stops){
 const floor=level.replace('~',' 추정')
 const name=[building,floor,spot.replace('·',' · ')].join(' · ')
 points.set(id,{id,x,y,front,building,floor,spot,name,edges:[]})
}
// Local yaw is measured at the opening in each panorama, independently in both directions.
// Do not derive these angles from map coordinates, arrival yaw or recording order.
const links=[
[366, 428, -2, -116],
[366, 1424, 107, -149],
[428, 471, -4, 163],
[471, 517, -170, -179],
[471, 565, -6, 177],
[517, 1516, 29, 147],
[565, 615, 90, 100],
[615, 673, -17, 171],
[673, 729, -40, -145],
[729, 809, 155, 145],
[809, 855, -4, -170],
[855, 903, 143, 90],
[903, 956, -99, 172],
[956, 991, -90, -179],
[991, 1030, 82, -131],
[1030, 1070, -6, 142],
[1070, 1109, -78, 143],
[1109, 1166, 14, -104],
[1166, 1209, -35, 131],
[1209, 1259, 24, 177],
[1259, 1304, 110, -22],
[1304, 1361, 100, 142],
[1361, 1424, 8, -78],
[1516, 1562, 75, 171],
[1562, 1630, 1, 174],
[1630, 1686, 73, -159],
[1686, 1743, -48, 11],
[1743, 1809, -33, 155],
[1809, 1851, 6, 58],
[1851, 1909, -72, 29],
[1909, 1970, -80, 137],
[1970, 2026, 59, 163],
[2026, 2084, -87, 174],
[2084, 2146, 97, -166],
[2146, 2200, -34, 172],
[2200, 2255, -37, 173],
[2255, 2319, -130, -117],
[1686, 2475, -9, -81],
[2475, 2525, 45, 169],
[2525, 2587, 69, -176],
[2587, 2646, -2, 167],
[2646, 2702, -94, -177],
[2702, 2778, -27, 154],
[2778, 2830, -165, 156],
[2830, 2878, -145, 149],
[2878, 2935, -76, 11],
[2935, 2972, -108, -166],
[2972, 3016, -96, -177],
[3016, 3105, 11, 154],
[3105, 3173, -110, -124],
[3173, 3365, 172, -143],
[3365, 3425, 29, 139],
[3425, 3482, -84, 92],
[3482, 3561, -78, 166],
[3561, 3617, -80, -123],
[3561, 3695, 95, 173],
[3695, 3754, -7, -171],
[3754, 3830, 16, 167],
[3830, 3926, -158, -151],
[3926, 3976, -31, -133],
[3976, 4035, 134, 145],
[4035, 4095, 61, 166],
[4095, 4143, 5, -148],
[4035, 4208, -118, -175],
[4208, 4308, 92, -93],
[4308, 4358, 92, 124],
[4358, 4410, -21, -171],
[4410, 4461, 93, 158],
[4410, 4516, 4, -139],
[4516, 4563, 0, 176],
[4563, 4664, -58, -71],
[4664, 4720, 4, -143],
[4720, 4773, -37, -133],
[4773, 4828, 136, 178],
[4828, 4872, 2, 110],
[4872, 4919, -109, -167],
[4919, 4978, 47, 168],
[4978, 5032, 106, -58],
[5032, 5099, -88, -161],
[5099, 5144, -17, -105],
[5144, 5206, 34, -151],
[4978, 5310, -18, -78],
[5310, 5366, -6, -155],
[5366, 5427, 10, 151],
[5427, 5487, 0, -66],
[5487, 5539, 48, -175],
[5539, 5587, 72, -174],
[5587, 5645, -4, -167],
[5645, 5699, 72, 105],
[5699, 5746, -26, 139],
[5746, 5801, -38, -151],
[5801, 10499, 1, 152],
[10499, 10594, 82, -123],
[10594, 10671, 82, -90],
[10671, 10761, 143, 164],
[10761, 10862, -31, -77],
[10862, 10948, 40, 153],
[10948, 11030, 5, -173],
[11030, 11136, -34, 161],
[11136, 11326, -9, -175],
[11136, 11236, 14, -141],
[11326, 11427, 87, 175],
[11427, 11520, -60, -126],
[11427, 11623, -44, 178],
[11520, 11623, 40, 178],
[11427, 11838, -9, -115],
[11520, 11838, 132, -85],
[11838, 11906, -58, -166],
[11906, 11978, 81, 172],
[11978, 12318, 82, 43],
[11978, 12054, -17, 151],
[12054, 12138, 23, -91],
[12138, 12235, 2, 163],
[12235, 12318, 57, 177],
[12318, 12407, -138, 180],
[12407, 12489, -79, -172],
[12489, 12594, 33, 118],
[12318, 13078, -118, 61],
[13078, 12981, 104, 130],
[11520, 13241, -165, -162],
[13241, 13339, 9, 165],
[13339, 13449, -75, 134],
// Garden paths meet the parking side door and the main road independently of recording order.
[13449, 11236, 16, 133],
[13449, 13712, -143, 124],
[13449, 13556, -15, -161],
[13556, 13712, -105, 163],
[13712, 13834, -84, 168],
[13834, 13945, -17, -172],
[13945, 14262, 6, -153],
[14262, 14375, 7, -146],
[14375, 14492, 65, -110],
[14492, 14613, -22, 173],
[14613, 14701, 49, -164],
[14701, 14821, 33, -135],
[14821, 14915, 33, 143],
[14915, 14999, -96, 117],
[14999, 15080, -107, -150],
[15080, 15182, -31, 91],
[14701, 15182, -98, -147],
[15182, 15294, -28, -53],
[15080, 15493, 37, -176],
[15493, 15591, -72, -13],
[15591, 15710, 17, -126],
[15710, 15787, 12, -148],
[15787, 15881, -32, 73],
[15881, 15978, -13, -20],
[15881, 16074, -108, 176],
[15493, 16351, 7, -95],
[16351, 16433, -162, -69],
[16351, 16525, 97, 169],
[16525, 16612, 5, 146],
[4461, 13834, 0, 89],
[3830, 13945, 19, 147],
[13339, 13945, 78, -53],
[13945, 14821, 67, -96],
[14492, 14821, 94, 72],
[2702, 13945, 60, 106],
[20324,20399,10,-155],
[20399,20475,-21,171],
[20475,20558,0,166],
[20558,20630,62,-6],
[20630,20709,-159,165],
[20709,20819,0,146],
[20819,20909,32,-122],
[20909,21015,14,-168],
[21015,21106,158,-158],
[21106,21200,12,-167],
[21200,21304,20,-61],
[21304,21425,154,171],
[21425,21497,-47,174],
[21497,21577,-6,158],
[21577,21661,0,-4],
[21577,23903,-39,-114],
[23903,23993,-2,0],
[23993,24115,36,108],
[21661,21792,110,-104],
[21792,21898,-19,166],
[21792,22048,120,176],
[22048,22139,-26,-159],
[22139,22274,-84,0],
[22139,22377,20,28],
[22377,22485,158,166],
[22485,22601,0,175],
[22601,22718,6,-121],
[22718,22839,14,-156],
[22839,22964,162,87],
[22964,23044,-4,-173],
[23044,23127,14,170],
[23127,23207,-32,-138],
[23207,23289,2,157],
[22964,23447,-103,151],
[23447,22377,-160,-64],
[21106,24287,118,-149],
[24287,24359,2,170],
[24359,24439,-33,30],
[24439,24559,-73,119],
[24287,24723,133,95],
[24723,22485,19,-76],
[22485,24864,145,132],
[24864,25055,-50,73],
[25055,10594,127,-33],
[25709,5801,-4,-92],
[25709,5746,-175,-83],
[30526,30660,-105,109],
[30660,30759,0,-169],
[30759,30856,1,7],
[30856,30954,-173,172],
[30526,30954,-10,127],
[30954,31041,-38,-169],
[31041,31155,2,-108],
[31155,31269,55,119],
[31269,31349,-71,-178],
[31349,31416,14,170],
[31155,31520,106,-139],
[31520,31757,21,-152],
[31757,31870,73,155],
[31870,31958,2,170],
[31958,32072,-109,-132],
[32072,32203,-75,-101],
[32203,32293,-26,124],
[32293,32383,22,-151],
[32203,32751,87,-158],
[30759,32751,95,-64],
[32751,32839,167,-112],
[32839,32893,48,177],
[32893,33005,0,101],
[33005,1070,0,16],
[32751,2525,10,-106],
[32072,14701,44,133],
[30856,20324,44,171],
[30759,33316,-138,-148],
[33316,33412,-17,109],
[33412,33506,-170,-6],
[33316,33727,53,145],
[33727,33822,-8,164],
[33822,34012,18,4],
[34012,34173,-128,-104],
[34173,34243,-23,-173],
[34243,34310,-142,175],
[34243,34455,6,-140],
[34455,34520,4,166],
[34520,34619,-13,167],
[34619,34677,4,-177],
[34677,34849,91,-105],
[34849,34932,15,-173],
[34677,35160,-136,-95],
[35160,35231,81,-166],
[35231,35312,-58,175],
[35231,35415,3,-171],
[35415,35517,-79,171]
]
for(const [a,b,at,back] of links){
 points.get(a).edges.push({to:b,at,back})
 points.get(b).edges.push({to:a,at:back,back:at})
}
// Vertical aim in the source panorama for stair treads, narrow doors and turns.
const aimY={
 '31349/31416':.59,'31269/31349':.61,'32203/32293':.59,'32383/32293':.65,
 '33316/33412':.6,'33412/33506':.6,'33822/34012':.6,'34173/34243':.61,
 '34243/34310':.58,'34243/34455':.59,'34619/34677':.59,'34677/35160':.58,
 '34849/34932':.61,'35160/35231':.59,'35231/35312':.6,'35415/35517':.62,
 '366/428':.77,'428/366':.61,'471/428':.74,'517/1516':.63,
 '1070/1109':.64,'1109/1166':.57,'1166/1109':.75,'1209/1259':.60,
 '1686/2475':.63,'1909/1970':.61,'1970/1909':.75,'2702/13945':.78,
 '2878/2935':.78,'2878/2830':.62,'2935/2878':.60,'2972/2935':.62,
 '3561/3695':.60,'3695/3561':.77,'4035/4208':.65,'4208/4308':.61,
 '4563/4664':.76,'4664/4563':.63,'5144/5206':.64,'5539/5587':.61,
 '10948/11030':.72,'11136/11236':.769,'11136/11326':.64,'11427/11520':.82,'11427/11838':.72,'11427/11623':.79,
 '11520/11838':.687,'11838/11520':.745,'11978/12318':.65,'12318/12407':.72,'12318/13078':.81,'11520/11623':.632,'11838/11906':.61,'11906/11838':.77,
 '12318/12407':.75,'12489/12594':.59,'12594/12489':.64,
 '13241/13339':.65,'14999/15080':.67,'15080/15493':.748,'15493/15080':.67,'15080/14999':.73,'15493/15591':.69,
 '15591/15493':.81,'15591/15710':.59,'15710/15591':.78,
 '16351/16525':.62,'16525/16612':.75,'16612/16612':.65
}
const rad=Math.PI/180,delta=a=>((a+180)%360+360)%360-180
const url=id=>'gz/'+id+'.webp?v='+(id>30000?20:id>20000?18:id===15080?15:id>10000?5:3),historyStack=[]
let here,yaw=0,photo,drag,raf=0,version=0,fan
const movie=$('crossing'),skip=$('skip')
const world=$('world'),pins=[]
let zoom=6,cx=0,cy=0
// The anchor stays on the footprint. Only the caption moves to avoid a pin.
const landmarks=[
 [248,80,'테라그룹 주차장',-1,1],[286,143,'테라그룹',1,0],
 [110,126,'스카이사이드',-1,0],[131,229,'퓨전',-1,0],
 [221,277,'엠파이어',1,0],[131,407,'캐피털 인사이트',-1,0],
 [247,455,'나카타니',1,0],[99,56,'EMERCOM',-1,0],
 [200,281,'타르뱅크',-1,1],[137,263,'오아시스',-1,0],
 [198,348,'가가린',1,0],[151,346,'자동차 전시장',-1,0],
 [130,152,'ASAP 와이너리',0,1],[53,258,'타르타워',-1,0],
 [231,153,'분수 광장',0,1],[134,298,'퓨전 · 보안업체',-1,0],
 [217,124,'테라그룹 정원',-1,0],[169,193,'메인 도로',0,1],[46,182,'미라 대로',-1,0]
]
const captions=[]
function arrangeLabels(w,h){
 const rects=[],small=zoom<1.45
 for(const [i,{el,x,y,dx,dy,line}] of captions.entries()){
  const ax=(x-cx)*zoom+w/2,ay=(y-cy)*zoom+h/2
  el.hidden=line.hidden=true
  if(ax<1||ax>w-1||ay<1||ay>h-1||small&&i>=8)continue
  const rw=el._width/2+4,rh=14
  const prefs=[[dx,dy],[0,0],[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,1],[1,-1],[-1,1]]
  search:for(const gap of [4,20,38,60]){
   for(const [u,v] of prefs){
    const tx=u*(rw+gap),ty=v*(rh+gap),l=ax+tx,t=ay+ty
    if(l<rw||l>w-rw||t<rh||t>h-rh)continue
    if(rects.some(([a,b,r])=>Math.abs(l-a)<rw+r&&Math.abs(t-b)<2*rh))continue
    if(pins.some(([p])=>Math.abs((p.x-x)*zoom-tx)<rw+(p===here?10:4)&&Math.abs((p.y-y)*zoom-ty)<rh+(p===here?10:4)))continue
    rects.push([l,t,rw])
    el.style.transform='translate(-50%,-50%) translate('+tx+'px,'+ty+'px)'
    el.hidden=false
    if(tx||ty){
     line.hidden=false;line.style.width=Math.hypot(tx,ty)+'px'
     line.style.transform='rotate('+Math.atan2(ty,tx)+'rad)'
    }
    break search
   }
  }
 }
}

function layout(){
 const w=track.clientWidth,h=track.clientHeight
 cx=Math.max(0,Math.min(349,cx));cy=Math.max(0,Math.min(489,cy))
 Object.assign(world.style,{width:349*zoom+'px',height:489*zoom+'px',left:w/2-cx*zoom+'px',top:h/2-cy*zoom+'px'})
 track.classList.toggle('small',zoom<3.5)
 arrangeLabels(w,h)
 $('plus').disabled=zoom>=15
 $('minus').disabled=zoom<=.6
}
function center(){cx=here.x;cy=here.y;layout()}
$('center').onclick=()=>{zoom=6;center()}
$('overview').onclick=()=>{zoom=Math.min((track.clientHeight-20)/489,(track.clientWidth-20)/349);cx=174.5;cy=244.5;layout()}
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
  b.className=/^[235]층/.test(p.floor)?'upper':/지하|–|계단참/.test(p.floor)?'lower':''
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
 for(const [x,y,t,dx,dy] of landmarks){
  const line=document.createElement('i'),el=document.createElement('span')
  el.textContent=t;place(line,x,y);place(el,x,y)
  el._width=el.offsetWidth
  captions.push({el,x,y,dx,dy,line})
 }
 }
 for(const [p,b] of pins)b.classList.toggle('active',p===here)
 if(zoom<4)zoom=6
 center()
}
// The same staircase / doorway serves two destinations on the way back.
const choices=new Map([
 [11427,[[11906,'↑ 2층 바로 가기'],[11838,'계단 직전 뷰'],[11623,'막힌 복도'],[11520,'로비']]],
 [11906,[[11838,'↓ 계단 직전 뷰'],[11427,'↓ 1층 계단 앞']]],
 [11623,[[11427,'계단 앞'],[11520,'로비']]],
 [11838,[[11906,'↑ 2층 계단'],[11520,'로비'],[11427,'계단 앞']]],
 [11978,[[12318,'사무실 앞'],[12054,'복도 쪽 출입문'],[11906,'2층 계단']]],
 [12318,[[13078,'사무실'],[12407,'연구실'],[11978,'대기실'],[12235,'복도']]]
])
const routeButtons=document.createElement('div')
routeButtons.setAttribute('role','group')
routeButtons.setAttribute('aria-label','바로 이동')
routeButtons.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:9px 0'
$('scene').after(routeButtons)
function moveTo(edge){
 if(!photo||!movie.hidden)return
 // Keep travel direction on arrival, without snapping to the next exit.
 // The turnstiles open sideways into the hall. The rubble is to the left
 // of the entry direction in the panorama, not opposite the turnstiles.
 // Set the initial view once at the threshold, never animate a turn.
 const entry={'16525/16612':15,'14999/15080':37,'15182/15080':37,'15080/15493':-70,
 '15493/15591':17,'15591/15493':-176,'15493/15080':-31,'15080/15182':-28,'11520/11838':-58,'11838/11906':81,'11906/11978':82,'11978/12318':-130,
 '12318/13078':101,'13078/12318':43,'12318/11978':172,'11978/11906':-166,'11906/11838':-85}
 if(edge.to>20000){const target=points.get(edge.to); const next=target.edges.filter(e=>e.to!==here.id);return reveal(edge.to,target.edges.length>1&&next.length===1?next[0].at:target.front)}
 const heading=entry[here.id+'/'+edge.to]
 if(heading!==undefined)return reveal(edge.to,heading)
 if(edge.to===11623)return reveal(edge.to)
 if(here.id===11623)return reveal(edge.to,edge.back)
 reveal(edge.to,edge.back+180)
}
const routeNames={
 '15182/15080':'타르뱅크 로비','15080/15182':'엠파이어 로비',
 '15080/15493':'비상계단 입구','15493/15080':'로비로',
 '15493/15591':'계단 오르기','15591/15493':'1층으로','15591/15710':'5층으로',
 '15080/14999':'유리문 밖','14999/15080':'로비 안',
 '11520/11838':'2층 계단 앞','11838/11520':'로비','11838/11906':'2층 ↑',
 '11906/11978':'대기실','11906/11838':'1층 ↓','11978/11906':'계단',
 '11978/12318':'사무실 앞','11978/12054':'복도 입구','12318/11978':'대기실',
 '12318/13078':'사무실','12318/12407':'연구실','12318/12235':'복도',
 '12489/12594':'외벽 난간','12594/12489':'연구실 창가','13078/12318':'사무실 밖','13078/12981':'창가'
}
function arrows(){
 routeButtons.replaceChildren()
 const shortcuts=choices.get(here.id)||[]
 routeButtons.hidden=!shortcuts.length
 for(const [to,text] of shortcuts){
  const edge=here.edges.find(e=>e.to===to)
  const button=document.createElement('button')
  button.textContent=text
  button.style.cssText='flex:1 0 auto;color:#a6f5dd'
  button.onclick=()=>{
   if(!photo||!movie.hidden)return
   if(edge)moveTo(edge)
   else reveal(to) // Floor shortcuts do not represent a walkable edge.
   canvas.focus({preventScroll:true})
  }
  routeButtons.append(button)
 }
 $('roadWays').replaceChildren()
 const ways=here.edges.filter(e=>!(here.id===11623&&e.to===11427))
 if(here.id===16612&&!$('safe').checked)
  ways.push({to:here.id,at:here.front,office:true})
 here.ways=ways
 for(const edge of ways){
  const b=document.createElement('button')
  b.className='way';b.hidden=true
  if(here.id===3173&&edge.to===3365)b.classList.add('hazard')
  b.innerHTML='<svg viewBox="0 0 56 32" aria-hidden="true"><path d="M3 20 28 4 53 20 53 29 28 15 3 29Z"/></svg>'
  const dest=points.get(edge.to)
  b.title=edge.office?'들어가기':dest.name
  b.dataset.target=edge.to
  const label=here.id>20000||edge.to>20000?(dest.spot.replace('·',' ')):edge.office?'들어가기':routeNames[here.id+'/'+edge.to]??(here.id===11623?'로비':here.id===11427?({11838:'계단 직전',11623:'막힌 복도',11520:'로비',11326:'연결 복도'})[edge.to]:(here.id===11236||edge.to===11236||edge.to===13449)?dest.spot:here.building!==dest.building?dest.building:here.floor!==dest.floor?dest.floor:here.edges.length>2?dest.spot.split('·').pop():'')
  if(label){
   const tag=document.createElement('span');tag.textContent=label;b.append(tag)
  }
  b.onclick=()=>{
   if(!photo)return
   if(b.dataset.side){yaw=edge.at;repaint()}
   else if(edge.office)office()
   else if(here.id===3173&&edge.to===3365)cross()
   else moveTo(edge)
   canvas.focus({preventScroll:true})
  }
  edge.el=b;$('roadWays').append(b)
 }
}
function project(w,f){
 const half=Math.atan(w/(2*f))
 const base=here.edges.find(e=>here.id===13449&&e.to===11236)??here.edges.find(e=>points.get(e.to).floor===here.floor&&e.to>here.id)??here.edges.find(e=>points.get(e.to).floor===here.floor)??here.edges[0],p=points.get(base.to)
 const angle=Math.atan2(p.y-here.y,p.x-here.x)/rad+yaw-base.at
 const a=17*Math.cos(half),b=17*Math.sin(half)
 fan.setAttribute('d','M0 0 L'+a+' '+(-b)+' A17 17 0 0 1 '+a+' '+b+' Z')
 fan.setAttribute('transform','translate('+here.x+' '+here.y+') rotate('+angle+')')
 const sides={left:[],right:[]},onScreen=[]
 const width=canvas.clientWidth
 for(const edge of here.ways){
  const el=edge.el,d=delta(edge.at-yaw)
  const x=width*(.5+f*Math.tan(d*rad)/w)
  // An opening at the edge should become a turn control instead of sliding off its target.
  const inset=el.querySelector('span')?Math.min(59,width*.2):35
  const side=Math.abs(d)>half/rad||x<inset||x>width-inset?(d<0?'left':'right'):''
  el.hidden=false;el.dataset.side=side
  el.setAttribute('aria-label',(side?(d<0?'왼쪽 보기 · ':'오른쪽 보기 · '):'이동 · ')+el.title)
  if(side){sides[side].push({el,d});continue}
  onScreen.push({el,x,d,edge})
 }
 for(const [side,items] of Object.entries(sides)){
  items.sort((a,b)=>Math.abs(a.d)-Math.abs(b.d))
  items.forEach(({el},i)=>{
   // Only show the nearest turn in each direction. A chevron rotates, it never travels.
   if(i){el.hidden=true;return}
   el.style.top='34%'
   el.style.left=side==='left'?'25px':'calc(100% - 25px)'
   el.style.setProperty('--turn',side==='left'?'-90deg':'90deg')
  })
 }
 onScreen.sort((a,b)=>a.x-b.x)
 const occupied=[]
 for(const {el,x,d,edge} of onScreen){
  const isStair=here.floor!==points.get(edge.to).floor&&here.floor!=='야외'&&points.get(edge.to).floor!=='야외'
  const aim=aimY[here.id+'/'+edge.to]??(isStair ? .64 : .69)
  const srcH=photo.naturalHeight,unit=photo.naturalWidth/(2*Math.PI)
  const preferred=Math.max(52,Math.min(79,50+100*(aim-.5)*srcH/(2*unit*Math.atan(canvas.height*Math.cos(d*rad)/(2*f)))))
  const top=[preferred,preferred-22,preferred+13].find(y=>occupied.every(p=>Math.abs(p.x-x)>89||Math.abs(p.y-y)>19))??preferred
  occupied.push({x,y:top})
  el.style.left=x+'px';el.style.top=top+'%'
  el.style.setProperty('--turn',Math.max(-23,Math.min(23,d*.47))+'deg')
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
function stopDrag(){drag=null}
canvas.onpointerdown=e=>{
 if(drag||!e.isPrimary||e.button!==0)return
 canvas.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,active:false}
}
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!(e.buttons&1)||!canvas.hasPointerCapture(e.pointerId))return stopDrag()
 const dx=drag.x-e.clientX
 if(!drag.active&&Math.abs(dx)<5)return
 drag.active=true
 rotate(dx*50/canvas.clientHeight)
 drag.x=e.clientX
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
 if(drag?.id===e.pointerId)stopDrag()
}
window.addEventListener('blur',stopDrag)
document.addEventListener('visibilitychange',stopDrag)
canvas.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-8:8)}
}
function reveal(id,heading,save=true){
 stopDrag()
 if(save&&here&&here.id!==id)historyStack.push([here.id,yaw])
 const ticket=++version
 here=points.get(id);yaw=heading??here.front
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
$('front').onclick=()=>{if(!photo)return reveal(here.id);yaw=here.front;repaint()}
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
  if(id>30000){
   const j=i-188
   b.style.backgroundImage='url(gz/preview19.webp?v=20)'
   b.style.backgroundSize='700% 600%'
   b.style.backgroundPosition=(j%7)*100/6+'% '+Math.floor(j/7)*100/5+'%'
  }else if(id>20000){
   const j=i-145
   b.style.backgroundImage='url(gz/preview18.webp?v=18)'
   b.style.backgroundSize='700% 700%'
   b.style.backgroundPosition=(j%7)*100/6+'% '+Math.floor(j/7)*100/6+'%'
  }else if(id>10000){
   const j=i-91
   b.style.backgroundImage='url(gz/preview5.webp?v=15)'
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
const landings={'#nakatani':31269,'#capital':33727,'#gagarin':31757,'#kyshperski':32893,'#showroom':33412,'#underground':20819,'#ramp':20324,'#medical':25709,'#wash':24723,'#office':16612,'#bank-desk':15080,'#bank':15080,'#firestairs':15493,'#ledge':12594,'#lobby':11520,'#hall':11623,'#stairs':11427,'#van':11136,'#garden':13449,'#side-door':11236,'#terragroup':13241,'#parking':10948,'#empire':15182,'#road':10499}
function landing(){
 const id=landings[location.hash]||366
 reveal(id,location.hash==='#bank-desk'?-5:id===366?82:undefined)
}
window.addEventListener('hashchange',landing)
landing()
})()
