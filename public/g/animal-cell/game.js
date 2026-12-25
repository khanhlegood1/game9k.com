(function(){
"use strict";
const $=id=>document.getElementById(id);
const canvas=$("view"), overlay=$("overlay");

/* ---------- course content ---------- */
const PARTS=[
 {key:"membrane",name:"Cell membrane",group:"The border",color:"#e3a23f",size:"Roughly 5 to 10 nm thick",look:"The double row of gold beads on the cut edge, and the outer skin",
  text:"A double layer of fatty molecules called phospholipids wraps the cell, with proteins set into it. It controls what gets in and out, letting some things slip through and carrying others across.",
  ask:"Find the boundary that controls what gets into and out of the cell.",seen:"a double row of gold beads"},
 {key:"cytoplasm",name:"Cytoplasm",group:"The border",color:"#86bfbd",size:"A whole animal cell is often 10 to 30 µm across",look:"The cell’s whole interior apart from the nucleus, organelles and all; blue-green gaps among them show the liquid part, the cytosol",
  text:"Everything between the membrane and the nucleus is the cytoplasm: a crowded, watery fluid called cytosol with the organelles suspended in it. Many reactions happen right here, including the first steps of breaking down sugar for energy.",
  ask:"Find the watery filling that the organelles sit in.",seen:"the open background inside the cell"},
 {key:"nucleus",name:"Nucleus",group:"Instructions",color:"#8b67bd",size:"About 5 to 10 µm across",look:"The large purple sphere with pores",
  text:"The nucleus holds most of the cell’s DNA inside a double membrane dotted with pores. Genes are copied into RNA here, and messenger RNA leaves through the pores to direct protein building.",
  ask:"Find where most of the cell’s DNA is kept.",seen:"a large purple sphere"},
 {key:"nucleolus",name:"Nucleolus",group:"Instructions",color:"#5b2f86",size:"Often 1 to 3 µm across",look:"The dark ball inside the nucleus",
  text:"This dense spot inside the nucleus has no membrane of its own. It makes ribosomal RNA and combines it with proteins to start building new ribosomes.",
  ask:"Find the spot where ribosome building begins.",seen:"a dark purple ball"},
 {key:"ribosome",name:"Ribosomes",group:"Building and shipping",color:"#b5465f",size:"About 25 to 30 nm across",look:"Small red dots, and the chain of them on a thread of RNA",
  text:"Ribosomes are tiny machines of RNA and protein that read messenger RNA and join amino acids into proteins. Some work free in the cytoplasm, often several on one message, while others dock on the rough ER.",
  ask:"Find the tiny machines that join amino acids into proteins.",seen:"small red beads on a thread"},
 {key:"rer",name:"Rough endoplasmic reticulum",group:"Building and shipping",color:"#4d7fce",size:"Spreads through much of the cell",look:"Folded blue sheets studded with red ribosomes",
  text:"The rough ER is a set of folded membranes, joined to the outer membrane of the nucleus and studded with ribosomes. Proteins bound for membranes, lysosomes or export are threaded into it, where they fold and often gain sugar tags.",
  ask:"Find where proteins bound for export enter a membrane network as they are made.",seen:"folded blue sheets with dots"},
 {key:"golgi",name:"Golgi apparatus",group:"Building and shipping",color:"#e4698f",size:"Each stack is about 1 µm across",look:"The stack of curved pink sacs",
  text:"The Golgi apparatus is a stack of flattened membrane sacs. It modifies proteins and lipids arriving from the ER, then sorts them and packs them into vesicles headed for the right place.",
  ask:"Find the part that sorts and packages proteins for delivery.",seen:"a stack of curved pink sacs"},
 {key:"vesicle",name:"Vesicles",group:"Building and shipping",color:"#f29bb4",size:"Transport vesicles are about 50 to 100 nm across",look:"Small pink bubbles on the move",
  text:"Vesicles are small membrane bubbles that carry cargo from one place to another. Motor proteins haul many of them along microtubules, and one that fuses with the cell membrane releases its contents outside.",
  ask:"Find the little bubbles that carry cargo around the cell.",seen:"a cluster of small pink bubbles"},
 {key:"mito",name:"Mitochondria",group:"Energy and upkeep",color:"#ea8437",size:"About 0.5 to 1 µm wide, often several µm long",look:"Orange capsules, cut open to show their folds",
  text:"Mitochondria release energy from food molecules and use it to make ATP, the cell’s energy currency. Their inner membrane folds into cristae, which makes room for more ATP-making machinery, and they carry their own DNA in small loops.",
  ask:"Find the part that makes most of the cell’s ATP.",seen:"an orange capsule with inner folds"},
 {key:"ser",name:"Smooth endoplasmic reticulum",group:"Energy and upkeep",color:"#27a596",size:"Tubes roughly 50 to 100 nm wide",look:"The branching teal tubes",
  text:"The smooth ER is a web of membrane tubes with no ribosomes. It makes lipids and stores calcium, and in liver cells it also helps break down many drugs.",
  ask:"Find the ribosome-free tubes that make lipids and store calcium.",seen:"a web of teal tubes"},
 {key:"lyso",name:"Lysosomes",group:"Energy and upkeep",color:"#93b832",size:"About 0.1 to 1 µm across",look:"Green bubbles filled with grains",
  text:"Lysosomes are membrane bags of digestive enzymes that work best in acid. They break down worn-out parts, swallowed material and waste so the building blocks can be used again.",
  ask:"Find the acidic bags that digest worn-out parts.",seen:"a green bubble full of grains"},
 {key:"perox",name:"Peroxisomes",group:"Energy and upkeep",color:"#d9ae22",size:"About 0.1 to 1 µm across",look:"Small yellow bubbles, each with a crystal inside. A rat’s peroxisomes can hold crystals like this; a person’s do not",
  text:"Peroxisomes are small sacs that break down very long fatty acids and some harmful substances. Those reactions make hydrogen peroxide, which the enzyme catalase turns into water and oxygen.",
  ask:"Find the small sacs that clear away hydrogen peroxide with catalase.",seen:"a small yellow bubble with a core"},
 {key:"centro",name:"Centrosome",group:"Shape and movement",color:"#22a9d4",size:"Each centriole is about 0.5 µm long",look:"Two blue barrels set at right angles",
  text:"The centrosome is a pair of barrel-shaped centrioles at right angles, surrounded by a cloud of proteins. It is the main place microtubules grow from, and it is copied before division to help organize the spindle.",
  ask:"Find the pair of barrels that organizes the microtubules.",seen:"two small blue barrels"},
 {key:"skeleton",name:"Cytoskeleton",group:"Shape and movement",color:"#7fae8d",size:"A microtubule is about 25 nm wide",look:"Long green microtubules, and short actin threads under the membrane",
  text:"A scaffold of microtubules, actin filaments and intermediate filaments gives the cell its shape and lets it move. Microtubules also act as tracks for cargo, and they pull chromosomes apart when the cell divides.",
  ask:"Find the scaffold of fibers that holds the cell’s shape.",seen:"long thin green fibers"}
];
const vn=!window.G9K_LANG||window.G9K_LANG==="vi";
const L=(a,b)=>vn?a:b;
if(vn){const VI={"membrane": {"name": "Màng tế bào", "group": "Ranh giới", "size": "Dày khoảng 5 đến 10 nm", "look": "Hai hàng hạt vàng ở mép cắt và lớp vỏ ngoài", "text": "Lớp kép phospholipid có gắn protein bọc quanh tế bào, kiểm soát chất nào được vào và ra.", "ask": "Tìm ranh giới kiểm soát các chất ra vào tế bào."}, "cytoplasm": {"name": "Tế bào chất", "group": "Ranh giới", "size": "Cả tế bào động vật thường rộng 10 đến 30 µm", "look": "Toàn bộ phần trong tế bào trừ nhân", "text": "Vùng giữa màng và nhân, gồm dịch bào tương và các bào quan. Nhiều phản ứng diễn ra ngay tại đây.", "ask": "Tìm chất dịch chứa các bào quan."}, "nucleus": {"name": "Nhân tế bào", "group": "Thông tin di truyền", "size": "Khoảng 5 đến 10 µm", "look": "Khối cầu tím lớn có nhiều lỗ", "text": "Nhân giữ phần lớn DNA trong màng kép có lỗ. Gen được phiên mã thành RNA ở đây.", "ask": "Tìm nơi cất giữ phần lớn DNA của tế bào."}, "nucleolus": {"name": "Hạch nhân", "group": "Thông tin di truyền", "size": "Thường 1 đến 3 µm", "look": "Quả cầu sẫm trong nhân", "text": "Vùng đặc trong nhân, không có màng riêng, tạo rRNA và bắt đầu lắp ribosome.", "ask": "Tìm nơi bắt đầu chế tạo ribosome."}, "ribosome": {"name": "Ribosome", "group": "Xây dựng và vận chuyển", "size": "Khoảng 25 đến 30 nm", "look": "Chấm đỏ nhỏ và chuỗi chấm trên sợi RNA", "text": "Cỗ máy tí hon đọc mRNA và nối amino acid thành protein.", "ask": "Tìm cỗ máy nhỏ nối amino acid thành protein."}, "rer": {"name": "Lưới nội chất hạt", "group": "Xây dựng và vận chuyển", "size": "Trải khắp phần lớn tế bào", "look": "Các phiến xanh gấp nếp đính chấm đỏ", "text": "Hệ màng gấp nếp đính ribosome. Protein đi vào đây để gấp đúng hình và gắn đường.", "ask": "Tìm mạng màng nhận protein xuất khẩu ngay khi đang được tạo ra."}, "golgi": {"name": "Bộ máy Golgi", "group": "Xây dựng và vận chuyển", "size": "Mỗi chồng khoảng 1 µm", "look": "Chồng túi hồng cong", "text": "Chồng túi dẹt chỉnh sửa, phân loại và đóng gói protein, lipid vào túi vận chuyển.", "ask": "Tìm nơi phân loại và đóng gói protein để gửi đi."}, "vesicle": {"name": "Túi vận chuyển", "group": "Xây dựng và vận chuyển", "size": "Khoảng 50 đến 100 nm", "look": "Bong bóng hồng nhỏ đang di chuyển", "text": "Túi màng nhỏ chở hàng giữa các nơi, có túi hoà vào màng để đưa hàng ra ngoài.", "ask": "Tìm những bong bóng nhỏ chở hàng khắp tế bào."}, "mito": {"name": "Ty thể", "group": "Năng lượng và dọn dẹp", "size": "Rộng 0,5 đến 1 µm, dài vài µm", "look": "Viên nang cam bổ đôi thấy nếp gấp", "text": "Ty thể lấy năng lượng từ thức ăn để tạo ATP. Màng trong gấp thành mào, và nó có DNA riêng.", "ask": "Tìm nơi tạo ra phần lớn ATP của tế bào."}, "ser": {"name": "Lưới nội chất trơn", "group": "Năng lượng và dọn dẹp", "size": "Ống rộng khoảng 50 đến 100 nm", "look": "Các ống xanh ngọc phân nhánh", "text": "Mạng ống không có ribosome, tạo lipid và tích trữ canxi.", "ask": "Tìm mạng ống không có ribosome, chuyên tạo lipid."}, "lyso": {"name": "Lysosome", "group": "Năng lượng và dọn dẹp", "size": "Khoảng 0,1 đến 1 µm", "look": "Bong bóng xanh lá chứa hạt", "text": "Túi enzyme tiêu hoá hoạt động trong môi trường axit, phân huỷ đồ cũ để tái sử dụng.", "ask": "Tìm túi axit tiêu hoá các bộ phận đã hỏng."}, "perox": {"name": "Peroxisome", "group": "Năng lượng và dọn dẹp", "size": "Khoảng 0,1 đến 1 µm", "look": "Bong bóng vàng có lõi tinh thể (ở người không có lõi này)", "text": "Túi nhỏ phân giải axit béo rất dài. Enzyme catalase đổi hydrogen peroxide thành nước và oxy.", "ask": "Tìm túi nhỏ dùng catalase xử lý hydrogen peroxide."}, "centro": {"name": "Trung thể", "group": "Hình dạng và chuyển động", "size": "Mỗi trung tử dài khoảng 0,5 µm", "look": "Hai ống xanh đặt vuông góc", "text": "Cặp trung tử là nơi chính mọc ra vi ống, giúp tổ chức thoi phân bào.", "ask": "Tìm cặp ống tổ chức các vi ống."}, "skeleton": {"name": "Khung xương tế bào", "group": "Hình dạng và chuyển động", "size": "Vi ống rộng khoảng 25 nm", "look": "Sợi xanh dài và sợi actin ngắn dưới màng", "text": "Giàn sợi giữ hình dạng, giúp tế bào cử động và làm đường ray chở hàng.", "ask": "Tìm giàn sợi giữ hình dạng tế bào."}};PARTS.forEach(p=>Object.assign(p,VI[p.key]));}
else{document.title="Chip Slices a Cell";for(const [q,t] of Object.entries({"#home h1": "Chip Slices a Cell", "#home .sub": "Slice a cell open, visit its parts with Chip, then find them again.", "#home .note": "A simplified model, not to scale.", "#start": "Tour with Chip", "#quizgo": "Play: Organelle hunt", "#hint": "Drag to turn. Pinch or scroll to zoom. Tap any part.", "#names": "Labels", "#motion": "Pause", "#reset": "Reset", ".fact dt:nth-of-type(1)": "Real size", ".fact dt:nth-of-type(2)": "In the model", "#back": "Back", "#next": "Next", "#close": "All parts", "#how": "Tap the part in the model, or choose its marker.", "#reveal": "Show me", "#qnext": "Next question", "#qclose": "Leave", ".foot p": "A simplified model, not to scale. Colors only tell parts apart."})){const e=document.querySelector(q);if(e)e.textContent=t;}$("slice").previousSibling.textContent="Slice ";}
const chip=(id,pose)=>{if(window.G9KChip)G9KChip.draw($(id),pose);};
const byKey={}; PARTS.forEach((p,i)=>{p.id=i;byKey[p.key]=p;});

/* ---------- small math ---------- */
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const len=a=>Math.hypot(a[0],a[1],a[2]);
const norm=a=>{const l=len(a)||1;return [a[0]/l,a[1]/l,a[2]/l];};
const lerp=(a,b,t)=>a+(b-a)*t;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
let seed=11;
const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
const rr=(a,b)=>a+(b-a)*rnd();
const rdir=()=>{const z=rr(-1,1),t=rr(0,6.2832),s=Math.sqrt(1-z*z);return [s*Math.cos(t),s*Math.sin(t),z];};

/* ---------- geometry ---------- */
const icoCache=[];
function ico(level){
  if(icoCache[level]) return icoCache[level];
  const t=(1+Math.sqrt(5))/2;
  let v=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(norm);
  let f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
  for(let l=0;l<level;l++){
    const mid=new Map(), nf=[];
    const m=(a,b)=>{const k=a<b?a*100000+b:b*100000+a;let i=mid.get(k);if(i===undefined){i=v.length;v.push(norm(add(v[a],v[b])));mid.set(k,i);}return i;};
    for(const [a,b,c] of f){const x=m(a,b),y=m(b,c),z=m(c,a);nf.push([a,x,z],[b,y,x],[c,z,y],[x,y,z]);}
    f=nf;
  }
  return icoCache[level]={v,f};
}
const Geo=()=>({p:[],n:[],i:[]});
function normalsFrom(g,first,firstIdx){
  const p=g.p,n=g.n;
  for(let k=firstIdx;k<g.i.length;k+=3){
    const a=g.i[k]*3,b=g.i[k+1]*3,c=g.i[k+2]*3;
    const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
    const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
    for(const q of [a,b,c]){n[q]+=x;n[q+1]+=y;n[q+2]+=z;}
  }
  for(let q=first*3;q<n.length;q+=3){const l=Math.hypot(n[q],n[q+1],n[q+2])||1;n[q]/=l;n[q+1]/=l;n[q+2]/=l;}
}
/* a deformed sphere: map takes a unit direction to a point */
function blob(g,level,map,keep){
  const s=ico(level), base=g.p.length/3, bi=g.i.length;
  for(const d of s.v){const q=map(d);g.p.push(q[0],q[1],q[2]);g.n.push(0,0,0);}
  for(const [a,b,c] of s.f){
    if(keep && !keep(mul(add(add(s.v[a],s.v[b]),s.v[c]),1/3))) continue;
    g.i.push(base+a,base+b,base+c);
  }
  normalsFrom(g,base,bi);
  return g;
}
const ball=(g,c,r,level)=>blob(g,level===undefined?2:level,d=>[c[0]+d[0]*r,c[1]+d[1]*r,c[2]+d[2]*r]);
function spline(pts,step){
  const out=[];
  for(let i=0;i<pts.length-1;i++){
    const p0=pts[Math.max(i-1,0)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(i+2,pts.length-1)];
    for(let k=0;k<step;k++){
      const t=k/step,t2=t*t,t3=t2*t;
      out.push([0,1,2].map(j=>.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t3)));
    }
  }
  out.push(pts[pts.length-1]);
  return out;
}
/* tube along a path; tall stretches the cross-section along z, used for folded walls */
function tube(g,path,r,sides,tall,closed,bare){
  const base=g.p.length/3, n=path.length;
  let prev=null;
  for(let i=0;i<n;i++){
    const a=closed?path[(i-1+n)%n]:path[Math.max(i-1,0)], b=closed?path[(i+1)%n]:path[Math.min(i+1,n-1)];
    const t=norm(sub(b,a));
    let u;
    if(tall){u=norm(cross(t,[0,0,1]));}
    else{
      if(!prev){u=norm(cross(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0]));}
      else{u=norm(sub(prev,mul(t,dot(prev,t))));}
      prev=u;
    }
    const v=norm(cross(t,u)), vs=tall||1;
    for(let k=0;k<sides;k++){
      const an=k/sides*6.28318,c=Math.cos(an),s=Math.sin(an);
      g.p.push(path[i][0]+(u[0]*c+v[0]*s*vs)*r,path[i][1]+(u[1]*c+v[1]*s*vs)*r,path[i][2]+(u[2]*c+v[2]*s*vs)*r);
      const nn=norm([u[0]*c+v[0]*s/vs,u[1]*c+v[1]*s/vs,u[2]*c+v[2]*s/vs]);
      g.n.push(nn[0],nn[1],nn[2]);
    }
  }
  const segs=closed?n:n-1;
  for(let i=0;i<segs;i++)for(let k=0;k<sides;k++){
    const a=base+i*sides+k,b=base+i*sides+(k+1)%sides,c=base+((i+1)%n)*sides+k,d=base+((i+1)%n)*sides+(k+1)%sides;
    g.i.push(a,b,c,b,d,c);
  }
  if(!closed&&!bare){ball(g,path[0],r,1);ball(g,path[n-1],r,1);}
  return g;
}

