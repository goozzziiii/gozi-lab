// Optional WebGL enhancement. Canvas remains available until successful initialization.
(async()=>{
 const fallback=document.querySelector('#market-art');if(!fallback)return;
 let renderer,scene,camera,group,frame=0,observer,canvas,disposed=false;
 const listeners=new AbortController();
 function cleanup(){if(disposed)return;disposed=true;listeners.abort();cancelAnimationFrame(frame);observer?.disconnect();canvas?.remove();fallback.style.opacity='';delete fallback.dataset.webgl;const geometries=new Set(),materials=new Set();scene?.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of [].concat(o.material))materials.add(m)});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer?.dispose();fallback.dispatchEvent(new Event('pct-renderer-change'));}
 try{
 const T=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
 const mobile=matchMedia('(max-width:850px)'),lowMemory=(navigator.deviceMemory||8)<=4;
 renderer=new T.WebGLRenderer({alpha:true,antialias:!mobile.matches&&!lowMemory,powerPreference:'low-power'});
 canvas=renderer.domElement;canvas.setAttribute('aria-hidden','true');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 scene=new T.Scene();camera=new T.PerspectiveCamera(38,640/420,.1,100);group=new T.Group();scene.add(group);
 // Studio lighting: warm key, neutral fill and cool rim; no shadows or post-processing.
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 scene.add(new T.HemisphereLight(0xe7eaf2,0x252b35,.95));
 const key=new T.DirectionalLight(0xffe4bd,3.0);key.position.set(3,6,5);scene.add(key);
 const fill=new T.DirectionalLight(0xe0e9ff,.95);fill.position.set(-5,2,4);scene.add(fill);
 const rim=new T.DirectionalLight(0xc0d4ff,1.65);rim.position.set(2,5,-6);scene.add(rim);
 // Satin champagne and graphite: opaque PBR, no environment textures or transmission pass.
 const gold=new T.MeshStandardMaterial({color:0xe5b86d,metalness:.38,roughness:.37});
 const slate=new T.MeshStandardMaterial({color:0x566171,metalness:.18,roughness:.43});
 const goldWick=new T.MeshStandardMaterial({color:0xf3d39b,metalness:.24,roughness:.42});
 const slateWick=new T.MeshStandardMaterial({color:0x9ba8ba,metalness:.12,roughness:.48});
 const values=[{o:4.1,p:7.5},{o:6.2,p:3.6},{o:3.1,p:5.9},{o:4.8,p:2.8},{o:1.7,p:4.1},{o:3.2,p:1.3},{o:.7,p:2.5},{o:1.8,p:.5}];
 const bodyGeometry=new T.BoxGeometry(1,1,1),wickGeometry=new T.CylinderGeometry(1,1,1,8);
 const candles=[];values.forEach((v,i)=>{
  const candle=new T.Group();group.add(candle);candles.push(candle);
  const o=v.o,p=v.p,x=(i-3.5)*.92,m=p>=o?gold:slate;
  const low=Math.min(o,p)-(.12+(i%3)*.035),high=Math.max(o,p)+(.17+(i%4)*.035);
  const body=new T.Mesh(bodyGeometry,m);body.scale.set(.68,Math.max(.07,Math.abs(p-o)),.42);body.position.set(x,(p+o)/2,0);candle.add(body);
  const wick=new T.Mesh(wickGeometry,p>=o?goldWick:slateWick);wick.scale.set(.035,high-low,.035);wick.position.set(x,(high+low)/2,0);candle.add(wick);
 });
 const bounds=new T.Box3().setFromObject(group),sphere=bounds.getBoundingSphere(new T.Sphere());
 function fitDistance(aspect){const halfV=T.MathUtils.degToRad(camera.fov/2),halfH=Math.atan(Math.tan(halfV)*aspect);return sphere.radius/Math.sin(Math.min(halfV,halfH))*1.20}
 
 const host=document.createElement('div');host.style.cssText='position:relative;aspect-ratio:640/420;width:100%';fallback.before(host);host.append(fallback,canvas);
 let yaw=-.42,pitch=.32,viewYaw=yaw,viewPitch=pitch,drag=null,visible=true,phase=0,targetPhase=0,last=0,waveTime=0;const motion=matchMedia('(prefers-reduced-motion: reduce)'),toggle=document.querySelector('#rotate-art');
 function resize(){const w=host.clientWidth||640,h=host.clientHeight||420;renderer.setPixelRatio(Math.min(devicePixelRatio||1,mobile.matches||lowMemory?1:1.25,Math.sqrt(1200000/(w*h))));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
 function draw(t){frame=0;if(disposed||!visible||document.hidden)return;const interval=1000/(mobile.matches||lowMemory?24:30);if(last&&t-last<interval-1){wake();return}const dt=last?Math.min(100,t-last):0;last=t; const blend=motion.matches?1:1-Math.exp(-Math.max(1,dt)/85);viewYaw+=(yaw-viewYaw)*blend;viewPitch+=(pitch-viewPitch)*blend;if(toggle.getAttribute('aria-pressed')==='true'||motion.matches)phase+=(targetPhase-phase)*(motion.matches?1:1-Math.exp(-Math.max(1,dt)/120));if(toggle.getAttribute('aria-pressed')==='true'&&Math.abs(targetPhase-phase)<.001)phase=targetPhase;const settling=Math.abs(yaw-viewYaw)+Math.abs(pitch-viewPitch)+(toggle.getAttribute('aria-pressed')==='true'?Math.abs(targetPhase-phase):0)>.001;const a=viewYaw,b=viewPitch;const distance=fitDistance(camera.aspect),elevation=Math.max(.08,Math.min(.75,b));camera.position.set(sphere.center.x+Math.sin(a)*Math.cos(elevation)*distance,sphere.center.y+Math.sin(elevation)*distance,sphere.center.z+Math.cos(a)*Math.cos(elevation)*distance);camera.lookAt(sphere.center);try{renderer.render(scene,camera);fallback.style.opacity='0';fallback.dataset.webgl='active'}catch(e){cleanup();console.warn('PCT: Canvas fallback active',e);return}if(!motion.matches&&settling)wake()}
 function wake(){if(!disposed&&!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)}
 function scroll(){wake()}
 function down(e){if(!e.isPrimary||e.button!==0||drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,touch:e.pointerType==='touch',axis:null};fallback.setPointerCapture(e.pointerId)}
 function move(e){if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(drag.touch&&!drag.axis){if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;drag.axis=Math.abs(dx)>Math.abs(dy)*1.2?'horizontal':'vertical'}if(drag.axis==='vertical')return;yaw+=dx*.009;if(!drag.touch)pitch=Math.max(-.1,Math.min(.9,pitch+dy*.005));drag.x=e.clientX;drag.y=e.clientY;wake()}
 function up(e){if(!drag||drag.id!==e.pointerId)return;drag=null;wake()}
 fallback.addEventListener('pointerdown',down,{signal:listeners.signal});fallback.addEventListener('pointermove',move,{signal:listeners.signal});for(const e of ['pointerup','pointercancel','lostpointercapture'])fallback.addEventListener(e,up,{signal:listeners.signal});
 toggle.addEventListener('click',wake,{signal:listeners.signal});document.querySelector('#reset-art').addEventListener('click',()=>{yaw=viewYaw+Math.atan2(Math.sin(-.42-viewYaw),Math.cos(-.42-viewYaw));pitch=.32;wake()},{signal:listeners.signal});
 observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0;if(!visible){cancelAnimationFrame(frame);frame=0}else wake()});observer.observe(host);window.addEventListener('resize',()=>{if(!disposed){resize();wake()}},{passive:true,signal:listeners.signal});window.addEventListener('scroll',scroll,{passive:true,signal:listeners.signal});document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){cancelAnimationFrame(frame);frame=0}else wake()},{signal:listeners.signal});motion.addEventListener('change',scroll,{signal:listeners.signal});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cleanup()},{signal:listeners.signal});
 resize();scroll();wake();
 }catch(e){cleanup();console.warn('PCT: Canvas fallback active',e)}
})();