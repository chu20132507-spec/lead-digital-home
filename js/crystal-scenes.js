// 晶透原版时间线。隔离作用域，避免与首页和制造交付的控制器冲突。
function startScenes(){
const $ = selector => document.querySelector('figure '+selector);
const src='assets/lead-digital.svg';
$('aside').innerHTML='<div></div>';
const layers=['0 0,12% 0,12% 44%,15% 43%,18% 54%,9% 70%,0 70%','12% 0,28% 0,28% 46%,17% 31%,16% 43%,12% 43%','17% 31%,28% 46%,28% 100%,0 100%,0 70%,9% 70%,18% 54%,16% 43%','28% 0,100% 0,100% 100%,28% 100%'].map(poly=>{let im=new Image;im.src=src;im.style.clipPath='polygon('+poly+')';$('aside div').append(im);return im});
const original=new Image;original.src=src;$("aside div").append(original);
const T=THREE,R=new T.WebGLRenderer({canvas:$('canvas'),alpha:true,antialias:true}),S=new T.Scene,C=new T.OrthographicCamera(-6,6,6,-6,.1,100),V=(...a)=>new T.Vector3(...a),pi=Math.PI,B=0x103f91,O=0xff571e,W=0xf5f8ff,D=0x102f55,L=0x89c6ee;
R.setSize(Math.min(1800,innerWidth*1.6),Math.min(1800,innerWidth*1.6),false);
S.add(new T.HemisphereLight(0xffffff,0xdde2ff,1.85));let sun=new T.DirectionalLight(0xfff8ef,2);sun.position.set(5,10,4);S.add(sun);
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function group(p,...a){return add(p,new T.Group,...a)}
function mesh(p,g,c,...a){return add(p,new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.58})),...a)}
function box(p,c,x,y,z,w,h,d){
let r=Math.min(w,h,d)*.27,geo=new T.BoxGeometry(w,h,d,r>.02?6:1,r>.02?6:1,r>.02?6:1);
if(r>.02){
 let xyz=geo.attributes.position,n=geo.attributes.normal,hi=V(w/2-r,h/2-r,d/2-r),lo=hi.clone().negate();
 for(let i=0;i<xyz.count;i++){let v=V().fromBufferAttribute(xyz,i),q=v.clone().clamp(lo,hi),dir=v.sub(q).normalize();q.addScaledVector(dir,r);xyz.setXYZ(i,q.x,q.y,q.z);n.setXYZ(i,dir.x,dir.y,dir.z)}
}
return mesh(p,geo,c,x,y,z)}
function cyl(p,c,x,y,z,r,h){
 if(r<.105||h<.06)return mesh(p,new T.CylinderGeometry(r,r,h,32),c,x,y,z);
 let a=Math.min(.085,r*.18,h*.26),pts=[new T.Vector2(0,-h/2)];
 for(let j of [-1,1])for(let i=0;i<=5;i++){let theta=(j===-1?i-5:i)*pi/10;pts.push(new T.Vector2(r-a+a*Math.cos(theta),j*(h/2-a)+a*Math.sin(theta)))}
 pts.push(new T.Vector2(0,h/2));return mesh(p,new T.LatheGeometry(pts,48),c,x,y,z)}