/* ---------- the cell's shape ---------- */
function cellRadius(d){
  const e=1/Math.sqrt((d[0]/11.4)**2+(d[1]/9.4)**2+(d[2]/8.6)**2);
  return e*(1+.028*Math.sin(4.2*d[0]+1.3)*Math.sin(3.6*d[1]+.4)+.022*Math.sin(5.1*d[2]+d[0]*3)+.012*Math.sin(9*d[1]+7*d[0]));
}
const cellPoint=(d,k)=>{const u=norm(d);return mul(u,cellRadius(u)*k);};
const THICK=.98;
const innerPoint=d=>{const u=norm(d);return mul(u,cellRadius(u)-THICK);};
function ringRadius(phi,z,inner){
  const c=Math.cos(phi),s=Math.sin(phi);
  const inside=q=>{const p=[c*q,s*q,z],l=len(p);if(l<1e-4)return true;return l<cellRadius(mul(p,1/l))-(inner?THICK:0);};
  if(!inside(0)) return 0;
  let lo=0,hi=15;
  for(let i=0;i<24;i++){const m=(lo+hi)/2;if(inside(m))lo=m;else hi=m;}
  return lo;
}

/* ---------- scene ---------- */
const items=[];
function item(part,geo,color,opt){
  const it=Object.assign({part:part===null?null:byKey[part].id,geo,color:hex(color),alpha:1,clip:"none",cull:0,grain:0,model:null},opt||{});
  items.push(it);return it;
}
function hex(h){return [1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);}

