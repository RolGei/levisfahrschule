const T=window.__T; const PI=Math.PI;const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;const std=o=>new T.MeshStandardMaterial({vertexColors:true,roughness:.9,...o});
const NOISE=`float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;
const figM=(()=>{const m=std({roughness:.8});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aK;varying vec2 vK;varying vec3 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvK=aK;vB=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vK;varying vec3 vB;'+NOISE).replace('#include <color_fragment>',`#include <color_fragment>
 {float k=floor(vK.y+.5),n=ns(vB.xy*26.+vB.z*19.)*.6+ns(vB.zy*70.+vB.x*40.)*.4;float a=atan(vB.x,vB.z);
 if(k==1.)diffuseColor.rgb*=mix(.84,1.1,n);else if(k==2.)diffuseColor.rgb*=.84+.2*smoothstep(-.6,.6,sin(a*46.));else if(k==4.)diffuseColor.rgb*=mix(.74,1.2,n)*(.95+.07*sin((vB.x+vB.y*1.4)*1500.));else if(k==5.)diffuseColor.rgb*=.78+.36*smoothstep(.2,.8,ns(vec2(a*13.,vB.y*9.+vB.x*8.)));
 else if(k==3.){float c=exp(-(pow(abs(vB.x)-.079,2.)+pow(vB.y-1.597,2.))/.0008)*step(.02,vB.z)+exp(-(vB.x*vB.x+pow(vB.y-1.6,2.))/.0004)*step(.13,vB.z)*.7;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.08,.62,.55),clamp(c,0.,1.)*.55);}}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=vK.x;')};return m})();
