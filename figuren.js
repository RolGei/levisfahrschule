// Figuren aus GTB: Laden, Umfärben für Nora und Milo, Gang, Gruss und Schatten.
import * as T from './three-0.160.1.js';
window.__T=T;const A=await import('./figuren-runtime-v2-3.js');
const lerp=(a,b,t)=>a+(b-a)*t,ax=new T.Vector3();
const fleck=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,31);r.addColorStop(0,'#101a2c88');r.addColorStop(.55,'#101a2c44');r.addColorStop(1,'#101a2c00');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false});})();
// Stoffarten in den GTB-Figuren: 1 Jacke, 2 Strick, 3 Haut, 4 Hose, 5 Haar
function faerben(f,wahl,weg){
 const g0=f.mesh.geometry,p=g0.attributes.position,K=g0.attributes.aK,C=g0.attributes.color,n=p.count,farbe=new Float32Array(n*3);
 for(let i=0;i<n;i++){const alt=[C.getX(i),C.getY(i),C.getZ(i)];farbe.set(wahl(Math.round(K.getY(i)),p.getX(i),p.getY(i),p.getZ(i),alt)||alt,i*3);}
 const g=new T.BufferGeometry();for(const [k,a] of Object.entries(g0.attributes))g.setAttribute(k,a);g.setAttribute('color',new T.BufferAttribute(farbe,3));
 const I=[],ix=g0.index;for(let t=0;t<ix.count;t+=3){const v=[ix.getX(t),ix.getX(t+1),ix.getX(t+2)];if(!weg||!v.every(i=>weg(Math.round(K.getY(i)),p.getY(i),p.getZ(i))))I.push(...v);}
 g.setIndex(I);g.computeBoundingSphere();f.mesh.geometry=g;
}
const lin=h=>{const c=new T.Color(h);return [c.r,c.g,c.b];};
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.8,...o});
// Teil an einen Knochen hängen, Lage in Netzkoordinaten (vorn ist +z, die Figur selbst schaut nach -z)
function an(f,knochen,innen){const teil=new T.Group();teil.add(innen);innen.rotation.y=Math.PI;f.root.updateMatrixWorld(true);const m=new T.Matrix4().copy(f.B[knochen].matrixWorld).invert().multiply(f.root.matrixWorld);teil.applyMatrix4(m);f.B[knochen].add(teil);}
function milo(f){
 const jacke=lin('#27406f'),hose=lin('#1d2740'),kragen=lin('#eef0f2'),haar=lin('#4b3a2e');
 faerben(f,(k,x,y,z,a)=>k===1?jacke:k===4?hose:k===5?haar:k===2?(y>1.25?kragen:jacke):null,(k,y,z)=>k===2&&y>1.68||k===5&&(y>1.745||y>1.695&&z>.085));
 const kappe=new T.Group(),blau=std('#22365f'),rot=std('#b5323a'),gold=std('#d8b25a',{metalness:.4,roughness:.4}),schwarz=std('#141824',{roughness:.35});
 const teil=(g,m,x,y,z,sx=1,sy=1,sz=1,rx=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.x=rx;o.castShadow=true;kappe.add(o);};
 teil(new T.CylinderGeometry(.135,.128,.062,28),rot,0,1.755,.0,1,1,1.06);teil(new T.CylinderGeometry(.176,.137,.052,28),blau,0,1.81,.006,1,1,1.05,.06);teil(new T.SphereGeometry(.174,24,10,0,7,0,1.57),blau,0,1.834,.008,1,.16,1.05,.06);
 teil(new T.CylinderGeometry(.13,.145,.014,24,1,false,-1.15,2.3),schwarz,0,1.728,.045,1,1,1,.24);teil(new T.SphereGeometry(.017,10,8),gold,0,1.757,.138);
 an(f,'head',kappe);
 const krawatte=new T.Group(),k=new T.Mesh(new T.CylinderGeometry(.012,.026,.2,4),rot);k.position.set(0,1.27,.142);k.rotation.set(-.08,.785,0);krawatte.add(k);an(f,'chest',krawatte);
}
function koch(f){const w=std('#fbfaf5',{roughness:.95}),h=new T.Group(),m=(g,x,y,z,a=1,b=1,c=1)=>{const o=new T.Mesh(g,w);o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=true;h.add(o);};m(new T.CylinderGeometry(.138,.13,.12,28),0,1.785,0,1,1,1.06);for(let i=0;i<7;i++){const a=i*.9;m(new T.SphereGeometry(.085,14,10),Math.cos(a)*.09,1.88,Math.sin(a)*.09);}m(new T.SphereGeometry(.13,18,12),0,1.9,0,1,.7,1);an(f,'head',h);}
function schuerze(f,farbe){const tuch=new T.Mesh(new T.CylinderGeometry(.172,.205,.4,20,4,true,-1.05,2.1),std(farbe,{side:T.DoubleSide,roughness:.95}));tuch.position.set(0,.86,-.012);tuch.scale.z=.93;const s=new T.Group();s.add(tuch);an(f,'hips',s);}
function nora(f){
 const jacke=lin('#2f8580'),pulli=lin('#f1e6cf'),hose=lin('#3d485d');
 faerben(f,(k)=>k===1?jacke:k===2?pulli:k===4?hose:null);
 // Schürze: gewölbtes Tuch über dem Bauch bis zu den Oberschenkeln
 const g=new T.CylinderGeometry(.172,.205,.4,20,4,true,-1.05,2.1),tuch=new T.Mesh(g,std('#ecdfc4',{side:T.DoubleSide,roughness:.95}));tuch.position.set(0,.86,-.012);tuch.scale.z=.93;tuch.castShadow=true;
 const band=new T.Mesh(new T.CylinderGeometry(.176,.176,.035,24,1,true),std('#c9583f',{side:T.DoubleSide}));band.position.set(0,1.055,-.012);band.scale.z=.93;const s=new T.Group();s.add(tuch,band);an(f,'hips',s);
}
// Für Nebenfiguren: nahe Punkte zusammenfassen, das spart etwa drei Viertel der Dreiecke. Gesicht bleibt feiner.
const leicht=new Map();
function leichter(f,name){
 if(leicht.has(name)){f.mesh.geometry=leicht.get(name);return;}
 const g0=f.mesh.geometry,p=g0.attributes.position,K=g0.attributes.aK,ix=g0.index,ort=new Map(),neu=new Uint32Array(p.count),wahl=[];
 for(let i=0;i<p.count;i++){const y=p.getY(i),c=y>1.5?.0105:.021,s=[p.getX(i)/c,y/c,p.getZ(i)/c].map(Math.round).join()+'|'+Math.round(K.getY(i))+(y>1.5?'k':'');let j=ort.get(s);if(j===undefined){ort.set(s,j=wahl.length);wahl.push([]);}wahl[j].push(i);neu[i]=j;}
 const g=new T.BufferGeometry();for(const [k,a] of Object.entries(g0.attributes)){const mitteln=k==='position',q=mitteln||k==='normal'||k==='color'?new Float32Array(wahl.length*a.itemSize):new a.array.constructor(wahl.length*a.itemSize);
  wahl.forEach((L,j)=>{for(let c=0;c<a.itemSize;c++){if(q instanceof Float32Array&&(mitteln||k==='normal'||k==='color')){let m=0;for(const i of L)m+=a.getComponent(i,c);q[j*a.itemSize+c]=m/L.length;}else q[j*a.itemSize+c]=a.array[L[0]*a.itemSize+c];}});
  g.setAttribute(k,new T.BufferAttribute(q,a.itemSize,q instanceof Float32Array?false:a.normalized));}
 const I=[];for(let t=0;t<ix.count;t+=3){const a=neu[ix.getX(t)],b=neu[ix.getX(t+1)],c=neu[ix.getX(t+2)];if(a!==b&&b!==c&&a!==c)I.push(a,b,c);}
 g.setIndex(I);g.computeBoundingSphere();leicht.set(name,g);f.mesh.geometry=g;
}
export async function figur(name,rolle,neben=false){
 const f=await A.load(name);if(neben)leichter(f,name);if(rolle==='milo')milo(f);if(rolle==='nora')nora(f);if(rolle&&typeof rolle==='object'){const j=rolle.jacke&&lin(rolle.jacke),h=rolle.hose&&lin(rolle.hose),s=rolle.strick&&lin(rolle.strick);const a=rolle.haar&&lin(rolle.haar);faerben(f,(k,x,y)=>k===1?j:k===4?h:k===2?(y>1.68&&rolle.muetze?lin(rolle.muetze):s):k===5?a:null,rolle.koch||rolle.ohneMuetze?(k,y,z)=>k===2&&y>1.68||!!rolle.koch&&k===5&&(y>1.745||y>1.695&&z>.085):null);if(rolle.koch)koch(f);if(rolle.schuerze)schuerze(f,rolle.schuerze);}
 const g=new T.Group(),s=new T.Mesh(new T.PlaneGeometry(1,1),fleck);s.rotation.x=-Math.PI/2;s.position.y=.022;s.scale.set(.98,.98,1);g.add(f.root,s);A.animate(f,0,.016);
 return {g,f,gruss:0,gegruesst:false};
}
// v in Metern je Sekunde, rückwärts negativ. gruss 0 bis 1: Arm heben und winken
export function gehen(q,v,dt,kurve=0){
 const f=q.f;A.animate(f,v,dt,kurve);
 if(q.gruss>.001){const k=q.gruss,B=f.B,a=B.armR.rotation;a.x=lerp(a.x,-.25,k);a.y=lerp(a.y,0,k);a.z=lerp(a.z,-1.25,k);ax.set(-.766,.643,0).normalize();const w=new T.Quaternion().setFromAxisAngle(ax,.8+.36*Math.sin(f.t*9));B.foreR.quaternion.slerp(w,k);}
}
export function sitzen(q,h,dt){A.sit(q.f,h,dt);}
// Beim Reden: kleine Handbewegungen und Nicken
export function reden(q,t){const B=q.f.B,w=.5+.5*Math.sin(t*2.3);for(const s of ['L','R']){const g=s==='L'?1:-1;B['arm'+s].rotation.set(-.28-.16*(s==='R'?w:1-w),0,-g*.42);ax.set(-.766,-g*.643,0).normalize();B['fore'+s].quaternion.setFromAxisAngle(ax,1.05+.3*(s==='R'?w:1-w));}B.head.rotation.x+=.05*Math.sin(t*3.1);}
// Etwas vor sich her tragen, nach gehen() aufrufen
export function tragen(q,k=1){const B=q.f.B;for(const s of ['L','R']){const g=s==='L'?1:-1,a=B['arm'+s].rotation;a.set(lerp(a.x,-.62,k),0,lerp(a.z,-g*.52,k));ax.set(-.766,-g*.643,0).normalize();const w=new T.Quaternion().setFromAxisAngle(ax,1.12);B['fore'+s].quaternion.slerp(w,k);}}
export function freuen(q,t){const B=q.f.B,k=.5+.5*Math.sin(t*9);for(const s of ['L','R']){const g=s==='L'?1:-1;B['arm'+s].rotation.set(-.35,0,g*(.75+.25*k));ax.set(-.766,-g*.643,0).normalize();B['fore'+s].quaternion.setFromAxisAngle(ax,.85);}B.head.rotation.x-=.12;B.spine.rotation.z+=.05*Math.sin(t*4.5);}
export function abwinken(q,t){const B=q.f.B;B.head.rotation.y=.42*Math.sin(t*8);B.armR.rotation.set(-.95,0,.35);ax.set(-.766,.643,0).normalize();B.foreR.quaternion.setFromAxisAngle(ax,.9+.35*Math.sin(t*8));}