const NC=[-2.2,.5,-1.3], NR=3.3;
const NUCLEOLUS=[-2.7,1.1,-1.5];
const nucleusPoint=(d,r)=>add(NC,mul(d,r*(1+.015*Math.sin(5*d[0]+2)*Math.sin(4*d[1]))));
const MITO_L=1.05, MITO_R=.95;
const MITOS=[
  {c:[5.0,-2.9,.1],a:.42,s:1.18},{c:[7.7,.3,-2.3],a:1.45,s:.95},{c:[1.1,6.4,-1.4],a:-.18,s:.95},
  {c:[-6.95,4.3,-1.3],a:.72,s:.88},{c:[-7.3,-4.2,-1.2],a:-.62,s:.86}
];
const GOLGI=[4.25,2.15,-.7];
const GOLGI_AXIS=norm([1,.2,0]), GOLGI_UP=norm(cross([0,0,1],GOLGI_AXIS));
const LYSOS=[[[2.55,-1.95,.35],.82],[[6.5,5.0,-1.1],.68],[[-5.15,6.1,-1.2],.66]];
const PEROX=[[[3.9,-6.0,-.2],.58],[[-3.9,-6.2,-.8],.55],[[8.4,-4.0,-1.0],.55]];
const DEG=Math.PI/180;
const SHEETS=[
  {r:3.85,mid:205*DEG,span:52*DEG,tilt:-22*DEG,depth:36*DEG},
  {r:4.6,mid:192*DEG,span:47*DEG,tilt:-18*DEG,depth:34*DEG},
  {r:5.35,mid:214*DEG,span:40*DEG,tilt:-20*DEG,depth:30*DEG},
  {r:4.4,mid:258*DEG,span:25*DEG,tilt:-22*DEG,depth:28*DEG},
  {r:3.9,mid:-4*DEG,span:27*DEG,tilt:-20*DEG,depth:32*DEG}
];
/* true if p is within m of the nucleus, a mitochondrion or the Golgi stack,
   including the open space in front of each, where things would look to be inside */
function blocked(p,m){
  const o=sub(p,NC);
  if(len(o)<NR+m||(o[2]>0&&Math.hypot(o[0],o[1])<NR+m)) return true;
  for(const q of MITOS){
    const c=Math.cos(q.a),n=Math.sin(q.a),x=p[0]-q.c[0],y=p[1]-q.c[1],z=p[2]-q.c[2];
    const flat=Math.hypot(Math.max(Math.abs(x*c+y*n)-MITO_L*q.s,0),y*c-x*n), r=MITO_R*q.s+m;
    if(flat<r&&(z>0||Math.hypot(flat,z/.82)<r)) return true;
  }
  const g=sub(p,GOLGI);
  return Math.abs(dot(g,GOLGI_AXIS))<1.6+m&&Math.hypot(dot(g,GOLGI_UP)/(2.35+m),Math.min(g[2],0)/(1.6+m))<1;
}
const inBag=(p,m)=>LYSOS.concat(PEROX).some(([c,r])=>len(sub(p,c))<r+m);
function inSheet(p,m){
  const o=sub(p,NC),r=len(o),th=Math.atan2(o[1],o[0]),ph=Math.asin(o[2]/r);
  return SHEETS.some(q=>Math.abs(r-q.r)<.36+m&&Math.abs(Math.atan2(Math.sin(th-q.mid),Math.cos(th-q.mid)))<q.span+m/r&&Math.abs(ph-q.tilt)<q.depth+m/r);
}

/* membrane: outer skin, inner face (the cytoplasm backdrop) and surface proteins */
const shellItem=item("membrane",blob(Geo(),4,d=>cellPoint(d,1)),"#86b7c9",{clip:"cell",cull:1,grain:.22,theme:"--shell"});
const innerItem=item("cytoplasm",blob(Geo(),4,innerPoint),"#c3e2df",{clip:"cell",cull:2,grain:.17,theme:"--cyto",backdrop:true});
{
  const a=Geo(),b=Geo();
  for(let i=0;i<150;i++){
    const d=rdir(),p=cellPoint(d,1.004),r=rr(.16,.34);
    blob(i%3?a:b,2,q=>add(p,[q[0]*r,q[1]*r,q[2]*r]));
  }
  item("membrane",a,"#d98e6c",{clip:"cell"});
  item("membrane",b,"#9a7fc0",{clip:"cell"});
}

/* nucleus: two membranes with pores, chromatin and nucleolus */
{
  const wob=nucleusPoint;
  item("nucleus",blob(Geo(),4,d=>wob(d,NR)),"#8b67bd",{clip:"nuc",cull:1,grain:.16});
  item("nucleus",blob(Geo(),4,d=>wob(d,NR-.27)),"#bda6dd",{clip:"nuc",cull:2,grain:.2});
  const pores=Geo(), N=90;
  for(let i=0;i<N;i++){
    const y=1-2*(i+.5)/N, s=Math.sqrt(1-y*y), t=i*2.39996;
    const d=[s*Math.cos(t),y,s*Math.sin(t)], u=norm(cross(d,[.3,.9,.2])), v=cross(d,u), c=wob(d,NR+.02), ring=[];
    for(let k=0;k<10;k++){const an=k/10*6.28318;ring.push(add(c,add(mul(u,Math.cos(an)*.2),mul(v,Math.sin(an)*.2))));}
    tube(pores,ring,.065,6,0,true);
  }
  item("nucleus",pores,"#60419a",{clip:"nuc"});
  const chrom=Geo();
  for(let k=0;k<9;k++){
    const pts=[];let p=add(NC,[rr(-2,2),rr(-2,2),rr(-1.8,-.2)]);
    let dir=rdir();
    for(let j=0;j<9;j++){
      pts.push(p);
      dir=norm(add(dir,mul(rdir(),1.2)));
      p=add(p,mul(dir,.75));
      const o=sub(p,NC);
      if(len(o)>2.6){p=add(NC,mul(norm(o),2.55));dir=norm(sub(NC,p));}
      if(p[2]>NC[2]-.05) p=[p[0],p[1],NC[2]-.05-rnd()*.5];
    }
    tube(chrom,spline(pts,6),.11,6);
  }
  item("nucleus",chrom,"#7650ae");
  item("nucleolus",blob(Geo(),4,d=>add(NUCLEOLUS,mul(d,.98*(1+.07*Math.sin(7*d[0])*Math.sin(6*d[1]+1)+.05*Math.sin(9*d[2]))))),"#5b2f86",{grain:.45});
}

/* endoplasmic reticulum around the nucleus, joined to its outer membrane */
const ribDots=Geo();
function erPoint(sh,x,y,z){
  const th=sh.mid+x*sh.span, ph=sh.tilt+y*sh.depth;
  const r=sh.r+.17*Math.sin(th*9+sh.r)*Math.cos(ph*4)+z*.17;
  return [NC[0]+r*Math.cos(th)*Math.cos(ph),NC[1]+r*Math.sin(th)*Math.cos(ph),NC[2]+r*Math.sin(ph)];
}
{
  const g=Geo();
  const sq=v=>Math.sign(v)*Math.pow(Math.abs(v),.72);
  for(const sh of SHEETS){
    blob(g,4,d=>erPoint(sh,sq(d[0]),sq(d[1]),sq(d[2])));
    const count=Math.round(sh.r*sh.span*sh.depth*42);
    for(let i=0;i<count;i++){
      const x=rr(-.94,.94),y=rr(-.94,.94);
      if(x**4+y**4>1) continue;
      const q=erPoint(sh,x,y,i%5?1.45:-1.45);
      if(!blocked(q,.1)) ball(ribDots,q,.105,1);
    }
    for(let x=-.86;x<=.87;x+=.34/(sh.r*sh.span)) {
      const q=erPoint(sh,x+rr(-.02,.02),Math.pow(1-x**4,.25)*rr(.84,.93),1.35);
      if(!blocked(q,.1)) ball(ribDots,q,.105,1);
    }
  }
  for(const a of [175,215,248,5]){
    const t=a*DEG, u=norm([Math.cos(t)*.92,Math.sin(t)*.92,-.39]);
    const end=add(NC,mul(u,a===5?3.9:4.0));
    tube(g,[nucleusPoint(u,NR-.03),end],.24,8,0,false,true);
    ball(g,end,.24,1);
  }
  item("rer",g,"#4d7fce",{grain:.1});
  item("ribosome",ribDots,"#b5465f",{follow:"rer"});
}

/* free ribosomes, plus a chain of them reading one message */
const POLY=[-2.75,5.7,.4];
{
  const g=Geo();
  const keep=[[NC,5.9],[[4.2,2.2,-.6],2.8],[POLY,1.6],[[1.4,4.1,.2],1.3],[[.2,-5.6,-.9],2.6]];
  let n=0,tries=0;
  while(n<200&&tries<5000){
    tries++;
    const p=[rr(-10,10),rr(-8,8),rr(-5.5,.8)];
    if(len(p)>cellRadius(norm(p))-1.4) continue;
    if(keep.some(([c,r])=>len(sub(p,c))<r)) continue;
    if(Math.hypot(p[0]+8.4,p[1]-.9)<1) continue;
    if(blocked(p,.14)) continue;
    ball(g,p,.1,1);n++;
    for(let k=0;k<2;k++){const q=add(p,mul(rdir(),.3));if(!blocked(q,.14)) ball(g,q,.095,1);}
  }
  item("ribosome",g,"#b5465f");
  const big=Geo(),small=Geo(),path=[];
  for(let i=0;i<9;i++) path.push(add(POLY,[(i-4)*.42,Math.sin(i*.9)*.34,Math.cos(i*.7)*.15]));
  const sp=spline(path,6);
  for(let i=4;i<sp.length-2;i+=7){
    const p=sp[i];
    ball(big,add(p,[0,.2,0]),.29,2);
    ball(small,add(p,[0,-.14,.02]),.2,2);
  }
  item("ribosome",big,"#b5465f");
  item("ribosome",small,"#d57a86");
  item("ribosome",tube(Geo(),sp,.055,6),"#f0c14d");
}

/* Golgi stack: convex side toward the ER, concave side toward the membrane */
{
  const ax=GOLGI_AXIS, up=GOLGI_UP, side=[0,0,1];
  const g=Geo(), bubbles=Geo();
  [1.55,1.95,2.2,1.98,1.6].forEach((R,k)=>{
    const off=(k-2)*.56;
    blob(g,4,d=>{
      const q=Math.min(1,Math.hypot(d[0],d[2]));
      const th=Math.sign(d[1])*Math.pow(Math.abs(d[1]),.45)*(.14+.11*Math.pow(q,8));
      const a=off+th+.17*R*(d[0]*d[0]+d[2]*d[2]*.5)-.12;
      const wav=1+.06*Math.sin(5*Math.atan2(d[2],d[0])+k*2)*q;
      return add(GOLGI,add(mul(ax,a),add(mul(up,d[0]*R*wav),mul(side,d[2]*R*.66*wav))));
    });
    for(const s of [-1,1]) if((k+s)%2) ball(bubbles,add(GOLGI,add(mul(ax,off+.17*R+rr(-.1,.2)),mul(up,s*(R+rr(.3,.55))))),rr(.17,.25),2);
  });
  item("golgi",g,"#e4698f",{grain:.08});
  item("vesicle",bubbles,"#f29bb4");
}