const ax=new T.Vector3(),L1=.4005,L2=.4006;
function animate(f,v,dt,turn=0,contact=null){const sp=Math.abs(v),e=1-Math.exp(-dt*8);f.t+=dt;f.amt=lerp(f.amt,clamp(sp/1.1,0,1),e);f.run=lerp(f.run,clamp((sp-2.1)/1.6,0,1),e);const r=f.run,a=f.amt,B=f.B,fr=lerp(lerp(.55,.95,clamp(sp/1.5,0,1)),1.42,r),duty=lerp(.6,.32,r);f.ph=(f.ph+Math.sign(v)*fr*dt*(sp>.05?1:0)+1)%1;
  const ph=f.ph*2*PI,range=Math.min(.98,sp/fr*duty),br=Math.sin(f.t*1.9);
  const bob=a*lerp(.016*Math.cos(2*ph+.4),.045*Math.cos(2*ph-1.1),r)-a*lerp(.03,.07,r);B.hips.position.y=.92+bob-(f.sitting?.015:0);f.sitting=false;B.hips.rotation.set(a*r*.1,a*.1*Math.sin(ph),a*lerp(.035,.02,r)*Math.sin(ph)+(1-a)*.02);B.hips.position.x=(1-a)*.012;
  for(const s of['L','R']){const u=(f.ph+(s==='L'?0:.5))%1;let z,y,p;if(u<duty){const t=u/duty;z=range*(.5-t);y=.1+Math.max(0,t-.62)**2*lerp(.55,.9,r);p=lerp(-.3*(1-r),0,clamp(t*5,0,1))+Math.max(0,t-.6)*lerp(1.5,2.1,r)}else{const t=(u-duty)/(1-duty),q=t*t*(3-2*t);z=range*(-.5+q);y=.1+Math.sin(Math.PI*Math.pow(t,.75))*lerp(.085,.3,r)+(1-t)**3*lerp(.08,.13,r);p=lerp(lerp(.6,.84,r),-.3*(1-r),clamp(t*1.25,0,1))}
    z*=a;y=lerp(.1,y,a);p*=a;if(contact){const [dy,tan]=contact(z,s);y+=clamp(dy,-.19,.25);p-=Math.atan(tan);}const hy=.9+bob,dx=z,dy=hy-y,D=Math.min(Math.hypot(dx,dy),L1+L2-.002),k=Math.acos(clamp((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1)),th=Math.atan2(dx,dy),al=Math.acos(clamp((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),hx=B.hips.rotation.x;
    const A=-(th+al),K=PI-k;B['thigh'+s].rotation.set(A-hx,-B.hips.rotation.y,-B.hips.rotation.z+(1-a)*(s==='L'?.05:-.05));B['shin'+s].rotation.x=K;B['foot'+s].rotation.set(p-(A+K),(1-a)*(s==='L'?.16:-.16),0);
    const sg=s==='L'?1:-1,sw=Math.sin(ph+(s==='L'?.35:PI+.35)),arm=B['arm'+s];arm.rotation.set(a*(sw*lerp(.42,.78,r)+r*.12),0,-sg*(lerp(.5,.42,r)+(1-a)*(.02+.012*br)));const fl=lerp(lerp(.16,.3-.16*sw,a),1.62-.22*sw,r);ax.set(-.766,-sg*.643,0);B['fore'+s].quaternion.setFromAxisAngle(ax,fl);B['hand'+s].quaternion.setFromAxisAngle(ax,.12+r*.15)}
  B.spine.rotation.set(a*lerp(.03,.1,r),-a*lerp(.1,.13,r)*Math.sin(ph),-B.hips.rotation.z*.7-turn*.05*a);B.chest.rotation.set((1-a)*.012*br+a*r*.05,-a*lerp(.08,.16,r)*Math.sin(ph),-turn*.06*a);
  const lk=(1-a)*(Math.sin(f.t*.43)*.3+Math.sin(f.t*.27)*.18);B.neck.rotation.set(-a*r*.12,a*.06*Math.sin(ph)+lk*.4,0);B.head.rotation.set(-a*r*.09+(1-a)*.03*Math.sin(f.t*.6),a*.05*Math.sin(ph)+lk*.6-turn*.25*a,(1-a)*.03*Math.sin(f.t*.5));
  f.blink-=dt;if(f.blink<-.15)f.blink=1.8+Math.random()*3;const c=f.blink<0?Math.sin(-f.blink/.15*PI):0;for(const l of f.lids)l.rotation.x=lerp(-.62,1.15,c)}

// Visual pose for the real Pub seat. Existing seat position, camera, release and ordering are unchanged.
function sit(f,seatH,dt){
 const B=f.B;f.t+=dt;f.amt=0;f.run=0;B.hips.position.set(0,seatH+.09,0);B.hips.rotation.set(.055,0,0);
 B.spine.rotation.set(-.08,0,0);B.chest.rotation.set(.038,0,Math.sin(f.t*1.6)*.008);B.neck.rotation.set(-.02,0,0);B.head.rotation.set(.015,.10*Math.sin(f.t*.68),.01);
 for(const s of ['L','R']){const sign=s==='L'?1:-1;
  B['thigh'+s].rotation.set(-1.36,sign*.08,sign*.05);B['shin'+s].rotation.set(1.39,0,0);B['foot'+s].rotation.set(-.085,0,0);
  B['arm'+s].rotation.set(-.31,0,-sign*.50);ax.set(-.766,-sign*.643,0);B['fore'+s].quaternion.setFromAxisAngle(ax,.69);B['hand'+s].quaternion.setFromAxisAngle(ax,.10);
 }
}

// Only the bundled GTB renderer is used in the client. These small rig adapters use its own classes.
class GTBBone extends T.Group{constructor(){super();this.isBone=true;this.type='Bone';}}
class GTBSkin{
 constructor(bones,inverses){this.bones=bones;this.boneInverses=inverses;this.boneMatrices=new Float32Array(bones.length*16);this.boneTexture=null;this.tmp=new T.Matrix4();}
 update(){for(let i=0;i<this.bones.length;i++)this.tmp.multiplyMatrices(this.bones[i].matrixWorld,this.boneInverses[i]).toArray(this.boneMatrices,i*16);if(this.boneTexture)this.boneTexture.needsUpdate=true;}
 computeBoneTexture(){const size=Math.max(4,Math.ceil(Math.sqrt(4*this.bones.length)/4)*4),data=new Float32Array(size*size*4);data.set(this.boneMatrices);this.boneMatrices=data;this.boneTexture=new T.DataTexture(data,size,size,T.RGBAFormat,T.FloatType);this.boneTexture.needsUpdate=true;return this;}
}
class GTBRig extends T.Mesh{
 constructor(g,m){super(g,m);this.isSkinnedMesh=true;this.type='SkinnedMesh';this.bindMatrix=new T.Matrix4();this.bindMatrixInverse=new T.Matrix4();this.frustumCulled=false;}
 updateMatrixWorld(force){super.updateMatrixWorld(force);this.bindMatrixInverse.copy(this.matrixWorld).invert();}
}
const files=new Map,decoded=new WeakMap;
function meshData(a,d,blob,tag){
 const types={5120:Int8Array,5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sizes={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},access=d.accessors[a],v=d.bufferViews[access.bufferView],Type=types[access.componentType],n=sizes[access.type],stride=v.byteStride||n*Type.BYTES_PER_ELEMENT;
 const offs=(v.byteOffset||0)+(access.byteOffset||0),width=Type.BYTES_PER_ELEMENT,raw=new Type(blob,offs,(stride/width)*(access.count-1)+n);let packed=raw;
 if(stride!==n*width){packed=new Type(access.count*n);for(let i=0,step=stride/width;i<access.count;i++)packed.set(raw.subarray(i*step,i*step+n),i*n);}
 return new T.BufferAttribute(packed,n,!!access.normalized);
}
function parseGlb(bytes){
 const v=new DataView(bytes);if(v.byteLength<28||v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2||v.getUint32(8,true)!==v.byteLength||v.getUint32(16,true)!==0x4e4f534a)throw Error('Invalid GTB GLB');
 const size=v.getUint32(12,true),bin=20+size;if(bin+8>v.byteLength||v.getUint32(bin+4,true)!==0x004e4942||bin+8+v.getUint32(bin,true)!==v.byteLength)throw Error('Invalid GTB GLB chunk');
 return [JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,size))),bytes.slice(bin+8)];
}
async function download(name){
 const root=new URL(`./figuren-v2-3/${name}.glb`,import.meta.url);let bytes;
 if('DecompressionStream' in globalThis){
  const r=await fetch(root.href+'.gz');if(!r.ok)throw Error('GTB Figur '+r.status);bytes=await r.arrayBuffer();const v=new Uint8Array(bytes,0,Math.min(2,bytes.byteLength));
  if(v[0]===31&&v[1]===139)bytes=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 }else{const r=await fetch(root);if(!r.ok)throw Error('GTB Figur '+r.status);bytes=await r.arrayBuffer();}
 return parseGlb(bytes);
}
const gltfAttr={POSITION:'position',NORMAL:'normal',COLOR_0:'color',JOINTS_0:'skinIndex',WEIGHTS_0:'skinWeight',_AK:'aK'};
async function load(name){
 if(!/^(nino|lena|waechter|passant-[123]|schueler-[123])$/.test(name))throw Error('GTB Figurenname');
 if(!files.has(name)){const p=download(name);p.catch(()=>files.delete(name));files.set(name,p);}
 const [d,b]=await files.get(name),boneIds=new Set(d.skins.flatMap(s=>s.joints)),B={},lids=[];
 let geo=decoded.get(d);if(!geo){ const mat=d.materials.map(m=>{if(m.name==='GTB Mix body')return figM;const p=m.pbrMetallicRoughness,[r,g,b]=p.baseColorFactor,color=new T.Color().setRGB(r,g,b);return m.extensions?.KHR_materials_unlit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:p.roughnessFactor});});
 geo=d.meshes.map(m=>{const p=m.primitives[0],g=new T.BufferGeometry();for(const [tag,a] of Object.entries(p.attributes))g.setAttribute(gltfAttr[tag],meshData(a,d,b,tag));if(p.indices!==undefined)g.setIndex(meshData(p.indices,d,b));return [g,mat[p.material]];});
decoded.set(d,geo);}
 let mesh;const objs=d.nodes.map((n,i)=>{let o;if(n.mesh!==undefined){const args=geo[n.mesh];o=n.skin===undefined?new T.Mesh(...args):mesh=new GTBRig(...args);o.castShadow=o.receiveShadow=n.skin!==undefined;}
  else if(boneIds.has(i))o=B[n.name]=new GTBBone();else o=new T.Group();
  if(n.translation)o.position.fromArray(n.translation);if(n.rotation)o.quaternion.fromArray(n.rotation);if(n.scale)o.scale.fromArray(n.scale);o.name=n.name;if(n.name?.startsWith('lid'))lids.push(o);return o;});
 d.nodes.forEach((n,i)=>{for(const id of n.children||[])objs[i].add(objs[id]);if(n.skin!==undefined){const s=d.skins[n.skin],values=meshData(s.inverseBindMatrices,d,b).array,I=s.joints.map((_,j)=>new T.Matrix4().fromArray(values,j*16));objs[i].skeleton=new GTBSkin(s.joints.map(k=>objs[k]),I);}});
 const root=objs[d.scenes[d.scene].nodes[0]];root.name='Mix '+name;const lamp=objs.find(o=>o.name==='laterne'),staff=objs.find(o=>o.name==='hellebarde');const zig=objs.find(o=>o.name==='zigarette');return {root,B,mesh,lids,lamp,staff,zig,ph:Math.random(),run:0,amt:0,blink:2,t:Math.random()*9};
}