function ball(p,c,x,y,z,r){return mesh(p,new T.SphereGeometry(r,24,18),c,x,y,z)}
function rod(p,c,a,b,r){let v=V(...b).sub(V(...a)),m=cyl(p,c,...V(...a).addScaledVector(v,.5).toArray(),r,v.length());m.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return m}
// 工厂、协作团队和工程图分别建模。
let factory=group(S),team=group(S),sheet=group(S),paper=document.createElement('canvas');paper.width=1536;paper.height=1024;
let g=paper.getContext('2d'),ink='#103966',fine='#5485ae',amber='#e75517';
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function label(s,x,y,n=20,c=ink){g.font='500 '+n+'px Menlo,monospace';g.fillStyle=c;g.fillText(s,x,y)}
function line(x,y,u,v,c=ink,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function ring(x,y,r,c=ink,w=2){g.beginPath();g.arc(x,y,r,0,2*pi);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function dim(x,y,u,v,s){
 line(x,y,u,v,fine,1.7);
 for(let [a,b,d] of [[x,y,1],[u,v,-1]])for(let j of [-1,1])line(a,b,a+(x===u?4*j:d*14),b+(x===u?14*d:4*j),fine,2);
 label(s,(x+u)/2+(x===u?12:-26),(y+v)/2-10,21)
}
rect(0,0,1536,1024,'#f3f8fb');
for(let i=0;i<1540;i+=24){let c=i%120?'#e4edf4':'#d2e1ee';line(i,0,i,1024,c,1);line(0,i,1536,i,c,1)}
rect(0,0,1536,70,'#102d4c');rect(0,0,10,70,amber);
label('F–08   /   DRIVE FLANGE',36,45,26,'white');label('ASSEMBLY    /    08.014',600,44,20,'#b8dafa');
rect(1307,16,9,37,amber);label('REV. 03',1344,45,23,'white');
for(let i=0;i<14;i++){let x=62+i*102;line(x,79,x,91,fine,1);label(String(i+1).padStart(2,'0'),x+10,96,14,fine)}
for(let r of [102,109,150,156,305,312])ring(500,512,r,ink,r===312||r===102?4:2);
g.setLineDash([22,7,4,7]);ring(500,512,240,fine,1.6);line(107,512,874,512,fine);line(500,125,500,877,fine);g.setLineDash([]);
for(let i=0;i<8;i++){
 let x=500+240*Math.cos(i*pi/4),y=512+240*Math.sin(i*pi/4);
 ring(x,y,30,ink,3);ring(x,y,38,amber,2);
 line(x-49,y,x+49,y,fine,1.3);line(x,y-49,x,y+49,fine,1.3)
}
line(188,512,188,889,fine,1);line(812,512,812,889,fine,1);dim(188,871,812,871,'Ø208');
line(500,272,663,139);line(663,139,835,139);label('PCD  Ø160',670,129);
line(690,323,800,220,amber);line(800,220,927,220,amber);label('8 × Ø20',810,207,22,amber);
line(397,512,265,647);label('Ø68 H7',227,676);
for(let d of [-1,1]){
 let sy=v=>512+d*v;
 for(let [a,b,c,h] of [[998,102,998,312],[998,312,1082,312],[1082,312,1082,156],[1082,156,1160,156],[1160,156,1160,102],[1160,102,998,102]])line(a,sy(b),c,sy(h),ink,3);
 for(let [x,w,lo,hi] of [[998,84,102,210],[998,84,270,312],[1082,78,102,156]]){
 for(let j=0;j<w+hi-lo;j+=10){let u=Math.max(0,j-hi+lo),v=Math.min(j,w);line(x+u,sy(lo+j-u),x+v,sy(lo+j-v),fine,1.4)}}
 for(let y of [210,270])line(998,sy(y),1082,sy(y),ink,2);
 line(965,sy(240),1112,sy(240),amber,1);
 line(1082,sy(312),1367,sy(312),fine,1);
 line(1160,sy(156),1258,sy(156),fine,1)
}
dim(1347,200,1347,824,'Ø208');dim(1235,356,1235,668,'Ø104');
line(954,512,1210,512,fine,1);label('SECTION   A–A',975,873,19);
rect(0,927,1536,97,'#e1ebf3');line(0,927,1536,927,fine);
for(let [x,n,v] of [[33,'MATERIAL','42CrMo4'],[319,'UNIT','mm'],[482,'PROJECTION','A–A'],[792,'DRAWING NO.','F–08.014']]){
 label(n,x,960,16,fine);label(v,x,1000,24);line(x-16,942,x-16,1010,fine,1)}
rect(1206,943,303,65,'#103f91');label('LOAD  /  CNC',1245,984,25,'white');
let geo=new T.PlaneGeometry(8.4,5.6,1,1),pos=geo.attributes.position,orig=pos.array.slice(),paperMesh=add(sheet,new T.Mesh(geo,new T.MeshBasicMaterial({map:new T.CanvasTexture(paper),side:T.DoubleSide})));paperMesh.material.map.colorSpace=T.SRGBColorSpace;
function base(p){box(p,L,0,-.24,0,8,.38,5.4);box(p,W,0,-.02,0,8,.14,5.4);box(p,B,0,-.27,2.71,7.98,.09,.02);for(let i=-3;i<=3;i++)box(p,L,i,.055,0,.012,.01,5.4)}
base(factory);base(team);
function flange(p,x,y,z){let q=group(p,x,y,z);cyl(q,O,0,0,0,.52,.14);cyl(q,W,0,.12,0,.26,.16);cyl(q,D,0,.205,0,.17,.02);for(let i=0;i<8;i++)cyl(q,D,.4*Math.sin(i*pi/4),.074,.4*Math.cos(i*pi/4),.05,.01);return q}
for(let x of [-3,0,3])for(let z of [.6,1.6])box(factory,D,x,.48,z,.23,.94,.23);
box(factory,B,0,.95,1.1,7.8,.42,1.55);
for(let i=-15;i<=15;i++)cyl(factory,L,i*.25,1.17,1.1,.112,1.42).rotation.x=pi/2;
let parts=[0,1,2,3].map(i=>flange(factory,0,1.36,1.1)),arms=[];
const display=group(S),panel=group(display),frameBody=group(panel);
function casing(w,h,r,z,d,c){
 let s=new T.Shape(),a=w/2,b=h/2;
 s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
 let m=mesh(frameBody,new T.ExtrudeGeometry(s,{depth:d,bevelSegments:3,bevelSize:.007,bevelThickness:.006}),c,0,0,z);
 m.material.metalness=.35;m.material.roughness=.29;
}
casing(2.16,1.43,.07,-.178,.144,0x374658);
casing(2.32,1.59,.075,-.036,.073,L);
casing(2.29,1.56,.038,.043,.025,B);
casing(2.2,1.474,.025,.074,.016,D);
casing(2.078,1.392,.012,.095,.005,0x637d91);
panel.add(sheet);sheet.position.z=.111;sheet.scale.setScalar(.245);
for(let x of [-1.112,1.112])for(let y of [-.733,.733]){
 let m=cyl(frameBody,0x94a3af,x,y,.079,.017,.01);m.rotation.x=pi/2;
 mesh(frameBody,new T.CylinderGeometry(.009,.009,.012,6),0x152334,x,y,.082).rotation.x=pi/2
}
for(let i=0;i<18;i++)box(frameBody,0x101d2e,-.77+i*.09,.732,.081,.056,.006,.003);
for(let i=0;i<3;i++)box(frameBody,i?0x91bcd2:O,.86+i*.048,-.733,.082,.024,.007,.003);
box(frameBody,0xb6c3cd,0,-.738,.082,.205,.005,.002);
const tap=mesh(panel,new T.RingGeometry(.025,.027,48),W,.773,-.62,.12);tap.material=new T.MeshBasicMaterial({color:0xff9149,transparent:true});
let mount=group(display);
for(let x of [-.078,.078])box(mount,0x7a899c,x,-.89,-.135,.045,1.31,.116);
box(mount,0x27364a,0,-.87,-.133,.124,1.35,.09);
cyl(mount,0x38475a,0,-.265,-.171,.127,.42).rotation.z=pi/2;
box(mount,0x526880,0,-1.54,0,.69,.087,.45);
for(let x of [-.28,.28])for(let z of [-.16,.16])cyl(mount,D,x,-1.49,z,.026,.025);
pipe(mount,D,.019,[[.16,-.43,-.28],[.22,-.72,-.2],[.118,-1,-.16],[.106,-1.5,-.13]]);
function joint(parent,r){
 let q=group(parent);
 for(let [c,h,w] of [[B,.68,1],[L,.72,.87],[W,.76,.69],[D,.8,.4],[O,.82,.25]])cyl(q,c,0,0,0,w*r,h).rotation.x=pi/2;
 for(let i=0;i<10;i++)diskAt(q,r*.777*Math.cos(pi*i/5),r*.777*Math.sin(pi*i/5),.365,.029);
 return q
}
function link(parent,w){
 let q=group(parent);
 skin(q,L,0,0,0,[[0,-.5],[w*.55,-.475],[w*.57,-.408],[w*.56,-.35],[w*.42,-.16],[w*.361,.21],[w*.39,.33],[w*.467,.426],[w*.41,.485],[0,.5]],.9);
 cyl(q,D,0,0,0,w*.148,.91);
 for(let j of [-1,1]){
 cyl(q,W,j*w*.23,0,0,.039,.81);
 pipe(q,j>0?O:D,.032,[[j*w*.38,-.44,0],[j*w*.64,-.28,0],[j*w*.63,.18,.06],[j*w*.49,.33,.04],[j*w*.27,.45,0]])
 }
 for(let y of [-.354,-.33,.32,.365])cyl(q,B,0,y,0,w*(y<0?.565:.437),.014);
 return q
}
function fit(q,A,Z){
 let d=Z.clone().sub(A);q.position.lerpVectors(A,Z,.5);q.scale.y=d.length();q.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())
}
for(let x of [-1.9,1.9]){
 let q=group(factory,x,0,0),side=x<0?-1:1;
 let A=V(side*.32,1.07,-1.18),offset=V(.32,0,-2.28).normalize();
 for(let [c,y,r,h] of [[D,.19,.78,.26],[B,.47,.66,.32],[W,.68,.57,.11],[O,.83,.48,.23]])cyl(q,c,A.x,y,A.z,r,h);
 joint(q,.44).position.copy(A);
 let elbow=joint(q,.425),upper=link(q,.59),lower=link(q,.47),wrist=group(q);
 joint(wrist,.31);cyl(wrist,D,0,-.285,0,.18,.36);box(wrist,B,0,-.47,0,.82,.14,.29);
 let jaws=[-1,1].map(j=>{let f=group(wrist);box(f,D,0,-.61,0,.085,.28,.19);box(f,W,-j*.037,-.73,0,.12,.07,.2);return f});
 arms.push((lift,open)=>{
 let Z=V(0,2.23+lift,1.1),v=Z.clone().sub(A),d=v.length(),along=(2.17**2-2.57**2+d*d)/(2*d);
 v.normalize();let up=V(0,1,0).addScaledVector(v,-v.y).normalize();
 let E=A.clone().addScaledVector(v,along).addScaledVector(up,Math.sqrt(2.17**2-along**2));
 elbow.position.copy(E);wrist.position.copy(Z);fit(upper,A,E);fit(lower,E,Z);
 jaws.forEach((f,i)=>f.position.x=(i?1:-1)*(.33+.13*open))
 })
}
box(team,B,0,2.45,-1.94,5.2,3,.2);box(team,W,0,2.45,-1.8,4.97,2.76,.1);
for(let i=0;i<5;i++){let h=[.62,1,.83,1.43,1.86][i];box(team,i==4?O:B,-1.95+i*.48,1.5+h/2,-1.71,.32,h,.08)}
for(let i=0;i<3;i++)box(team,i?L:O,1.46,3-i*.42,-1.7,1.25,.13,.05);
cyl(team,B,0,.76,.53,.45,1.48);cyl(team,L,0,1.49,.53,1.68,.17);cyl(team,W,0,1.59,.53,1.68,.06);flange(team,0,1.72,.53);
let hands=[],heads=[];
function skin(p,c,x,y,z,pts,depth=1){
 let m=mesh(p,new T.LatheGeometry(pts.map(([r,h])=>new T.Vector2(r,h)),32),c,x,y,z);
 m.scale.z=depth;return m
}
function pipe(p,c,r,points){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),26,r,8,false),c,0,0,0)
}
function port(p,x,y,z,r){
 for(let [c,w,h] of [[D,1,.07],[W,.82,.085],[B,.6,.1],[O,.23,.11]])cyl(p,c,x,y,z,w*r,h).rotation.z=pi/2
}
for(let [x,z,rot] of [[-2.17,.53,1.35],[2.19,.6,-1.28],[.33,2.5,3.52]]){
 let q=group(team,x,0,z);q.rotation.y=rot;
 let chest=group(q,0,1.66,0);chest.rotation.x=.105;
 skin(q,D,0,1.36,0,[[0,0],[.175,.01],[.235,.17],[.21,.32],[.165,.43],[.18,.7],[0,.7]],.76);
 for(let i=0;i<5;i++)cyl(q,i===2?O:L,0,1.66+i*.066,0,.184,.032).scale.z=.82;
 skin(chest,W,0,0,0,[[0,.08],[.184,.08],[.234,.15],[.34,.42],[.334,.51],[.253,.59],[.126,.66],[0,.66]],.66);
 for(let j of [-1,1]){
  let plate=ball(chest,L,.143*j,.445,.128,.167);plate.scale.set(.89,.76,.55);plate.rotation.z=j*.14;
  pipe(chest,B,.012,[[j*.11,.16,.12],[j*.21,.34,.16],[j*.24,.51,.133],[j*.14,.618,.05]]);
 }
 box(chest,O,0,.42,.216,.045,.085,.012);
 cyl(chest,D,0,.696,0,.091,.25);
 let head=group(chest,0,.765,.028);heads.push(head);
 skin(head,W,0,0,0,[[0,-.013],[.078,-.01],[.123,.057],[.154,.15],[.158,.245],[.135,.313],[.076,.354],[0,.363]],1.12);
 let visor=ball(head,D,0,.171,.112,.145);visor.scale.set(.967,.66,.61);
 pipe(head,L,.008,[[-.115,.18,.159],[0,.172,.203],[.115,.18,.159]]);
 for(let j of [-1,1]){
  port(head,j*.147,.15,0,.066);
  let leg=group(q,j*.144,1.49,0);leg.rotation.z=j*.055;leg.rotation.x=j*.052;
  ball(leg,D,0,0,0,.119);
  skin(leg,W,0,-.68,0,[[0,.06],[.08,.06],[.106,.29],[.126,.47],[.11,.61],[0,.62]],1.12);
  port(leg,j*.062,-.68,0,.086);ball(leg,D,0,-.68,0,.092);
  skin(leg,L,0,-1.32,0,[[0,0],[.059,0],[.113,.38],[.091,.54],[0,.55]],1.1);
  rod(leg,D,[0,-1.34,-.066],[0,-.77,-.076],.029);
  let shoe=ball(leg,D,0,-1.383,.065,.115);shoe.scale.set(.92,.68,1.78);
  let arm=group(chest,j*.346,.47,0);arm.rotation.z=j*.23;arm.rotation.x=-.32;hands.push(arm);
  ball(arm,D,0,0,0,.123);port(arm,j*.096,0,0,.09);
  skin(arm,W,0,-.485,0,[[0,.04],[.067,.05],[.106,.29],[.095,.394],[0,.41]]);
  cyl(arm,B,0,-.32,0,.088,.037);
  ball(arm,D,0,-.495,0,.08);
  let fore=group(arm,0,-.495,0);fore.rotation.x=-1.24;fore.rotation.z=-j*.44;
  skin(fore,L,0,-.45,0,[[0,0],[.048,.01],[.093,.285],[.08,.39],[0,.4]]);
  cyl(fore,D,0,-.456,0,.051,.069);
  ball(fore,W,0,-.545,0,.077).scale.set(.86,1.14,.5);
  for(let i=-2;i<=1;i++){
   let dx=(i+.5)*.031;
   rod(fore,D,[dx,-.59,0],[dx,-.661,.019],.012);rod(fore,W,[dx,-.661,.019],[dx,-.706,.05],.012)
  }
  rod(fore,W,[-j*.044,-.52,.015],[-j*.089,-.6,.061],.018)
 }
}
// 电机拆解零件与装配坐标。
const motor=group(S),pieces=[];
function piece(x,y,z,X,Y){let p=group(motor);pieces.push({p,x,y,z,X,Y});return p}
function disk(q,c,r,h,z=0){let m=cyl(q,c,0,0,z,r,h);m.rotation.x=Math.PI/2;return m}
let body=piece(0,0,0,-2.95,.45);disk(body,B,.86,2.33);
for(let i of [-1,0,1]){
 let z=i*.83;box(body,L,0,0,z,2.34,2.34,.79);box(body,B,0,0,z,2.12,2.12,.57);
 box(body,W,0,0,z+.339,2.13,2.13,.052);
 for(let j=0;j<8;j++)box(body,D,1.176,-.74+j*.112,z,.021,.043,.28);
 for(let j=0;j<3;j++)ball(body,j===0?O:W,1.18,.52+j*.13,z,.046)
}
for(let z of [-1.25,1.25]){disk(body,L,1.08,.14,z);disk(body,B,.85,.16,z);disk(body,W,.61,.18,z)}
let cap=piece(0,0,-1.48,-2.9,-2.68);disk(cap,O,1.28,.38);disk(cap,W,.94,.41);disk(cap,B,.75,.44);
let rotor=piece(0,0,1.7,0,2.72);disk(rotor,L,.79,.78);disk(rotor,D,.32,1.85);
for(let i=0;i<14;i++){let a=i*pi/7;box(rotor,O,.74*Math.sin(a),.74*Math.cos(a),0,.18,.18,.84).rotation.z=-a}
let hub=piece(0,0,2.27,0,0);function bore(r,x=0,y=0){let p=new T.Path();p.absarc(x,y,r,0,2*pi,true);return p}
let flangeFace=new T.Shape();flangeFace.absarc(0,0,.52,0,2*pi,false);flangeFace.holes.push(bore(.17));
for(let j=0;j<8;j++){
 let x=.4*Math.cos(j*pi/4),y=.4*Math.sin(j*pi/4);
 flangeFace.holes.push(bore(.05,x,y));
 mesh(hub,new T.RingGeometry(.052,.063,40),O,x,y,.077);
}
let casting=mesh(hub,new T.ExtrudeGeometry(flangeFace,{depth:.13,bevelThickness:.005,bevelSize:.005,bevelSegments:2,curveSegments:36}),L,0,0,-.065);
let sleeve=skin(hub,W,0,0,0,[[.17,-.07],[.17,.188],[.181,.199],[.25,.199],[.26,.189],[.26,.08],[.273,.07],[.17,.07]]);sleeve.rotation.x=pi/2;
for(let r of [.181,.247,.312,.492,.511])mesh(hub,new T.RingGeometry(r,r+.0025,96),B,0,0,r<.26?.202:.073);