/* vesicles gathered on their way out */
{
  const g=Geo();
  [[7.3,3.3,-.2,.36],[7.95,3.75,-.5,.27],[7.85,2.8,0,.24],[8.5,4.1,-.3,.3],[6.75,2.9,-.6,.22]].forEach(v=>ball(g,v,v[3],3));
  item("vesicle",g,"#f29bb4");
}

/* mitochondria, cut lengthwise: an outer membrane, and inside it one continuous
   inner membrane whose inward folds are the cristae */
{
  const L=MITO_L,R=MITO_R;
  const cap=(d,l,r)=>[d[0]*r+(d[0]>0?l:-l)*Math.min(1,Math.abs(d[0])*6),d[1]*r,d[2]*r*.82];
  const ri=R-.36, edge=x=>Math.abs(x)<=L?ri:Math.sqrt(Math.max(0,ri*ri-(Math.abs(x)-L)**2));
  const outer=blob(Geo(),4,d=>cap(d,L,R),c=>c[2]<0);
  const matrix=blob(Geo(),4,d=>cap(d,L,ri),c=>c[2]<0);
  const rimPath=[], rim=Geo();
  for(let i=0;i<=12;i++){const a=-1.5708+i/12*3.14159;rimPath.push([L+Math.cos(a)*(R-.08),Math.sin(a)*(R-.08),0]);}
  for(let i=0;i<=12;i++){const a=1.5708+i/12*3.14159;rimPath.push([-L+Math.cos(a)*(R-.08),Math.sin(a)*(R-.08),0]);}
  tube(rim,rimPath,.115,8,0,true);
  /* walk once round the edge, turning inward at each crista and leaving its mouth open */
  const loop=[], at=(x,y)=>loop.push([x,y,-.18]);
  const side=(s,xs)=>{ /* s=-1 bottom, left to right; s=1 top, right to left */
    let x=s<0?-L:L;
    const to=end=>{const step=s<0?.14:-.14;while((end-x)*step>0){at(x,s*edge(x));x+=step;}};
    for(const c of xs){
      const way=s<0?1:-1, a=c-way*.15, b=c+way*.15, h=edge(c), wig=rr(-.05,.05);
      to(a);
      at(a,s*edge(a));at(c-way*.11,s*(h-.14));at(c-way*.095,s*h*.2);at(c-way*.07+wig,-s*h*.2);
      at(c+wig,-s*h*.34);
      at(c+way*.07+wig,-s*h*.2);at(c+way*.095,s*h*.2);at(c+way*.11,s*(h-.14));at(b,s*edge(b));
      x=b+way*.1;
    }
    to(s<0?L:-L);
  };
  side(-1,[-.76,0,.76]);
  for(let i=0;i<10;i++){const a=-1.5708+i/10*3.14159;at(L+Math.cos(a)*ri,Math.sin(a)*ri);}
  side(1,[.38,-.38]);
  for(let i=0;i<10;i++){const a=1.5708+i/10*3.14159;at(-L+Math.cos(a)*ri,Math.sin(a)*ri);}
  const n=loop.length, ringed=spline([loop[n-1],...loop,loop[0],loop[1]],4).slice(4,4+n*4);
  const folds=tube(Geo(),ringed,.066,8,2.8,true);
  MITOS.forEach((m,i)=>{
    const c=Math.cos(m.a),s=Math.sin(m.a),k=m.s;
    const base=[c*k,s*k,0,0, -s*k,c*k,0,0, 0,0,k,0, m.c[0],m.c[1],m.c[2],1];
    const model=new Float32Array(base);
    const drift={base,model,phase:i*1.7};
    m.drift=drift;
    item("mito",outer,"#ea8437",{model,drift,grain:.1});
    item("mito",matrix,"#ffd9a4",{model,drift,grain:.22});
    item("mito",rim,"#d96a22",{model,drift});
    item("mito",folds,"#f08c36",{model,drift});
  });
}

/* smooth ER: a branching web of tubes */
const SER=[.2,-5.6,-.9];
{
  const g=Geo(), nodes=[];
  for(let j=0;j<3;j++)for(let i=0;i<5;i++)
    nodes.push([SER[0]+(i-2)*1.12+(j%2)*.55+rr(-.25,.25),SER[1]+(j-1)*.95+rr(-.22,.22),SER[2]+rr(-.7,.7)]);
  const link=(a,b)=>{const m=add(mul(add(a,b),.5),mul(rdir(),.3));tube(g,spline([a,m,b],7),.21,8);};
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const k=j*5+i;
    if(i<4&&rnd()<.85) link(nodes[k],nodes[k+1]);
    if(j<2){link(nodes[k],nodes[k+5]); if(i<4&&rnd()<.3) link(nodes[k+1],nodes[k+5]);}
  }
  nodes.forEach(p=>ball(g,p,.29,2));
  const join=erPoint({r:4.4,mid:258*Math.PI/180,span:.43,tilt:-.38,depth:.49},.75,0,0);
  tube(g,spline([join,add(mul(add(join,nodes[11]),.5),[.1,-.2,.2]),nodes[11]],8),.21,8);
  item("ser",g,"#27a596");
}

/* lysosomes and peroxisomes: see-through bags with contents */
{
  const shellL=Geo(),grainL=Geo(),shellP=Geo(),grainP=Geo(),core=Geo();
  for(const [c,r] of LYSOS){
    ball(shellL,c,r,3);
    for(let i=0;i<16;i++) ball(grainL,add(c,mul(rdir(),rnd()*r*.72)),rr(.08,.17),1);
  }
  for(const [c,r] of PEROX){
    ball(shellP,c,r,3);
    blob(core,3,d=>{const m=Math.abs(d[0])+Math.abs(d[1])+Math.abs(d[2]);return add(c,mul(d,r*.62/m*1.15));});
    for(let i=0;i<7;i++) ball(grainP,add(c,mul(rdir(),r*rr(.45,.7))),.07,1);
  }
  item("lyso",grainL,"#5f8a1c");
  item("lyso",shellL,"#a8cc43",{alpha:.5,cull:1});
  item("perox",core,"#a97810");
  item("perox",grainP,"#c79418");
  item("perox",shellP,"#f0cb45",{alpha:.45,cull:1});
}

/* centrosome: two centrioles of nine microtubule triplets each */
const CENTRO=[1.35,4.1,.25];
{
  const g=Geo();
  const barrel=(c,ax,u)=>{
    const v=norm(cross(ax,u));
    for(let k=0;k<9;k++){
      const a=k/9*6.28318;
      for(let j=0;j<3;j++){
        const b=a+j*.2, r=.31+j*.075;
        const o=add(mul(u,Math.cos(b)*r),mul(v,Math.sin(b)*r));
        tube(g,[add(c,add(o,mul(ax,-.56))),add(c,add(o,mul(ax,.56)))],.05,6,0,false,false);
      }
    }
  };
  const a1=norm([.32,.22,.92]), u1=norm(cross(a1,[0,1,0]));
  const a2=norm(cross(a1,[.42,0,-.9]));
  barrel(add(CENTRO,[-.58,-.16,.08]),a1,u1);
  barrel(add(CENTRO,[.6,.3,-.12]),a2,norm(cross(a2,a1)));
  item("centro",g,"#22a9d4");
  item("centro",blob(Geo(),3,d=>add(CENTRO,mul(d,1.25*(1+.08*Math.sin(6*d[0])*Math.sin(7*d[1]))))),"#8fdcf0",{alpha:.16,cull:1});
}

/* cytoskeleton: microtubules from the centrosome, actin under the membrane */
const SKEL=[-5.2,6.4,-.7];
{
  const mt=Geo(), actin=Geo();
  const inside=p=>len(p)<cellRadius(norm(p))-THICK-.2;
  const clear=p=>inside(p)&&Math.hypot(p[0]+8.4,p[1]-.9)>.8&&!blocked(p,.2)&&!inBag(p,.12)&&!inSheet(p,.08);
  /* try smooth curves from the protein cloud to the target; keep the shortest clear one */
  const route=end=>{
    let best=null,short=1e9,found=0;
    for(let t=0;t<5000&&found<12;t++){
      const w=1.2+Math.min(t/500,4);
      const bend=k=>add(add(mul(CENTRO,1-k),mul(end,k)),[rr(-w,w),rr(-w,w),rr(-1.6*w,.6*w)]);
      const a=bend(.3), b=bend(.7), from=add(CENTRO,mul(norm(sub(a,CENTRO)),.8));
      const pts=[]; let ok=true,total=0;
      for(let i=0;i<=40&&ok;i++){
        const k=i/40,j=1-k;
        const p=[0,1,2].map(x=>j*j*j*from[x]+3*j*j*k*a[x]+3*j*k*k*b[x]+k*k*k*end[x]);
        if(i) total+=len(sub(p,pts[i-1]));
        pts.push(p); ok=clear(p)&&total<short;
      }
      if(ok){best=pts;short=total;found++;}
    }
    return best;
  };
  /* the label goes on a drawn fibre, well away from any bag or bead chain in front of it */
  let clearest=-1e9;
  const offer=p=>{
    if(len(sub(p,CENTRO))<3.5||p[2]<-1.6||len(p)>cellRadius(norm(p))*.78) return;
    const room=Math.min(2,Math.hypot(p[0]-POLY[0],p[1]-POLY[1])-2.2,...LYSOS.concat(PEROX).map(([c,r])=>Math.hypot(p[0]-c[0],p[1]-c[1])-r));
    const score=room+(p[0]<0?.6:0)+(p[1]>1?.4:0);
    if(score>clearest){clearest=score;SKEL[0]=p[0];SKEL[1]=p[1];SKEL[2]=p[2];}
  };
  for(let i=0;i<19;i++){
    for(let go=0;go<6;go++){
      const a=i/19*6.28318+.11+(go?rr(-.14,.14):0);
      const end=cellPoint([Math.cos(a),Math.sin(a)*.85,rr(-.55,.02)],.84);
      const pts=clear(end)&&route(end);
      if(pts){tube(mt,pts,.07,6);pts.forEach(offer);break;}
    }
  }
  for(let i=0;i<230;i++){
    const d=rdir();
    const p=cellPoint(d,1), q=mul(norm(d),len(p)-THICK-.22);
    const t=norm(cross(d,rdir()));
    const path=[sub(q,mul(t,.6)),add(q,mul(rdir(),.12)),add(q,mul(t,.6))];
    if([0,.25,.5,.75,1].some(k=>blocked(k<.5?add(mul(path[0],1-2*k),mul(path[1],2*k)):add(mul(path[1],2-2*k),mul(path[2],2*k-1)),.1))) continue;
    tube(actin,path,.038,4,0,false,true);
  }
  item("skeleton",mt,"#7fae8d");
  item("skeleton",actin,"#a5797f",{clip:"cell"});
}

