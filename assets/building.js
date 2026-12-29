/* building model: nine stages, each part = {mesh, stage, order, how} */
(()=>{const C={conc:0xb9bfbd,block:0xa9a49a,plaster:0xf3ece0,glass:0x2f6f78,trim:0xffffff,wood:0x7a4526,sand:0xe4d8c3,green:0x4f7a4a,trunk:0x8b6b4a,stone:0xd6c7ab,hot:0xc9702f};
const r=new THREE.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,alpha:true,preserveDrawingBuffer:false});r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.setPixelRatio(1);r.toneMapping=THREE.NoToneMapping;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(24,1,1,300),G=new THREE.Group();sc.add(G);sc.add(new THREE.HemisphereLight(0xffffff,0xb7a789,1.75));const sun=new THREE.DirectionalLight(0xfff1dc,2.5);sun.position.set(16,26,20);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:80});sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;sc.add(sun);
const parts=[],W=15,D=10,FH=3.3,T=.28,B0=.5;
const add=(g,col,st,o,how,x,y,z,ry=0,extra={})=>{const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:col,roughness:.85,...extra.mat}));m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=!extra.ns;m.receiveShadow=true;G.add(m);parts.push({m,st,o,how,y,c:new THREE.Color(col),to:extra.to?new THREE.Color(extra.to):null,flat:extra.flat});return m};
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d).translate(0,h/2,0);
// 0 site and foundations
add(box(24,.3,19),C.sand,0,0,'grow',0,-.3,1.2,0,{flat:1});
const cx=[-7.2,-2.4,2.4,7.2],cz=[-4.7,0,4.7];let n=0;for(const x of cx)for(const z of cz)add(box(1.5,.35,1.5),C.conc,0,.15+.035*n++,'rise',x,0,z);
add(box(W+.5,.3,D+.5),C.conc,0,.62,'wide',0,.25,0);
// 1-3 frame
for(let f=0;f<3;f++){const y=B0+f*FH;n=0;for(const x of cx)for(const z of cz)add(box(.42,FH-.25,.42),C.conc,1+f,.03*n++,'rise',x,y,z);add(box(W+(f==2?.5:.2),.27,D+(f==2?.5:.2)),C.conc,1+f,.5,'wide',0,y+FH-.27,0)}
// wall bay with an opening
const bay=(w,h,o)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.closePath();if(o){const p=new THREE.Path(),a=o.w/2;if(o.arch){p.moveTo(-a,o.y);p.lineTo(a,o.y);p.lineTo(a,o.y+o.h-a);p.absarc(0,o.y+o.h-a,a,0,Math.PI,false);p.lineTo(-a,o.y)}else{p.moveTo(-a,o.y);p.lineTo(a,o.y);p.lineTo(a,o.y+o.h);p.lineTo(-a,o.y+o.h);p.lineTo(-a,o.y)}s.holes.push(p)}return new THREE.ExtrudeGeometry(s,{depth:T,bevelEnabled:false,curveSegments:20})};
const pane=o=>{const a=o.w/2,s=new THREE.Shape();s.moveTo(-a,0);s.lineTo(a,0);if(o.arch){s.lineTo(a,o.h-a);s.absarc(0,o.h-a,a,0,Math.PI,false)}else{s.lineTo(a,o.h);s.lineTo(-a,o.h)}s.lineTo(-a,0);return new THREE.ShapeGeometry(s,20)};
const glass=[];
const face=(len,bays,place,front)=>{for(let f=0;f<3;f++)for(let i=0;i<bays;i++){const w=len/bays,u=-len/2+w*(i+.5),door=front&&f==0&&i==1,ar=f==0,o=door?{w:2.7,h:2.75,y:0,arch:1}:ar?{w:1.9,h:2.35,y:.45,arch:1}:{w:front?2.3:1.7,h:1.75,y:.8},h=FH-.27,k=.1*f+.03*i,y=B0+f*FH,[x,z,ry]=place(u,0),[gx,gz]=place(u,.1);
 add(bay(w,h,o),C.block,4,k,'rise',x,y,z,ry,{to:C.plaster});
 if(!door){const g=add(pane(o),C.glass,5,k,'pop',gx,y+o.y,gz,ry,{ns:1,mat:{roughness:.15,metalness:.25,side:THREE.DoubleSide}});glass.push(g);const fr=(w1,h1,dx,dy)=>{const[a,b]=place(u+dx,.17);add(new THREE.BoxGeometry(w1,h1,.09).translate(0,h1/2,0),C.trim,5,k+.08,'pop',a,y+o.y+dy,b,ry,{ns:1})};fr(.08,o.h,0,0);fr(o.w,.08,0,ar?o.h-o.w/2:o.h*.62);if(!ar){fr(o.w+.3,.14,0,-.14);fr(o.w+.3,.14,0,o.h)}}
 if(front&&f>0&&i==1){const[a,b]=place(u,.28);add(box(3.6,.16,1.5),C.trim,7,.1+f*.1,'pop',a,y+.05,b+.75);for(let q=-8;q<=8;q++)add(box(.05,.85,.05),C.wood,7,.2+f*.1+q*.004,'rise',a+q*.215,y+.2,b+1.42,0,{ns:1});for(const s of[-1,1])for(let q=1;q<6;q++)add(box(.05,.85,.05),C.wood,7,.24+f*.1,'rise',a+s*1.72,y+.2,b+q*.235,0,{ns:1});add(box(3.6,.09,.1),C.wood,7,.32+f*.1,'pop',a,y+1.05,b+1.42)}}};