// Wächter: nach animate() oder sit() aufrufen. Hält Laterne und Hellebarde aufrecht, egal wie der Arm schwingt.
function haltung(f,sitzt=false){for(const n of [f.lamp,f.staff])if(n){const q=n.parent.quaternion.clone();for(let o=n.parent.parent;o&&o!==f.root;o=o.parent)q.premultiply(o.quaternion);const lamp=n===f.lamp,sw=Math.sin(f.ph*2*PI);n.rotation.set(lamp?-.13*sw*f.amt:.17+.04*f.run,0,lamp?.02*Math.sin(f.t*1.3):.1);n.quaternion.premultiply(q.invert());if(!lamp)n.visible=!sitzt;}}

// Sandbänkli: Haltungen der drei Schüler. i = 0 bis 2, nah = 0 (unbeobachtet) bis 1 (Spieler steht davor)
function schueler(f,i,dt,nah=0){
 animate(f,0,dt);const B=f.B,t=f.t,mix=(a,b)=>a+(b-a)*nah,arm=(s,x,y,z,bend,tw=0)=>{const g=s==='L'?1:-1;B['arm'+s].rotation.set(x,y*g,-g*z);ax.set(-.766,-g*.643,tw*g).normalize();B['fore'+s].quaternion.setFromAxisAngle(ax,bend);};
 if(f.zig)f.zig.visible=nah<.4;
 if(i===0){const zug=Math.max(0,Math.sin(t*.55))**6;arm('R',mix(-.25-.5*zug,.42),mix(-.1,.25),mix(.42,.5),mix(.95+1.35*zug,.9),0);arm('L',-.02,0,.5,.25);B.spine.rotation.x+=.03;B.head.rotation.set(mix(.05,-.05),mix(.18,0)*(1-zug),0);}
 if(i===1){arm('L',mix(-.5,-.08),-.15,.42,mix(1.55,.35));arm('R',mix(-.5,-.75),-.15,mix(.42,-.35),mix(1.5,1.35+.22*Math.sin(t*9)));B.head.rotation.set(mix(.34,-.04),mix(.05*Math.sin(t*.7),0),0);B.neck.rotation.x=mix(.12,0);}
 if(i===2){arm('R',mix(-1.35,.0),mix(-.25,0),mix(.12,.5),mix(1.75,.42));arm('L',.05,0,.48,.35);B.head.rotation.set(-.02,mix(.75*Math.sin(t*.5),0),0);B.chest.rotation.y=mix(.22*Math.sin(t*.5),0);}
}

export {load,animate,sit,haltung,schueler};