/* vesicles in transit: they bud from one compartment and fuse with the next */
const ROUTES=[
  {pts:[erPoint({r:3.9,mid:-.07,span:.47,tilt:-.35,depth:.56},.5,.8,1),[2.4,2.3,.3],[3.0,2.0,-.1]],n:3,t:9},
  {pts:[[5.7,2.6,-.4],[7.2,3.4,-.1],cellPoint([.86,.5,-.05],.915)],n:3,t:10},
  {pts:[[5.3,.8,-.5],[4.3,-.4,.5],[2.9,-1.6,.4]],n:2,t:11},
  {pts:[[5.1,3.8,-.5],[5.2,5.6,-.1],cellPoint([.5,.86,-.05],.915)],n:3,t:12}
];
const movers=[];
{
  const s=ball(Geo(),[0,0,0],1,3);
  for(const r of ROUTES){
    r.line=spline(r.pts,24);
    for(let i=0;i<r.n;i++){
      const model=new Float32Array(16);
      movers.push({r,off:i/r.n,model});
      item("vesicle",s,"#f29bb4",{model});
    }
  }
}
function moveVesicles(t){
  for(const m of movers){
    const u=(t/m.r.t+m.off)%1, l=m.r.line, x=u*(l.length-1), i=Math.min(l.length-2,x|0), f=x-i;
    const s=.27*Math.min(1,u*7,(1-u)*7);
    const M=m.model;
    M.fill(0);M[0]=M[5]=M[10]=s;M[15]=1;
    for(let k=0;k<3;k++) M[12+k]=lerp(l[i][k],l[i+1][k],f);
  }
}

/* rebuilt when the slice moves: the cut edge of the membrane and nucleus */
const ringItem=item("membrane",Geo(),"#f4dcae",{dynamic:true});
const headItem=item("membrane",Geo(),"#e3a23f",{dynamic:true});
const tailItem=item("membrane",Geo(),"#b4762a",{dynamic:true});
const embedItem=item("membrane",Geo(),"#d9795f",{dynamic:true,grain:.3});
const nucRim=item("nucleus",Geo(),"#6d49a6",{dynamic:true});
const cut={cell:99,nuc:99,open:0};
function annulus(g,n,outer,inner){
  const base=g.p.length/3;
  for(let i=0;i<n;i++){const o=outer[i],q=inner[i];g.p.push(o[0],o[1],o[2],q[0],q[1],q[2]);g.n.push(0,0,1,0,0,1);}
  for(let i=0;i<n;i++){const a=base+i*2,b=base+((i+1)%n)*2;g.i.push(a,b,a+1,b,b+1,a+1);}
}
function setSlice(v){
  const k=v/100;
  cut.open=k;
  cut.cell=v<1?99:lerp(9.4,-.4,Math.pow(k,.75));
  cut.nuc=v<1?99:lerp(NC[2]+NR+.3,NC[2]+.05,clamp(k/.72,0,1));
  for(const it of [ringItem,headItem,tailItem,embedItem,nucRim]) it.geo=Geo();
  if(v>=1 && ringRadius(0,cut.cell,false)>0){
    const z=cut.cell, N=180, o=[], q=[];
    for(let i=0;i<N;i++){
      const a=i/N*6.28318, c=Math.cos(a), s=Math.sin(a);
      const ro=ringRadius(a,z,false), ri=ringRadius(a,z,true);
      o.push([c*ro,s*ro,z]); q.push([c*ri,s*ri,z]);
    }
    annulus(ringItem.geo,N,o,q);
    /* two leaflets of phospholipids: heads outward on both faces, tails inward */
    for(const [edge,other] of [[o,q],[q,o]]){
      let acc=0;
      for(let i=0;i<N;i++){
        const a=edge[i], b=edge[(i+1)%N], L=len(sub(b,a));
        while(acc<L){
          const t=acc/L, p=add(a,mul(sub(b,a),t));
          const m=add(other[i],mul(sub(other[(i+1)%N],other[i]),t));
          const d=sub(m,p), w=len(d);
          if(w>.08){
            const u=mul(d,1/w), head=add(add(p,mul(u,.13)),[0,0,.05]);
            ball(headItem.geo,head,.16,1);
            const side=norm([-u[1],u[0],0]);
            for(const s of [-.07,.07])
              tube(tailItem.geo,[add(add(p,mul(u,.25)),add(mul(side,s),[0,0,.08])),add(add(p,mul(u,w*.485)),add(mul(side,s*.55),[0,0,.08]))],.036,4,0,false,true);
          }
          acc+=.36;
        }
        acc-=L;
      }
    }
    for(const i of [8,37,66,101,139,163]){
      const c=mul(add(o[i],q[i]),.5), u=norm(sub(o[i],q[i])), s=[-u[1],u[0],0];
      blob(embedItem.geo,3,d=>add(c,add(add(mul(u,d[0]*.62),mul(s,d[1]*.3)),[0,0,d[2]*.3+.08])));
    }
  }
  const h=cut.nuc-NC[2];
  if(v>=1 && h<NR-.3){
    const R=Math.sqrt(NR*NR-h*h), r2=Math.sqrt(Math.max(0,(NR-.27)**2-h*h)), N=96;
    const ring=rad=>{const a=[];for(let i=0;i<N;i++){const t=i/N*6.28318;a.push([NC[0]+Math.cos(t)*rad,NC[1]+Math.sin(t)*rad,cut.nuc]);}return a;};
    tube(nucRim.geo,ring(R-.015),.065,8,0,true);
    tube(nucRim.geo,ring(r2+.015),.065,8,0,true);
  }
  for(const it of [ringItem,headItem,tailItem,embedItem,nucRim]) upload(it);
  dirty=true;
}

/* where each part is: label point and camera framing */
const rimAt=a=>{const z=Math.min(cut.cell,8),r=(ringRadius(a,z,false)+ringRadius(a,z,true))/2;return [Math.cos(a)*r,Math.sin(a)*r,z];};
const VIEW={
  membrane:{at:()=>cut.cell<9.5?rimAt(-1.12):cellPoint([-.45,.45,.77],1),r:2.1,yaw:.06,pitch:-.12,slice:80},
  cytoplasm:{at:()=>[-8.4,.9,-3.4],t:[0,0,0],r:9.6,yaw:0,pitch:0},
  nucleus:{at:()=>[NC[0]-1.5,NC[1]-1.6,Math.min(cut.nuc,NC[2]+NR)],t:NC,r:4.3,yaw:-.12,pitch:.1},
  nucleolus:{at:()=>add(NUCLEOLUS,[0,0,.95]),t:NUCLEOLUS,r:2.4,yaw:.05,pitch:.05,slice:85},
  ribosome:{at:()=>POLY,r:2.3,yaw:-.12,pitch:.2},
  rer:{at:()=>erPoint(SHEETS[1],-.1,.35,1),tag:()=>erPoint(SHEETS[2],.15,.3,1),t:[-6.0,-1.2,-1.6],r:3.6,yaw:-.2,pitch:.05},
  golgi:{at:()=>add(GOLGI,[0,1.6,.6]),t:GOLGI,r:3.0,yaw:.15,pitch:.08},
  vesicle:{at:()=>[7.5,3.45,.1],t:[7.0,2.8,-.2],r:2.8,yaw:.12,pitch:.08},
  mito:{at:()=>add(MITOS[0].c,[0,.1,0]),t:MITOS[0].c,r:2.5,yaw:.14,pitch:-.12},
  ser:{at:()=>add(SER,[0,0,.7]),t:SER,r:3.2,yaw:0,pitch:-.18},
  lyso:{at:()=>LYSOS[0][0],r:1.9,yaw:.1,pitch:-.05},
  perox:{at:()=>PEROX[0][0],r:1.7,yaw:.14,pitch:-.16},
  centro:{at:()=>add(CENTRO,[.6,.3,.4]),tag:()=>add(CENTRO,[-.5,1.6,.3]),t:CENTRO,r:2.0,yaw:.08,pitch:.18},
  skeleton:{at:()=>SKEL,t:[0,0,0],r:9.6,yaw:0,pitch:0}
};

