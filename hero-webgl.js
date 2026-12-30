// Optional WebGL enhancement. Canvas remains available until successful initialization.
(async()=>{
 const fallback=document.querySelector('#market-art');if(!fallback)return;
 let renderer,scene,camera,group,frame=0,observer,canvas,disposed=false;
 const listeners=new AbortController();
 function cleanup(){if(disposed)return;disposed=true;listeners.abort();cancelAnimationFrame(frame);observer?.disconnect();canvas?.remove();fallback.style.opacity='';delete fallback.dataset.webgl;const geometries=new Set(),materials=new Set();scene?.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of [].concat(o.material))materials.add(m)});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer?.dispose();fallback.dispatchEvent(new Event('pct-renderer-change'));}
 try{
 if(matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData || (navigator.deviceMemory||8)<=2)return;
 await new Promise(resolve=>{const watcher=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){watcher.disconnect();resolve()}});watcher.observe(fallback)});
 const T=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
 const mobile=matchMedia('(max-width:850px)'),lowMemory=(navigator.deviceMemory||8)<=4;
 renderer=new T.WebGLRenderer({alpha:true,antialias:!mobile.matches&&!lowMemory,powerPreference:'low-power'});
 canvas=renderer.domElement;canvas.setAttribute('aria-hidden','true');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 scene=new T.Scene();camera=new T.PerspectiveCamera(38,640/420,.1,100);group=new T.Group();scene.add(group);
 // Studio lighting: warm key, neutral fill and cool rim; no shadows or post-processing.
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 scene.add(new T.HemisphereLight(0xe7eaf2,0x252b35,.95));
 const key=new T.DirectionalLight(0xffe4bd,2.65);key.position.set(3,6,5);scene.add(key);
 const fill=new T.DirectionalLight(0xe0e9ff,1.05);fill.position.set(-5,2,4);scene.add(fill);
 const rim=new T.DirectionalLight(0xc0d4ff,1.35);rim.position.set(2,5,-6);scene.add(rim);
 // Satin champagne and graphite: opaque PBR, no environment textures or transmission pass.
 const gold=new T.MeshStandardMaterial({color:0xe5b86d,metalness:.38,roughness:.44});
 const slate=new T.MeshStandardMaterial({color:0x566171,metalness:.18,roughness:.49});
 const goldWick=new T.MeshStandardMaterial({color:0xf3d39b,metalness:.24,roughness:.42});
 const slateWick=new T.MeshStandardMaterial({color:0x9ba8ba,metalness:.12,roughness:.48});
 const values=[{o:4.1,p:7.5},{o:6.2,p:3.6},{o:3.1,p:5.9},{o:4.8,p:2.8},{o:1.7,p:4.1},{o:3.2,p:1.3},{o:.7,p:2.5},{o:1.8,p:.5}];
 const bodyGeometry=new T.BoxGeometry(1,1,1),wickGeometry=new T.CylinderGeometry(1,1,1,8);
 const pulse=(i,p)=>1.15+3.8*Math.exp(-Math.pow((p*7-i)/.65,2));const candles=[];values.forEach((v,i)=>{
  const candle=new T.Group();group.add(candle);
  const o=v.o,p=v.p,x=(i-3.5)*.92,m=p>=o?gold:slate;
  const low=Math.min(o,p)-(.12+(i%3)*.035),high=Math.max(o,p)+(.17+(i%4)*.035);
  const body=new T.Mesh(bodyGeometry,m);body.scale.set(.68,Math.max(.07,Math.abs(p-o)),.42);body.position.set(x,(p+o)/2,0);candle.add(body);
  const wick=new T.Mesh(wickGeometry,p>=o?goldWick:slateWick);wick.scale.set(.035,high-low,.035);wick.position.set(x,(high+low)/2,0);candle.add(wick);wick.position.y=body.position.y;candles.push({body,wick});
 });
 candles.forEach(({body,wick})=>{body.scale.y=4.95;wick.scale.y=5.45});const bounds=new T.Box3().setFromObject(group),sphere=bounds.getBoundingSphere(new T.Sphere());
 function fitDistance(aspect){const halfV=T.MathUtils.degToRad(camera.fov/2),halfH=Math.atan(Math.tan(halfV)*aspect);return sphere.radius/Math.sin(Math.min(halfV,halfH))*1.20}
 
 const host=document.createElement('div');host.style.cssText='position:relative;aspect-ratio:640/420;width:100%';fallback.before(host);host.append(fallback,canvas);
 let yaw=-.42,pitch=.32,viewYaw=yaw,viewPitch=pitch,drag=null,visible=true,phase=0,targetPhase=0,last=0,waveTime=0;const motion=matchMedia('(prefers-reduced-motion: reduce)'),toggle=document.querySelector('#rotate-art');
 function resize(){const w=host.clientWidth||640,h=host.clientHeight||420;renderer.setPixelRatio(Math.min(devicePixelRatio||1,mobile.matches||lowMemory?1:1.25,Math.sqrt(1200000/(w*h))));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
 function draw(t){frame=0;if(disposed||!visible||document.hidden)return;const interval=1000/(mobile.matches||lowMemory?24:30);if(last&&t-last<interval-1){wake();return}const dt=last?Math.min(100,t-last):0;last=t; const blend=motion.matches?1:1-Math.exp(-Math.max(1,dt)/85);viewYaw+=(yaw-viewYaw)*blend;viewPitch+=(pitch-viewPitch)*blend;phase=toggle.getAttribute('aria-pressed')!=='true'?0:phase+(targetPhase-phase)*(1-Math.exp(-Math.max(1,dt)/200));if(Math.abs(targetPhase-phase)<.001)phase=targetPhase;candles.forEach(({body,wick},i)=>{body.scale.y=pulse(i,phase);wick.scale.y=body.scale.y+.5});const settling=Math.abs(targetPhase-phase)>.001;const a=-.42,b=.32;const distance=fitDistance(camera.aspect),elevation=Math.max(.08,Math.min(.75,b));camera.position.set(sphere.center.x+Math.sin(a)*Math.cos(elevation)*distance,sphere.center.y+Math.sin(elevation)*distance,sphere.center.z+Math.cos(a)*Math.cos(elevation)*distance);camera.lookAt(sphere.center);try{renderer.render(scene,camera);fallback.style.opacity='0';fallback.dataset.webgl='active'}catch(e){cleanup();console.warn('PCT: Canvas fallback active',e);return}if(toggle.getAttribute('aria-pressed')==='true'&&settling)wake()}
 function wake(){if(!disposed&&!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)}
 function scroll(){const root=document.scrollingElement||document.documentElement;const p=((root.scrollTop/Math.max(480,window.innerHeight*1.5))%2+2)%2;targetPhase=toggle.getAttribute('aria-pressed')==='true'?1-Math.abs(1-p):0;wake()}
 observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0;if(!visible){cancelAnimationFrame(frame);frame=0}else wake()});observer.observe(host);window.addEventListener('resize',()=>{if(!disposed){resize();wake()}},{passive:true,signal:listeners.signal});window.addEventListener('scroll',scroll,{passive:true,signal:listeners.signal});document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){cancelAnimationFrame(frame);frame=0}else wake()},{signal:listeners.signal});fallback.addEventListener('pct-motion-change',scroll,{signal:listeners.signal});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cleanup()},{signal:listeners.signal});
 resize();scroll();wake();
 }catch(e){cleanup();console.warn('PCT: Canvas fallback active',e)}
})();