face(W,3,(u,d)=>[u,D/2-T+.02+d,0],1);face(W,3,(u,d)=>[u,-D/2+T-.02-d,Math.PI]);face(D,2,(u,d)=>[W/2-T+.02+d,-u,Math.PI/2]);face(D,2,(u,d)=>[-W/2+T-.02-d,u,-Math.PI/2]);
// 6 finish: string courses, crenellated parapet, stair tower
const top=B0+3*FH;for(let f=1;f<3;f++)add(box(W+.36,.2,D+.36),C.trim,6,.1*f,'wide',0,B0+f*FH-.2,0);
for(const[w,d,x,z]of[[W+.5,.28,0,D/2+.1],[W+.5,.28,0,-D/2-.1],[.28,D+.5,W/2+.1,0],[.28,D+.5,-W/2-.1,0]])add(box(w,.65,d),C.plaster,6,.3,'rise',x,top,z);
n=0;for(let i=0;i<13;i++)for(const z of[D/2+.1,-D/2-.1])add(box(.62,.4,.28),C.plaster,6,.45+.012*n++,'rise',-W/2+.1+i*(W-.2)/12,top+.65,z);for(let i=1;i<9;i++)for(const x of[W/2+.1,-W/2-.1])add(box(.28,.4,.62),C.plaster,6,.45+.012*n++,'rise',x,top+.65,-D/2-.1+i*(D+.2)/9);
add(box(4,2.5,3.6),C.plaster,6,.35,'rise',-3.6,top,-2.2);add(box(4.3,.2,3.9),C.trim,6,.6,'wide',-3.6,top+2.5,-2.2);
// 7 entrance
const dz=D/2-.12;add(pane({w:2.7,h:2.75,arch:1}),C.wood,7,.05,'pop',0,B0,dz,0,{ns:1,mat:{side:THREE.DoubleSide}});add(box(.05,2.7,.05),0x4c2914,7,.1,'rise',0,B0,dz+.05,0,{ns:1});for(const x of[-.3,.3])add(new THREE.SphereGeometry(.07,12,8),0xd9b36c,7,.3,'pop',x,B0+1.2,dz+.08);
for(let i=0;i<3;i++)add(box(4.6-i*.3,.165,.5),C.stone,7,.1*i,'rise',0,0,D/2+1.45-i*.45+0,0),parts.at(-1).m.scale.y=1,parts.at(-1).sy=i+1;
// 8 site works
add(box(3.2,.04,4),C.stone,8,0,'wide',0,0,D/2+3.6);
for(const s of[-1,1]){add(box(8,.95,.3),C.plaster,8,.1,'rise',s*7.7,0,10.3);for(const x of[3.7,11.7])add(box(.6,1.4,.6),C.trim,8,.2,'rise',s*x,0,10.3);add(box(.3,.95,18.6),C.plaster,8,.1,'rise',s*11.7,0,1.2);add(box(6,.1,2.6),C.green,8,.15,'wide',s*6.6,0,8,0,{flat:1});for(let i=0;i<4;i++)add(new THREE.SphereGeometry(.5,14,10).translate(0,.35,0),C.green,8,.25+i*.05,'pop',s*(4.4+i*1.5),0,7.3)}
const palm=(x,z,h,o)=>{add(new THREE.CylinderGeometry(.14,.24,h,10).translate(0,h/2,0),C.trunk,8,o,'rise',x,0,z);for(let i=0;i<11;i++){const L=2.3,P=[],I=[],N=8,a=i/11*Math.PI*2;for(let j=0;j<=N;j++){const t=j/N,d=L*t,y=.75*Math.sin(t*2.1)-1.5*t*t,w=.34*Math.sin(Math.PI*Math.min(1,t*.9+.08));for(const s of[-1,0,1])P.push(d,y-(s?.14:0),s*w)}for(let j=0;j<N;j++)for(const k of[0,1]){const q=j*3+k;I.push(q,q+1,q+3,q+1,q+4,q+3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();add(g,i%2?C.green:0x5f8c55,8,o+.15+i*.01,'pop',x,h,z,a,{mat:{side:THREE.DoubleSide}})}};
palm(-9.6,7.6,5.6,.2);palm(9.8,7.9,4.6,.3);palm(9.9,-3,5.2,.35);palm(-9.8,-1.5,4.4,.4);
const LM=new THREE.LineBasicMaterial({color:0x12403f,transparent:true,opacity:.6}),LG=new THREE.Group();sc.add(LG);
for(const p of parts){if(p.st===8||p.flat)continue;if(p.st===5&&p.m.geometry.type==='BoxGeometry')continue;const l=new THREE.LineSegments(new THREE.EdgesGeometry(p.m.geometry,35),LM);l.position.copy(p.m.position);l.rotation.copy(p.m.rotation);if(p.sy)l.scale.y=p.sy;l.frustumCulled=false;LG.add(l);p.l=l}
const hot=new THREE.Color(C.hot),lit=new THREE.Color(0xffc56b),cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-cl(x),3),bk=x=>{x=cl(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
/* prog[i] 0..1 for each stage, tint = show new parts in the accent first, glow = lights on */
let LW=0,LH=0;window.build=(prog,ang,o)=>{if(o.w!==LW||o.h!==LH){r.setSize(LW=o.w,LH=o.h,false)}LG.visible=(o.ghost||0)>0;if(LG.visible){LM.opacity=o.ghost*.6;LM.color.set(o.line||0x12403f);const gp=o.gp??1;for(const p of parts)if(p.l){p.l.visible=gp*9.2>p.st+p.o*.75}}cam.aspect=o.w/o.h;const R=o.dist||62;cam.position.set(Math.sin(ang)*R,o.up||19,Math.cos(ang)*R);cam.lookAt(0,o.look??5.2,0);cam.updateProjectionMatrix();sun.position.set(Math.sin(ang+.75)*24,25,Math.cos(ang+.75)*24);
 for(const p of parts){const q=(prog[p.st]-p.o*.75/1.0)/.3,e=eo(q),m=p.m;m.visible=q>0;if(!m.visible)continue;const sy=p.sy||1;if(p.how==='rise')m.scale.set(1,Math.max(.001,e)*sy,1);else if(p.how==='wide'){m.scale.set(Math.max(.001,e),1,Math.max(.001,e))}else if(p.how==='grow')m.scale.set(Math.max(.001,e),1,Math.max(.001,e));else{const s=Math.max(.001,bk(q));m.scale.set(s,s,s)}
  const base=p.c.clone();if(p.to)base.lerp(p.to,cl(prog[6]*1.3-.1));if(o.tint&&!p.flat)base.lerp(hot,.8*(1-cl((prog[p.st]-.72)/.28)));m.material.color.copy(base)}
 for(const g of glass){g.material.emissive.copy(lit);g.material.emissiveIntensity=(o.glow||0)*.55}
 r.render(sc,cam)}})();