/* ---------- WebGL ---------- */
let gl=null, prog=null, U={}, pickFB=null, pickTex=null, pickDepth=null, dirty=true;
const VS=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN;
uniform mat4 uVP,uM; uniform float uOut; out vec3 vW,vN;
void main(){vec4 w=uM*vec4(aP+aN*uOut,1.);vW=w.xyz;vN=mat3(uM)*aN;gl_Position=uVP*w;}`;
const FS=`#version 300 es
precision highp float;
uniform vec3 uColor,uEye,uL1,uL2,uDimCol,uPick; uniform float uAlpha,uClip,uDim,uHi,uFlat,uPickMode,uGrain;
in vec3 vW,vN; out vec4 o;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float nz(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
 if(vW.z>uClip) discard;
 if(uPickMode>.5){o=vec4(uPick,1.);return;}
 if(uFlat>.5){o=vec4(uColor,1.);return;}
 vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n;
 vec3 v=normalize(uEye-vW);
 float w=dot(n,uL1)*.5+.5;
 vec3 base=uColor;
 if(uGrain>0.) base*=1.+uGrain*(nz(vW*1.5)+.6*nz(vW*4.)-.8);
 vec3 c=base*(.5+.56*w*w+.12*max(dot(n,uL2),0.));
 c+=vec3(.2)*pow(max(dot(reflect(-uL1,n),v),0.),26.);
 float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
 c=mix(c,min(base*1.35+.18,vec3(1.)),rim*.42);
 c+=uHi*base*.16;
 c=mix(c,uDimCol,uDim);
 float a=uAlpha; if(a<1.) a=clamp(a+rim*.55,0.,1.);
 o=vec4(c,a);
}`;
function initGL(){
  gl=canvas.getContext("webgl2",{antialias:true,alpha:true,premultipliedAlpha:true});
  if(!gl) return false;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));return o;};
  prog=gl.createProgram();
  gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));
  gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(prog));return false;}
  gl.useProgram(prog);
  for(const n of ["uVP","uM","uOut","uColor","uEye","uL1","uL2","uDimCol","uPick","uAlpha","uClip","uDim","uHi","uFlat","uPickMode","uGrain"]) U[n]=gl.getUniformLocation(prog,n);
  pickFB=gl.createFramebuffer();pickTex=gl.createTexture();pickDepth=gl.createRenderbuffer();
  return true;
}
const meshes=new Map();
function upload(it){
  if(!gl) return;
  const g=it.geo;
  let m=it.dynamic?it.mesh:meshes.get(g);
  if(!m){
    m={vao:gl.createVertexArray(),p:gl.createBuffer(),n:gl.createBuffer(),i:gl.createBuffer(),count:0};
    if(!it.dynamic) meshes.set(g,m);
  } else if(!it.dynamic){it.mesh=m;return;}
  gl.bindVertexArray(m.vao);
  const use=it.dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW;
  [[m.p,g.p,0],[m.n,g.n,1]].forEach(([b,data,loc])=>{
    gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),use);
    gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0);
  });
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(g.i),use);
  m.count=g.i.length;
  gl.bindVertexArray(null);
  it.mesh=m;
}

/* ---------- camera ---------- */
const FOV=32*Math.PI/180;
const cam={yaw:-.08,pitch:.1,zoom:1,t:[0,0,0],r:11.1};
let flight=null, W=1,H=1, VP=new Float32Array(16), eye=[0,0,50], basis={r:[1,0,0],u:[0,1,0],f:[0,0,1]};
const still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
let moving=!still, touched=false, clock=0;
function distance(){
  const a=W/H, t=Math.tan(FOV/2);
  const whole=clamp((cam.r-4)/5,0,1);
  const room=H/Math.max(120,H-60*whole);
  const need=Math.max(cam.r*(1-.02*whole)*room/t, cam.r*(1+.1*whole)/(t*a));
  return need*cam.zoom;
}
function updateCamera(){
  const sway=(moving&&!touched&&!flight)?Math.sin(clock*.35)*.11:0;
  const y=cam.yaw+sway,p=cam.pitch,d=distance();
  const f=[Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p)];
  const r=norm(cross([0,1,0],f)), u=cross(f,r);
  /* keep the cell clear of the toolbar */
  const lift=d*Math.tan(FOV/2)*Math.min(.18,52/H);
  const tgt=sub(cam.t,mul(u,lift));
  eye=add(tgt,mul(f,d));
  basis={r,u,f};
  const near=Math.max(.3,d-30), far=d+40, k=1/Math.tan(FOV/2), a=W/H;
  const P=[k/a,0,0,0, 0,k,0,0, 0,0,(far+near)/(near-far),-1, 0,0,2*far*near/(near-far),0];
  const V=[r[0],u[0],f[0],0, r[1],u[1],f[1],0, r[2],u[2],f[2],0, -dot(r,eye),-dot(u,eye),-dot(f,eye),1];
  for(let c=0;c<4;c++)for(let row=0;row<4;row++){let s=0;for(let i=0;i<4;i++) s+=P[i*4+row]*V[c*4+i];VP[c*4+row]=s;}
}
function flyTo(goal,time){
  const g=Object.assign({yaw:cam.yaw,pitch:cam.pitch,zoom:1,t:cam.t,r:cam.r},goal);
  let dy=g.yaw-cam.yaw; dy=Math.atan2(Math.sin(dy),Math.cos(dy));
  g.yaw=cam.yaw+dy;
  if(still){Object.assign(cam,g);flight=null;dirty=true;return;}
  flight={from:{yaw:cam.yaw,pitch:cam.pitch,zoom:cam.zoom,t:cam.t.slice(),r:cam.r},to:g,t:0,time:time||2.1};
}
function stepFlight(dt){
  if(!flight) return;
  flight.t=Math.min(1,flight.t+dt/flight.time);
  const x=flight.t, e=x*x*x*(x*(x*6-15)+10), a=flight.from, b=flight.to;
  cam.yaw=lerp(a.yaw,b.yaw,e);cam.pitch=lerp(a.pitch,b.pitch,e);cam.zoom=lerp(a.zoom,b.zoom,e);cam.r=lerp(a.r,b.r,e);
  cam.t=[0,1,2].map(i=>lerp(a.t[i],b.t[i],e));
  if(x>=1) flight=null;
}

/* ---------- drawing ---------- */
const IDENT=new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
let theme={};
function readTheme(){
  const s=getComputedStyle(document.documentElement);
  const get=n=>hex(s.getPropertyValue(n).trim());
  theme={"--shell":get("--shell"),"--cyto":get("--cyto"),outline:get("--outline")};
  dirty=true;
}
let selected=null, hovered=null, mode="home";
function drawItem(it,pass){
  const m=it.mesh;
  if(!m||!m.count) return;
  gl.uniformMatrix4fv(U.uM,false,it.model||IDENT);
  gl.uniform1f(U.uClip,it.clip==="cell"?cut.cell:it.clip==="nuc"?cut.nuc:1e4);
  if(it.cull){gl.enable(gl.CULL_FACE);gl.cullFace(it.cull===1?gl.BACK:gl.FRONT);} else gl.disable(gl.CULL_FACE);
  if(pass==="pick"){gl.uniform3f(U.uPick,(it.part+1)/255,0,0);}
  else{
    gl.uniform3fv(U.uColor,it.theme?theme[it.theme]:it.color);
    gl.uniform1f(U.uAlpha,it.alpha);
    gl.uniform1f(U.uGrain,it.grain);
    let dim=0,hi=0;
    const own=it.part===selected||(it.follow&&byKey[it.follow].id===selected);
    if(selected!==null&&!own&&selected!==byKey.cytoplasm.id&&selected!==byKey.membrane.id&&!it.backdrop&&mode!=="quiz") dim=it.theme?.22:.55;
    if(it.part===selected&&!it.backdrop) hi=1;
    if(it.part===hovered&&!it.backdrop&&mode!=="quiz") hi=1;
    if(it.backdrop&&selected===byKey.cytoplasm.id) hi=.8;
    gl.uniform1f(U.uDim,dim);gl.uniform1f(U.uHi,hi);
  }
  gl.bindVertexArray(m.vao);
  gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_INT,0);
}
function render(){
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.viewport(0,0,canvas.width,canvas.height);
  gl.disable(gl.SCISSOR_TEST);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);
  gl.uniformMatrix4fv(U.uVP,false,VP);
  gl.uniform3fv(U.uEye,eye);
  gl.uniform3fv(U.uL1,norm(add(add(mul(basis.r,-.55),mul(basis.u,.7)),mul(basis.f,.6))));
  gl.uniform3fv(U.uL2,norm(add(add(mul(basis.r,.8),mul(basis.u,-.3)),mul(basis.f,.3))));
  gl.uniform3fv(U.uDimCol,theme["--cyto"]);
  gl.uniform1f(U.uPickMode,0);gl.uniform1f(U.uFlat,0);gl.uniform1f(U.uOut,0);
  for(const it of items) if(it.alpha>=1) drawItem(it);
  /* outline around the chosen part */
  if(selected!==null&&mode!=="quiz"||reveal!==null){
    const id=reveal!==null?reveal:selected;
    if(id!==byKey.cytoplasm.id&&id!==byKey.membrane.id&&id!==byKey.skeleton.id){
      const px=2.6*2*distance()*Math.tan(FOV/2)/H;
      gl.uniform1f(U.uFlat,1);gl.uniform3fv(U.uColor,theme.outline);
      for(const it of items){
        if(it.part!==id||it.alpha<1&&id!==byKey.lyso.id&&id!==byKey.perox.id||it.follow) continue;
        const m=it.mesh;if(!m||!m.count) continue;
        const scale=it.model?Math.hypot(it.model[0],it.model[1],it.model[2])||1:1;
        gl.uniformMatrix4fv(U.uM,false,it.model||IDENT);
        gl.uniform1f(U.uClip,it.clip==="nuc"?cut.nuc:1e4);
        gl.uniform1f(U.uOut,px/scale);
        gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);
        gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_INT,0);
      }
      gl.uniform1f(U.uFlat,0);gl.uniform1f(U.uOut,0);
    }
  }
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);
  for(const it of items) if(it.alpha<1) drawItem(it);
  gl.depthMask(true);gl.disable(gl.BLEND);
}
let pickW=0,pickH=0;
/* which part is under the pointer; small parts get a wider tap area */
function pick(cx,cy,reach){
  if(!gl) return null;
  const w=canvas.width,h=canvas.height,s=w/canvas.clientWidth;
  if(pickW!==w||pickH!==h){
    pickW=w;pickH=h;
    gl.bindTexture(gl.TEXTURE_2D,pickTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    gl.bindRenderbuffer(gl.RENDERBUFFER,pickDepth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
    gl.bindFramebuffer(gl.FRAMEBUFFER,pickFB);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,pickTex,0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,pickDepth);
  }
  const x=Math.round(cx*s), y=Math.round(h-cy*s), R=Math.max(1,Math.round(reach*s));
  const x0=clamp(x-R,0,w-1), y0=clamp(y-R,0,h-1), bw=clamp(x+R+1,1,w)-x0, bh=clamp(y+R+1,1,h)-y0;
  if(bw<1||bh<1) return null;
  gl.bindFramebuffer(gl.FRAMEBUFFER,pickFB);
  gl.viewport(0,0,w,h);
  gl.enable(gl.SCISSOR_TEST);gl.scissor(x0,y0,bw,bh);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
  gl.uniformMatrix4fv(U.uVP,false,VP);
  gl.uniform1f(U.uPickMode,1);gl.uniform1f(U.uOut,0);
  for(const it of items){
    drawItem(it,"pick");
  }
  const buf=new Uint8Array(bw*bh*4);
  gl.readPixels(x0,y0,bw,bh,gl.RGBA,gl.UNSIGNED_BYTE,buf);
  gl.uniform1f(U.uPickMode,0);
  gl.disable(gl.SCISSOR_TEST);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const at=(px,py)=>{const i=((py-y0)*bw+(px-x0))*4;return buf[i]?buf[i]-1:null;};
  const centre=(x>=x0&&x<x0+bw&&y>=y0&&y<y0+bh)?at(x,y):null;
  const soft=id=>id===null||id===byKey.cytoplasm.id;
  if(!soft(centre)) return centre;
  let best=null,bd=1e9;
  for(let py=y0;py<y0+bh;py++)for(let px=x0;px<x0+bw;px++){
    const id=at(px,py);
    if(soft(id)||id===byKey.membrane.id) continue;
    const d=(px-x)**2+(py-y)**2;
    if(d<bd&&d<=R*R){bd=d;best=id;}
  }
  return best!==null?best:centre;
}

/* ---------- labels and quiz markers ---------- */
function project(p){
  const x=VP[0]*p[0]+VP[4]*p[1]+VP[8]*p[2]+VP[12];
  const y=VP[1]*p[0]+VP[5]*p[1]+VP[9]*p[2]+VP[13];
  const w=VP[3]*p[0]+VP[7]*p[1]+VP[11]*p[2]+VP[15];
  return w>0?[(x/w*.5+.5)*W,(.5-y/w*.5)*H]:null;
}
const SHORT=vn?{rer:"LNC hạt",ser:"LNC trơn",golgi:"Golgi"}:{rer:"Rough ER",ser:"Smooth ER",golgi:"Golgi"};
const tags=PARTS.map(p=>{const e=document.createElement("span");e.className="tag";e.textContent=p.name;e.hidden=true;overlay.appendChild(e);return e;});
let showNames=false, marks=[], reveal=null;
function visibleFromFront(){return basis.f[2]>.25;}
function placeOverlay(){
  if(!gl) return;
  const inside=cut.cell<7&&visibleFromFront();
  const list=[];
  PARTS.forEach((p,i)=>{
    const tag=tags[i];
    const want=mode!=="quiz"&&(showNames||selected===i||hovered===i);
    const ok=want&&(p.key==="membrane"||inside);
    const v=VIEW[p.key], s=ok?project((selected!==i&&W<520&&v.tag||v.at)()):null;
    const text=W<520&&selected!==i&&SHORT[p.key]||p.name;
    if(tag.textContent!==text) tag.textContent=text;
    tag.hidden=!s||s[0]<0||s[0]>W||s[1]<0||s[1]>H;
    if(!tag.hidden){
      tag.classList.toggle("sel",selected===i||hovered===i);
      list.push({e:tag,x:s[0],y:s[1],w:tag.offsetWidth,h:tag.offsetHeight});
    }
  });
  list.sort((a,b)=>a.y-b.y);
  const done=[];
  for(const a of list){
    a.x=clamp(a.x-a.w/2,4,W-a.w-4);a.y-=a.h/2;
    for(let n=0;n<8;n++){
      const hit=done.find(b=>a.x<b.x+b.w+2&&a.x+a.w+2>b.x&&a.y<b.y+b.h+2&&a.y+a.h+2>b.y);
      if(!hit) break;
      a.y=hit.y+hit.h+3;
    }
    done.push(a);
    a.e.style.transform=`translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px)`;
  }
  if(mode==="quiz"){
    const pos=marks.map(m=>{const s=project(VIEW[m.key].at());return {m,x:s?s[0]:-99,y:s?s[1]:-99,ok:!!s&&(m.key==="membrane"||inside)};});
    for(let it=0;it<6;it++)for(let i=0;i<pos.length;i++)for(let j=i+1;j<pos.length;j++){
      const a=pos[i],b=pos[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
      if(d<34){const k=(34-d)/2/d;a.x-=dx*k;a.y-=dy*k;b.x+=dx*k;b.y+=dy*k;}
    }
    for(const q of pos){
      q.m.el.hidden=!q.ok||q.x<0||q.x>W||q.y<0||q.y>H;
      q.m.el.style.transform=`translate(${(q.x-16).toFixed(1)}px,${(q.y-16).toFixed(1)}px)`;
    }
  }
}

/* ---------- main loop ---------- */
let last=0;
let sharp=1.5, slow=0, seen=0, checks=0;
function frame(ms){
  const real=(ms-last)/1000||0, dt=Math.min(.05,real);last=ms;
  if(moving&&real>0&&real<2){
    seen++;slow+=real;
    if(seen===30){
      /* slow device: first fewer pixels, then stop the idle motion so we only redraw on input */
      if(slow/seen>.04){if(checks++===0){sharp=1;resize();}else setMotion(false);}
      seen=slow=0;
    }
  }
  if(moving||flight||dirty){
    if(moving){clock+=dt;}
    stepFlight(Math.min(.5,real));
    for(const it of items){
      const d=it.drift;
      if(d){const t=clock*.45+d.phase;d.model[12]=d.base[12]+Math.sin(t)*.09;d.model[13]=d.base[13]+Math.cos(t*.8)*.09;}
    }
    moveVesicles(clock+3);
    updateCamera();render();placeOverlay();
    dirty=false;
  }
  requestAnimationFrame(frame);
}
function resize(){
  const r=canvas.getBoundingClientRect(), dpr=Math.min(window.devicePixelRatio||1,sharp);
  W=Math.max(1,r.width);H=Math.max(1,r.height);
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
  dirty=true;
  if(gl){updateCamera();render();placeOverlay();}
}

/* ---------- course ---------- */
const slider=$("slice");
let step=0, inTour=false;
function setSliderValue(v){slider.value=v;setSlice(+slider.value);}
let sliceAnim=0;
function easeSlice(to){
  const from=+slider.value, id=++sliceAnim;
  if(still||from===to){setSliderValue(to);return;}
  let t0=null;
  const go=ms=>{
    if(id!==sliceAnim) return;
    if(t0===null) t0=ms;
    const x=clamp((ms-t0)/900,0,1);
    setSliderValue(Math.round(lerp(from,to,x*x*(3-2*x))));
    if(x<1) requestAnimationFrame(go);
  };
  requestAnimationFrame(go);
}
function show(section){
  for(const s of ["home","card","quiz"]) $(s).hidden=s!==section;
  mode=section;
  $("panel").scrollTop=0;
  dirty=true;
}
function frameFor(key){
  const v=VIEW[key], need=v.slice||80;
  if(+slider.value<70||(v.slice&&+slider.value<v.slice)) easeSlice(need);
  let t=v.t;
  if(!t){
    const keep=cut.cell;
    if(key==="membrane"){cut.cell=Math.min(keep,lerp(9.4,-.4,Math.pow(.8,.75)));}
    t=v.at();cut.cell=keep;
  }
  touched=true;$("hint").hidden=true;
  flyTo({t:t.slice(),r:v.r,yaw:v.yaw,pitch:v.pitch,zoom:1});
}
function openPart(id,fromTour){
  const p=PARTS[id];
  inTour=fromTour;
  if(fromTour) step=id;
  selected=id;
  show("card");
  $("swatch").style.setProperty("--c",p.color);
  $("crumb").textContent=fromTour?L(`Trạm ${id+1}/${PARTS.length} · ${p.group}`,`Stop ${id+1} of ${PARTS.length} · ${p.group}`):p.group;
  $("bar").hidden=!fromTour;
  $("bar").firstElementChild.style.width=((id+1)/PARTS.length*100)+"%";
  $("name").textContent=p.name;
  $("text").textContent=p.text;
  $("size").textContent=p.size;
  $("look").textContent=p.look;
  $("back").hidden=!fromTour;
  $("back").disabled=id===0;
  $("next").textContent=fromTour?(id===PARTS.length-1?L("Chơi ngay","Play"):L("Tiếp","Next")):L("Đi tiếp từ đây","Tour from here");
  if(gl) frameFor(p.key);
}
function goHome(){
  const was=selected;
  selected=null;hovered=null;inTour=false;reveal=null;
  clearMarks();
  show("home");
  if(gl) flyTo({t:[0,0,0],r:11.1,yaw:-.08,pitch:.1,zoom:1});
  const b=was!==null&&document.querySelector(`[data-id="${was}"]`);
  (b||$("start")).focus({preventScroll:true});
}
$("start").onclick=()=>{openPart(0,true);$("next").focus({preventScroll:true});};
$("next").onclick=()=>{
  if(!inTour){openPart(selected,true);return;}
  if(step===PARTS.length-1){startQuiz();return;}
  openPart(step+1,true);
};
$("back").onclick=()=>{if(step>0){openPart(step-1,true);if(step===0)$("next").focus();}};
$("close").onclick=goHome;

{
  const list=$("list");
  let group="",box=null;
  PARTS.forEach((p,i)=>{
    if(p.group!==group){
      group=p.group;
      const h=document.createElement("h3");h.textContent=group;list.appendChild(h);
      box=document.createElement("div");box.className="parts";list.appendChild(box);
    }
    const b=document.createElement("button");
    b.type="button";b.className="chip";b.dataset.id=i;
    const d=document.createElement("span");d.className="dot";d.style.setProperty("--c",p.color);
    b.append(d,p.name);
    b.onclick=()=>{openPart(i,false);$("name").focus({preventScroll:true});};
    box.appendChild(b);
  });
}

/* ---------- quiz ---------- */
const ROUND=6;
const quiz={order:[],i:0,score:0,tries:0,done:false,over:false,points:0,time:0,asked:0,live:false};
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function clearMarks(){marks.forEach(m=>m.el.remove());marks=[];}
function startQuiz(){
  if(!gl) return;
  selected=null;hovered=null;reveal=null;inTour=false;
  quiz.order=shuffle(PARTS.filter(p=>p.key!=="cytoplasm").map(p=>p.id)).slice(0,ROUND);
  quiz.i=0;quiz.score=0;quiz.over=false;quiz.points=0;quiz.time=0;
  if(window.G9K&&!quiz.live){G9K.roundStart();quiz.live=true;}
  clearMarks();
  shuffle(PARTS.slice()).forEach((p,i)=>{
    const el=document.createElement("button");
    el.type="button";el.className="mark";el.textContent=String.fromCharCode(65+i);el.dataset.key=p.key;
    el.setAttribute("aria-label",L(`Nút ${el.textContent}`,`Marker ${el.textContent}: ${p.seen}`));
    el.onclick=()=>answer(p.id);
    overlay.appendChild(el);
    marks.push({key:p.key,el});
  });
  /* keep tab order alphabetical */
  show("quiz");
  touched=true;
  easeSlice(82);
  flyTo({t:[0,0,0],r:11.1,yaw:0,pitch:.04,zoom:1});
  question();
}
function question(){
  quiz.tries=0;quiz.done=false;reveal=null;quiz.asked=performance.now();chip("chipQuiz","think");
  const p=PARTS[quiz.order[quiz.i]];
  $("qcount").textContent=L(`Câu ${quiz.i+1}/${ROUND} · ${quiz.points} điểm`,`Question ${quiz.i+1} of ${ROUND} · ${quiz.points} points`);
  $("qbar").firstElementChild.style.width=(quiz.i/ROUND*100)+"%";
  $("ask").textContent=p.ask;
  $("say").textContent="";$("say").className="";
  $("how").hidden=false;
  $("qnext").hidden=true;
  $("reveal").hidden=false;
  marks.forEach(m=>m.el.classList.remove("right","wrong"));
  dirty=true;
}
function settle(p){
  quiz.done=true;reveal=p.id;
  $("qcount").textContent=L(`Câu ${quiz.i+1}/${ROUND} · ${quiz.points} điểm`,`Question ${quiz.i+1} of ${ROUND} · ${quiz.points} points`);
  $("qbar").firstElementChild.style.width=((quiz.i+1)/ROUND*100)+"%";
  marks.forEach(m=>{if(m.key===p.key) m.el.classList.add("right");});
  $("reveal").hidden=true;$("how").hidden=true;
  $("qnext").hidden=false;
  $("qnext").textContent=quiz.i===ROUND-1?"See my score":"Next question";
  $("qnext").focus({preventScroll:true});
  dirty=true;
}
function answer(id){
  if(mode!=="quiz"||quiz.done||quiz.over) return;
  const want=PARTS[quiz.order[quiz.i]], got=PARTS[id], say=$("say");
  if(id===want.id){
    const secs=(performance.now()-quiz.asked)/1000;
    let gain=0;
    if(quiz.tries===0){quiz.score++;gain=100+Math.max(0,Math.round(50-2.5*secs));}
    else if(quiz.tries===1) gain=50;
    quiz.points+=gain;quiz.time+=secs;
    say.className="good";say.textContent=L(`Đúng rồi, +${gain}! `,`Correct, +${gain}! `)+want.text;
    chip("chipQuiz","cheer");settle(want);
  }else{
    quiz.tries++;
    say.className="bad";say.textContent=L(`Chưa đúng, đó là ${got.name}. Thử lại nhé.`,`Not quite, that is ${got.name}. Try again.`);
    marks.forEach(m=>{if(m.key===got.key) m.el.classList.add("wrong");});
  }
}
$("reveal").onclick=()=>{
  const want=PARTS[quiz.order[quiz.i]];
  $("say").className="";$("say").textContent=L(`Đây là ${want.name}, ở nút màu xanh lá.`,`Here it is: ${want.name}. Look for the green marker.`);
  quiz.time+=(performance.now()-quiz.asked)/1000;settle(want);
};
$("qnext").onclick=()=>{
  if(quiz.over){startQuiz();return;}
  if(quiz.i<ROUND-1){quiz.i++;question();return;}
  quiz.over=true;reveal=null;clearMarks();
  const stars=quiz.score===ROUND?3:quiz.score>=4?2:quiz.score>=2?1:0;
  let best=0;try{best=+localStorage.getItem("g9k-animal-cell-best")||0;localStorage.setItem("g9k-animal-cell-best",Math.max(best,quiz.points));}catch(e){}
  $("qcount").textContent=L("Hết lượt","Round over");
  $("ask").textContent=L(`${quiz.points} điểm · đúng ngay ${quiz.score}/${ROUND}`,`${quiz.points} points · ${quiz.score}/${ROUND} first try`);
  $("say").className="stars";$("say").textContent="★".repeat(stars)+"☆".repeat(3-stars)+(quiz.points>best?L(" Kỷ lục mới!"," New best!"):"");
  $("qnext").textContent=L("Chơi lại","Play again");
  chip("chipQuiz",stars?"cheer":"wave");
  if(window.G9K&&quiz.live){G9K.roundEnd(quiz.points,{stats:{time:Math.round(quiz.time)}});quiz.live=false;}
  dirty=true;
};
$("quizgo").onclick=()=>{startQuiz();const f=overlay.querySelector(".mark");if(f) f.focus({preventScroll:true});};
$("qclose").onclick=()=>{selected=null;goHome();$("quizgo").focus({preventScroll:true});};

/* ---------- controls ---------- */
function userMove(){touched=true;flight=null;dirty=true;$("hint").hidden=true;}
const zoomBy=f=>{userMove();cam.zoom=clamp(cam.zoom*f,.4,2.2);};
const rotate=(dx,dy)=>{userMove();cam.yaw-=dx;cam.pitch=clamp(cam.pitch+dy,-1.35,1.35);};
function resetView(){
  if(mode!=="quiz"){selected=null;}
  if(mode==="card") show("home");
  inTour=false;touched=false;
  easeSlice(mode==="quiz"?82:80);
  flyTo({t:[0,0,0],r:11.1,yaw:mode==="quiz"?0:-.08,pitch:mode==="quiz"?.04:.1,zoom:1},1.1);
  dirty=true;
}
slider.oninput=()=>{sliceAnim++;touched=true;setSlice(+slider.value);};
$("zin").onclick=()=>zoomBy(.83);
$("zout").onclick=()=>zoomBy(1.2);
$("reset").onclick=resetView;
$("names").onclick=e=>{showNames=!showNames;e.currentTarget.setAttribute("aria-pressed",showNames);dirty=true;};
function setMotion(on){moving=on;$("motion").textContent=on?L("Dừng","Pause"):L("Chạy","Play");dirty=true;}
$("motion").onclick=()=>setMotion(!moving);
setMotion(moving);

const pointers=new Map();
let downAt=null,pinch=0,lastHover=0;
canvas.addEventListener("pointerdown",e=>{
  try{canvas.setPointerCapture(e.pointerId);}catch(_){}
  pointers.set(e.pointerId,[e.clientX,e.clientY]);
  if(pointers.size===1) downAt={x:e.clientX,y:e.clientY,t:performance.now(),far:false,touch:e.pointerType!=="mouse"};
  else if(downAt) downAt.far=true;
  pinch=0;
});
canvas.addEventListener("pointermove",e=>{
  const prev=pointers.get(e.pointerId);
  if(!prev){
    if(e.pointerType==="mouse"&&performance.now()-lastHover>70){
      lastHover=performance.now();
      const r=canvas.getBoundingClientRect();
      let id=pick(e.clientX-r.left,e.clientY-r.top,4);
      canvas.classList.toggle("over",id!==null);
      if(mode==="quiz"||id===byKey.cytoplasm.id) id=null;
      if(id!==hovered){hovered=id;dirty=true;}
    }
    return;
  }
  pointers.set(e.pointerId,[e.clientX,e.clientY]);
  if(pointers.size===1){
    if(downAt&&Math.hypot(e.clientX-downAt.x,e.clientY-downAt.y)>(downAt.touch?10:5)) downAt.far=true;
    if(downAt&&downAt.far){
      canvas.classList.add("dragging");hovered=null;
      rotate((e.clientX-prev[0])*.0065,(e.clientY-prev[1])*.0065);
    }
  }else if(pointers.size===2){
    const [a,b]=[...pointers.values()], d=Math.hypot(a[0]-b[0],a[1]-b[1]);
    if(pinch&&d) zoomBy(pinch/d);
    pinch=d;
  }
});
function up(e){
  if(!pointers.delete(e.pointerId)) return;
  pinch=0;
  if(pointers.size) return;
  canvas.classList.remove("dragging");
  if(e.type==="pointerup"&&downAt&&!downAt.far&&performance.now()-downAt.t<700){
    const r=canvas.getBoundingClientRect();
    updateCamera();
    const id=pick(e.clientX-r.left,e.clientY-r.top,downAt.touch?18:8);
    if(id!==null){
      if(mode==="quiz") answer(id);
      else openPart(id,inTour);
    }
  }
  downAt=null;
}
canvas.addEventListener("pointerup",up);
canvas.addEventListener("pointercancel",up);
canvas.addEventListener("pointerleave",()=>{if(hovered!==null){hovered=null;dirty=true;}});
canvas.addEventListener("wheel",e=>{e.preventDefault();zoomBy(Math.exp(clamp(e.deltaY*(e.deltaMode?30:1),-200,200)*.0014));},{passive:false});
canvas.addEventListener("keydown",e=>{
  const k=e.key;
  if(k==="ArrowLeft") rotate(.12,0);
  else if(k==="ArrowRight") rotate(-.12,0);
  else if(k==="ArrowUp") rotate(0,.1);
  else if(k==="ArrowDown") rotate(0,-.1);
  else if(k==="+"||k==="=") zoomBy(.85);
  else if(k==="-"||k==="_") zoomBy(1.18);
  else if(k==="["||k==="]"){sliceAnim++;setSliderValue(+slider.value+(k==="]"?5:-5));}
  else if(k==="0") resetView();
  else return;
  e.preventDefault();
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mode!=="home") goHome();});

/* ---------- start ---------- */
function noWebGL(){
  $("hint").textContent=L("Máy này không vẽ được mô hình 3D. Phần tham quan vẫn đọc được.","This browser can’t draw the 3D model. The tour still works.");
  $("tools").hidden=true;$("quizgo").hidden=true;
  gl=null;
}
readTheme();
if(initGL()){
  items.forEach(upload);
  setSlice(+slider.value);
  moveVesicles(3);
  resize();
  requestAnimationFrame(frame);
}else{noWebGL();cut.cell=1;}
if(window.ResizeObserver) new ResizeObserver(resize).observe(canvas); else window.addEventListener("resize",resize);
new MutationObserver(readTheme).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
if(window.matchMedia){const m=matchMedia("(prefers-color-scheme: dark)");if(m.addEventListener) m.addEventListener("change",readTheme);}
canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();$("hint").textContent=L("Hình 3D tạm dừng, sẽ trở lại ngay.","The 3D view paused.");});
canvas.addEventListener("webglcontextrestored",()=>{
  meshes.clear();items.forEach(it=>{it.mesh=null;});pickW=pickH=0;
  if(initGL()){items.forEach(upload);resize();$("hint").textContent=L("Kéo để xoay. Chạm vào một phần.","Drag to turn. Tap any part.");}
});
})();

if(window.G9KChip) G9KChip.draw(document.getElementById("chipHome"),"wave");
if(window.G9K) G9K.ready();
