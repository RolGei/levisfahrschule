// Bildausgabe mit Comic-Linien. Gemeinsame Technik mit GTB.
import * as T from './three-0.160.1.js';
export const clamp=T.MathUtils.clamp,lerp=(a,b,t)=>a+(b-a)*t,weich=t=>{t=clamp(t,0,1);return t*t*(3-2*t);},zz=n=>((Math.sin(n*91.7+3.1)*43758.5453)%1+1)%1;
export const drehe=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k,richtung=(dx,dz)=>Math.atan2(-dx,-dz);
export function bild(renderer){
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;
 let stufe=0,fest=false;{const m=/[?&]stufe=([0-3])/.exec(location.search);if(m){stufe=+m[1];fest=true;}}
 let rt=null,B=0,H=0;const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{bild:{value:null},tiefe:{value:null},px:{value:new T.Vector2()},nf:{value:new T.Vector2()},staerke:{value:.5},weit:{value:60}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 vUv;uniform sampler2D bild,tiefe;uniform vec2 px,nf;uniform float staerke,weit;
  // 1/z ist auf jeder ebenen Fläche linear, darum bleiben Böden und Wände frei von Linien
  float w(vec2 o){float d=texture2D(tiefe,vUv+o*px).x;return (nf.y-d*(nf.y-nf.x))/(nf.x*nf.y);}
  void main(){vec3 c=texture2D(bild,vUv).rgb;float m=w(vec2(0.)),z=1./m;
   float a=abs(w(vec2(1.,0.))+w(vec2(-1.,0.))-2.*m),b=abs(w(vec2(0.,1.))+w(vec2(0.,-1.))-2.*m),e=max(a,b)/m;
   e=smoothstep(.014,.05,e)*(1.-smoothstep(weit*.35,weit,z));c=mix(c,vec3(.012,.016,.04),e*staerke);
   // sanfter Schein um helle Lichter
   vec3 g=vec3(0.);for(int i=0;i<10;i++){float k=float(i)*2.4,r=1.5+float(i)*1.15;vec3 q=texture2D(bild,vUv+vec2(cos(k),sin(k))*r*px*1.7).rgb;g+=1.7*(1.-float(i)*.095)*q*smoothstep(1.0,1.7,dot(q,vec3(.3,.55,.15)));}
   c+=min(g*.018,vec3(.4));
   float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,1.1));gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));quad.frustumCulled=false;const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);qs.add(quad);const g=new T.Vector2();
 function gross(){renderer.getDrawingBufferSize(g);if(rt&&g.x===B&&g.y===H)return;B=g.x;H=g.y;rt?.depthTexture?.dispose();rt?.dispose();rt=new T.WebGLRenderTarget(B,H,{type:T.HalfFloatType,samples:stufe<2?4:0,depthTexture:new T.DepthTexture(B,H,T.UnsignedIntType)});quad.material.uniforms.bild.value=rt.texture;quad.material.uniforms.tiefe.value=rt.depthTexture;}
 let zeit=0,n=0,lahm=0,warten=4;
 function messen(dt){if(fest||document.hidden||dt>3){zeit=n=lahm=0;return;}if(warten>0){warten-=dt;return;}zeit+=dt;n++;if(dt>1/33)lahm++;if(zeit>2.5){if(lahm>n*.55&&stufe<3){stufe++;warten=2;B=0;}zeit=n=lahm=0;}}
 return {stufe:()=>stufe,messen,warte:s=>{warten=Math.max(warten,s);},dprGrenze:()=>[1.6,1.2,1.1,1][stufe],
  zeichne(s,c,o={}){renderer.toneMappingExposure=o.licht??1;renderer.shadowMap.autoUpdate=stufe<3;const u=quad.material.uniforms;if(stufe>2){renderer.setRenderTarget(null);renderer.render(s,c);return;}
   gross();const p=Math.max(1,Math.round(renderer.getPixelRatio()*.8));u.px.value.set(p/B,p/H);u.nf.value.set(c.near,c.far);u.weit.value=o.weit??70;u.staerke.value=o.linie??.5;renderer.setRenderTarget(rt);renderer.render(s,c);renderer.setRenderTarget(null);renderer.render(qs,qc);}};
}
export const leinwand=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep);}return t;};
export const scheinTex=leinwand(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,31);r.addColorStop(0,'#ffffff');r.addColorStop(.18,'#ffffff9a');r.addColorStop(.5,'#ffffff2c');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,64,64);});
export function schein(x,y,z,gr,farbe='#ffc67a',st=.75){const s=new T.Sprite(new T.SpriteMaterial({map:scheinTex,color:farbe,transparent:true,opacity:st,blending:T.AdditiveBlending,depthWrite:false}));s.position.set(x,y,z);s.scale.setScalar(gr);return s;}