for(let i=0;i<8;i++){let a=i*pi/4,q=piece(.4*Math.cos(a),.4*Math.sin(a),2.58,2.1+i%4*.8,1.55-Math.floor(i/4)*1.3);disk(q,L,.042,.46);disk(q,D,.09,.11,.25);disk(q,O,.052,.12,.25)}
let axle=piece(0,0,2.88,2.68,-2.2);disk(axle,L,.155,1.32);disk(axle,B,.28,.24);disk(axle,O,.19,.11,.46);
for(let i=0;i<12;i++){
 let a=pi*i/6,x=Math.cos(a),y=Math.sin(a);
 diskAt(body,.957*x,.957*y,1.326,.061);
 diskAt(cap,1.065*x,1.065*y,.195,.052);
 let wire=group(body);wire.rotation.z=a;
 pipe(wire,O,.036,[[.85,-.13,-1],[.96,-.14,-.92],[.96,-.14,.92],[.85,-.1,1.065],[.84,.1,1.065],[.96,.14,.92],[.96,.14,-1]]);
}
function diskAt(p,x,y,z,r){
 let q=group(p,x,y,z);disk(q,W,r,.045);mesh(q,new T.CylinderGeometry(r*.53,r*.53,.055,6),D,0,0,0).rotation.x=pi/2
}
for(let i=0;i<11;i++)disk(axle,D,.162,.014,.32+i*.03);
for(let i=0;i<7;i++)disk(rotor,B,.81,.018,-.3+i*.1);
for(let p of pieces.slice(4,12))for(let i=0;i<9;i++)disk(p.p,B,.048,.011,-.2+i*.034);
for(let x of [-3.38,3.38])for(let z of [-1.93,1.96])cyl(factory,D,x,.067,z,.082,.016);
for(let z of [.32,1.88]){
 box(factory,D,0,1.39,z,7.68,.044,.044);
 for(let x of [-3.65,-2.45,-1.25,0,1.25,2.45,3.65])box(factory,L,x,1.27,z,.055,.29,.055);
}
function finish(m){
 if(!m.isMesh||!m.material.isMeshStandardMaterial)return;
 let mat=m.material,c=mat.color.getHex(),ice=c===L,blue=c===B,hot=c===O||c===0xff914b;
 mat.color.setHex(ice?0x74d3ff:blue?0x1760ff:hot?0xff751d:c===D?0x194eac:0xeaf4ff);
 mat.roughness=ice?.105:.215;mat.metalness=.055;
 mat.transparent=ice||blue||hot;mat.opacity=ice?.49:blue?.795:hot?.93:1;mat.depthWrite=!ice;
 mat.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float edgeGlow=pow(1.0-clamp(normal.z,0.,1.),2.1);
 vec3 lightRay=reflect(vec3(0.,0.,-1.),normal);
 float ribbon=pow(max(0.,1.-abs(lightRay.y-.31*lightRay.x-.48)),16.);
 float kicker=pow(max(0.,1.-abs(lightRay.x+.71)),28.);
 outgoingLight+=vec3(.87,.96,1.)*(.66*edgeGlow+.46*ribbon+.24*kicker);
 diffuseColor.a=mix(diffuseColor.a,1.,edgeGlow*.72);
 #include <opaque_fragment>`);
 };
}
for(let q of [factory,team]){
 box(q,B,0,-.37,0,7.94,.13,5.36);box(q,L,0,-.52,0,8.2,.23,5.6);box(q,W,0,-.69,0,8.4,.15,5.8);
}
for(let i=0;i<3;i++){
 let y=.27+i*.445;box(factory,L,3.18,y,-1.91,1.27,.424,.97);box(factory,B,3.18,y,-1.91,1.09,.295,.86);
 for(let j=0;j<3;j++)ball(factory,j?W:O,3.41+j*.088,y,-1.437,.026)
}
for(let obj of [motor,team,factory,frameBody,mount])obj.traverse(finish);
const frameMaterials=[];
for(let group of [frameBody,mount])group.traverse(p=>{if(p.material){frameMaterials.push(p.material);p.material.transparent=true}});
const coatings=[];
hub.traverse(p=>{if(p.material){p.material.transparent=true;coatings.push([p.material,p.material.opacity])}});
paperMesh.material.transparent=true;paperMesh.renderOrder=12;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),times=[0,3.4,6,9.4,12.3,15.6],buttons=[...document.querySelectorAll('.timeline button')];
let time=6.86,last=performance.now(),play=true;
buttons.forEach((b,i)=>b.onclick=()=>{time=times[i]+(play?0:[1.85,1.2,.8,.8,1.8][i]);if(!play)frame(performance.now())});
$('#pause').onclick=function(){play=!play;this.textContent=play?'Ⅱ':'▶';this.ariaLabel=play?'暂停':'播放';if(play){last=performance.now();schedule()}};
// 视口外暂停渲染，返回后从原来的时间继续。
let visible=true, pending=false;
function schedule(){
 if(pending || !visible)return;
 pending=true;
 requestAnimationFrame(now=>{pending=false;frame(now)});
}
new IntersectionObserver(([entry])=>{
 const resume=!visible && entry.isIntersecting;
 visible=entry.isIntersecting;
 if(resume){last=performance.now();schedule()}
}).observe($('canvas'));
if(matchMedia('(prefers-reduced-motion: reduce)').matches){
 time=6.86;
 $('#pause').click();
}
$('figcaption').hidden=false;

function frame(now){
if(!visible)return;
if(play)time=(time+Math.min(.1,(now-last)/1000))%15.6;last=now;
let t=time<3.4?0:time<6?(time-3.4)*5/2.6:time<9.4?5+(time-6)*6/3.4:time<12.3?11+(time-9.4)*5/2.9:16+(time-12.3)*5/3.3;
let a=ease((t-3.6)/1.9),b=ease((t-9.5)/2.1),u=ease((t-15)/1.55),end=ease((t-20.2)/.8);
let ang=.44+.05*Math.sin(t*.65)-b*1.48;
C.position.set(13*Math.sin(ang),9-2.35*a*(1-b),13*Math.cos(ang));C.lookAt(0,0,0);C.zoom=1.16-.08*a;C.updateProjectionMatrix();
let cross=ease((time-3.02)/.59),pull=ease((time-3.6)/1.22),leave=1-ease((b-.12)/.46);
let zoom=6.6-2.65*pull-2.95*a,origin=V(-2.72,1.64,2.39),anchor=V(-4*b,-1.5,0).addScaledVector(origin,1);
display.visible=time>=3.02&&leave>.001;
panel.quaternion.copy(C.quaternion).slerp(new T.Quaternion().setFromEuler(new T.Euler(-.43,.41,0,'YXZ')),pull);
let delta=V(268*2.058/1536,0,-.111).multiplyScalar(zoom*(1-pull)).applyQuaternion(panel.quaternion);
display.position.copy(anchor).multiplyScalar(a).add(delta);display.scale.setScalar(zoom*leave);
paperMesh.material.opacity=cross;
let edging=ease((time-3.53)/.46);
frameBody.visible=mount.visible=edging>0;
for(let m of frameMaterials)m.opacity=edging;
for(let [m,opacity] of coatings)m.opacity=opacity*(1-cross);
factory.visible=a>.0001&&leave>.001;
let plantScale=zoom*leave*ease(a/.47);factory.scale.setScalar(plantScale);factory.position.copy(display.position).addScaledVector(origin,-plantScale);
sheet.visible=true;
let touch=clamp((t-2.32)/1.25);tap.scale.setScalar(.75+1.88*touch);tap.material.opacity=Math.sin(touch*pi);
// Finish the outgoing scene before the first logo segment appears.
team.visible=b>.32 && t<15.85;
R.domElement.style.opacity=1-ease((t-15.35)/.5);
team.rotation.y=-1.57;team.scale.setScalar(Math.max(.0001,ease((b-.32)/.68)));team.position.set(0,-1.6-11*u,5*(1-b));
let cycle=Math.max(0,(time-5.68)/1.66),phase=cycle%1,travel=Math.floor(cycle)+ease((phase-.68)/.32);
let open=1-ease(phase/.11)+ease((phase-.56)/.11),rise=.69*(ease((phase-.12)/.19)-ease((phase-.37)/.18));
parts.forEach((p,i)=>{let x=((i+travel+.5)%4-.5)*1.9-1.9;p.position.x=x;p.position.y=1.36+(Math.abs(Math.abs(x)-1.9)<.01?rise:0);p.scale.setScalar(.001+.999*ease((3.8-Math.abs(x))/.48))});
arms.forEach(fn=>fn(rise+.22*open,open));hands.forEach((p,i)=>p.rotation.x=-.26-.29*Math.sin(t*2.15+i*1.7));heads.forEach((p,i)=>{p.rotation.y=.39*Math.sin(t*1.7+i);p.rotation.x=.16+.095*Math.cos(t*3+i)});
let explode=ease((time-.48)/1.28),focus=ease((time-1.97)/1.05),fade=cross;
motor.visible=time<3.61;motor.quaternion.copy(C.quaternion);motor.rotateY((-.96+.24*time)*(1-explode));motor.rotateX(.45*(1-explode));motor.rotateZ(.16*(1-explode));motor.scale.setScalar((1+focus*1.6)*(.3+.7*ease(time/.32)));
pieces.forEach(({p,x,y,z,X,Y},i)=>{p.position.set(x*(1-explode)+X*explode,y*(1-explode)+Y*explode,z*(1-explode));p.rotation.y=explode*(i===3?-.65*(1-focus):i===0?-.87:.9);p.rotation.x=explode*(i===3?.28*(1-focus):.42);p.rotation.z=i===3?.52*explode*(1-focus):time*.22;p.scale.setScalar(i===3?1+explode*.85+focus*(6.6*2.058*600/1536/2.6-1.85):(i>3?1+explode*1.8:1)*(1-focus))});
R.render(S,C);
let hero=$('aside');hero.style.transform='translateY('+100*(1-u)+'%)';hero.style.opacity=1-end;hero.style.visibility=time<11.2?'hidden':'visible';
original.style.visibility=t>=18.3&&time>=12.3?"visible":"hidden";layers.forEach((p,i)=>{p.style.visibility=t>=18.3?"hidden":"inherit";let k=1-ease((t-15.86-i*.16)/1.95);p.style.opacity=1-k;p.style.transform=i===3?'translateX('+k*8+'%)':'rotate('+k*238+'deg) translate('+k*[-17,10,9][i]+'%,'+k*[0,-52,50][i]+'%)'});
buttons.forEach((v,i)=>{v.style.setProperty('--w',100*clamp((time-times[i])/(times[i+1]-times[i]))+'%');v.classList.toggle('active',time>=times[i]&&time<times[i+1])});if(play)schedule()}
schedule()

}