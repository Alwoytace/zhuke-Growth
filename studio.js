// All objects use metres, with +Z toward the viewer.
function createStudio(host, arrive) {
 const T=THREE, world=new T.Scene(), cam=new T.OrthographicCamera(-7,7,4,-4,.1,90)
 const engine=new T.WebGLRenderer({alpha:true,antialias:true})
 engine.setPixelRatio(Math.min(devicePixelRatio,1.75))
 engine.shadowMap.enabled=true
 engine.shadowMap.type=T.PCFSoftShadowMap
 const canvas=engine.domElement
 host.prepend(canvas)
 const sun=new T.DirectionalLight(0xffedd8,2.15)
 sun.position.set(-4,9,5);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:.1,far:27})
 sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.018
 const sky=new T.HemisphereLight(0xfff6ec,0xdab9ac,1.7)
 world.add(sky,sun)
 const mats=new Map(), cube=new T.BoxGeometry(), sphere=new T.SphereGeometry(.5,20,14)
 let zone=-1,parent=world
 function part(x,y,z,w,h,d,color,shape=cube){
  if(!mats.has(color)) mats.set(color,new T.MeshStandardMaterial({color,roughness:.85}))
  const o=new T.Mesh(shape,mats.get(color))
  o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true
  o.userData.zone=zone;parent.add(o);return o
 }
 const ball=(...a)=>part(...a,sphere)
 const cyl=(x,y,z,w,h,c)=>part(x,y,z,w,h,w,c,new T.CylinderGeometry(.5,.43,1,24))
 const cream=0xfff3de,oak=0xc08459,ink=0x34444c,mint=0x82aca0,rose=0xe59882,honey=0xf6bf5e,blue=0x91bace,brown=0x614138
 const palette=[mint,honey,rose,blue,cream]
 function plant(x,y,z){
  cyl(x,y+.15,z,.36,.30,rose)
  for(let i=-2;i<=2;i++)ball(x+.09*i,y+.43,z+.04*(i%2),.14,.45,.13,i%2?mint:0x467961).rotation.z=-i*.49
 }
 function jars(x,y,z,n){
  for(let i=0;i<n;i++){let h=.23+i%3*.09;cyl(x+i*.17,y+h/2,z,.14,h,palette[i%5]);cyl(x+i*.17,y+h+.035,z,.08,.07,ink)}
 }
 part(0,-.17,0,12.25,.31,5.9,oak)
 for(let i=0;i<14;i++)part(0,0,-2.665+i*.41,12,.04,.403,i%2?0xedc399:0xe9bd90)
 part(0,1.95,-2.93,12.25,4,.16,0xf4dec4)
 part(-6.05,1.94,-.1,.14,3.95,5.7,0xefd3b4)
 part(0,3.97,-2.93,12.28,.12,.23,oak)
 part(-6.05,3.97,-.1,.22,.12,5.85,oak)
 const mat=ball(.05,.036,1.2,5.6,.05,2.65,0xc58261)
 ball(.05,.062,1.2,5.25,.035,2.38,cream)
 const inner=ball(.05,.08,1.2,5.05,.025,2.22,0xe7b584)
 zone=0
 for(let i=0;i<3;i++){
  let x=-5.5+i*.96
  part(x,.65,-2.22,.94,1.29,1.2,cream);part(x,1.11,-1.60,.30,.05,.05,oak)
  part(x,3.25,-2.45,.94,1.12,.75,ink);part(x,2.79,-2.04,.3,.04,.04,cream)
 }
 part(-4.53,1.35,-2.19,2.92,.12,1.36,oak)
 part(-5.4,1.414,-2.17,.85,.02,.69,ink)
 part(-5.4,1.66,-2.61,.065,.5,.065,ink);part(-5.4,1.9,-2.48,.065,.065,.32,ink)
 jars(-4.95,1.41,-2.6,5)
 part(-3.56,.63,-1.6,.82,.93,.07,ink);part(-3.56,.91,-1.53,.68,.06,.07,cream)
 cyl(-3.65,1.55,-2.1,.64,.28,rose);cyl(-3.65,1.71,-2.1,.67,.06,ink);cyl(-3.65,1.77,-2.1,.12,.09,oak)
 // Wall menu and clips
 part(-5.95,2.18,-.4,.055,1.15,.93,oak)
 part(-5.91,2.18,-.4,.035,1.03,.82,cream)
 for(let i=0;i<5;i++)part(-5.88,2.47-.16*i,-.4,.02,.026,.58,mint)
 zone=1
 part(-1.46,2.38,-2.78,2.5,2.66,.14,oak)
 const windowPane=part(-1.46,2.38,-2.68,2.34,2.51,.08,0xaadfea)
 ball(-1.01,3.08,-2.61,.49,.49,.05,0xffedac)
 for(let i=0;i<8;i++){let h=.43+i*7%5*.13;part(-2.5+i*.3,1.14+h/2,-2.6,.29,h,.06,blue)}
 part(-1.46,2.38,-2.52,.06,2.51,.06,cream);part(-1.46,2.38,-2.52,2.38,.06,.06,cream)
 for(let x of [-2.76,-.17])for(let i=0;i<3;i++)cyl(x+i*.105,2.33,-2.44,.18,2.87,0xd49477)
 part(-1.52,.37,-.92,2.58,.69,3.1,oak);part(-1.52,.88,-.92,2.62,.45,3.11,cream)
 part(-1.52,1.11,-.47,2.67,.25,2.25,blue)
 for(let i=0;i<2;i++)ball(-2.13+1.22*i,1.22,-1.99,1.22,.43,.81,cream)
 part(-1.52,1.26,.1,2.69,.07,.61,0xe7b584)
 for(let i=0;i<6;i++)part(-2.72+i*.46,1.301,.1,.038,.014,.59,cream)
 zone=2
 part(1.79,2.47,-2.77,3.39,1.82,.12,oak)
 part(1.79,2.47,-2.68,3.25,1.68,.08,0x536467)
 let slips=[], labels=[]
 for(let i=0;i<10;i++){
  let x=.52+i%5*.63,y=2.87-Math.floor(i/5)*.79
  slips.push(part(x,y,-2.61,.53,.65,.035,palette[(i+1)%5]))
  ball(x,y+.26,-2.57,.065,.065,.06,rose)
  let paper=document.createElement('canvas')
  paper.width=256;paper.height=256
  const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace
  let label=new T.Mesh(new T.PlaneGeometry(.49,.49),new T.MeshBasicMaterial({map,transparent:true}))
  label.position.set(x,y-.04,-2.565);label.userData.zone=2;world.add(label);labels.push([paper,map])
 }
 part(1.8,3.42,-2.6,3.46,.08,.54,oak)
 for(let i=0;i<8;i++)part(.37+i*.14,3.66,-2.56,.12,.39+i%2*.07,.3,palette[i%5])
 zone=3
 part(1.79,1.2,-2,3.42,.13,1.55,cream)
 for(let x of [.21,3.39])part(x,.6,-2,.12,1.19,1.41,oak)
 plant(.52,1.28,-2.21)
 part(1.61,1.31,-1.98,1.16,.07,.72,ink)
 part(1.61,1.71,-2.34,1.16,.79,.065,ink)
 part(1.61,1.71,-2.3,1.04,.68,.018,mint)
 for(let j=0;j<4;j++)part(1.51,1.91-j*.12,-2.28,.62,.03,.01,cream)
 for(let s of [-1,1])part(2.72+s*.22,1.31,-1.79,.42,.055,.64,0xffecba).rotation.z=.08*s
 cyl(3.14,1.72,-2.44,.04,.89,oak);cyl(3.14,2.12,-2.44,.51,.36,honey)
 const lamp=new T.PointLight(0xffbd6a,2,3)
 lamp.position.set(2.98,1.94,-2);world.add(lamp)
 cyl(1.63,.42,-.64,.12,.8,ink);part(1.63,.82,-.64,.95,.13,.88,ink);part(1.63,1.2,-.21,.93,.82,.14,0x526566)
 zone=4
 part(3.67,1.93,-1.69,.13,3.84,2.39,cream)
 for(let i=0;i<6;i++)for(let j=0;j<10;j++)part(3.91+i*.381,.2+.38*j,-2.81,.368,.37,.06,(i+j)%2?0xadd2cc:0xc1dad0)
 part(4.38,.65,-2.22,1.26,1.29,1.19,cream);ball(4.38,1.32,-2.15,1.3,.23,1.14,0xfafafa)
 part(4.36,2.59,-2.71,1.18,1.59,.09,cream);part(4.36,2.59,-2.64,1.04,1.43,.09,blue)
 jars(3.91,1.4,-2.47,4);part(4.38,.79,-1.6,.71,.79,.09,rose)
 part(5.53,.105,-1.91,.92,.18,1.74,cream)
 cyl(5.58,1.95,-2.54,.05,2.74,ink);cyl(5.58,3.29,-2.34,.5,.07,ink)
 part(5.08,1.69,-1.95,.035,3.37,1.65,0x89b9c6).material=new T.MeshStandardMaterial({color:0x88cccc,transparent:true,opacity:.3})
 // Resident
 zone=-1;const doll=new T.Group();parent=doll;world.add(doll)
 const legs=[]
 for(let x of [-.16,.16]){legs.push(cyl(x,.32,0,.24,.5,ink));ball(x,.17,.04,.33,.22,.43,cream)}
 const sweater=ball(0,.74,0,.82,.82,.63,rose)
 const arms=[-.4,.4].map(x=>ball(x,.71,.04,.21,.58,.24,rose))
 ball(0,1.36,-.035,1.08,1.1,.98,brown);ball(0,1.29,.18,.98,.89,.83,0xffd4b2)
 ball(-.19,1.92,-.045,.52,.5,.55,brown);ball(-.15,1.68,.3,.91,.42,.5,brown).rotation.z=.18
 for(let x of [-.19,.19]){ball(x,1.32,.556,.075,.105,.069,0x352421);ball(x*1.55,1.21,.505,.13,.06,.04,rose)}
 ball(0,1.19,.588,.095,.045,.025,brown)
 doll.position.set(0,.1,1.4)
 let angle=.27,tilt=.44,down=null,frame,step=0,goal=0,writingUntil=0
 const ray=new T.Raycaster(),pointer=new T.Vector2()
 let viewX=0,viewZ=0,zoomFactor=1
 function draw(){
  const a=host.clientWidth/Math.max(1,host.clientHeight),w=Math.max(14.2,(4.3*Math.cos(tilt)+(6+12*Math.abs(Math.sin(angle)))*Math.sin(tilt)+.65)*a)
  Object.assign(cam,{left:-w/2,right:w/2,top:w/2/a,bottom:-w/2/a})
  cam.position.set(19*Math.sin(angle)*Math.cos(tilt),1.78+19*Math.sin(tilt),19*Math.cos(angle)*Math.cos(tilt))
  cam.position.x+=viewX;cam.position.z+=viewZ;cam.zoom=zoomFactor;cam.lookAt(viewX,1.78,viewZ);cam.updateProjectionMatrix()
  engine.render(world,cam)
 }
 function resize(){if(host.clientWidth){engine.setSize(host.clientWidth,host.clientHeight,false);draw()}}
 new ResizeObserver(resize).observe(host)
 canvas.onpointerdown=e=>{down=[e.clientX,e.clientY,angle,tilt];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(!down)return;angle=Math.max(-.68,Math.min(.68,down[2]-(e.clientX-down[0])*.006));tilt=Math.max(.16,Math.min(.85,down[3]+(e.clientY-down[1])*.005));draw()}
 canvas.onpointercancel=()=>down=null
 canvas.onpointerup=e=>{
  let a=down;down=null;if(!a||Math.hypot(e.clientX-a[0],e.clientY-a[1])>6)return
  let r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height)
  ray.setFromCamera(pointer,cam)
  let hit=ray.intersectObjects(world.children,true)[0]
  if(hit){let i=hit.object.userData.zone;if(i>=0)arrive(i);else move(hit.point.x)}
 }
 function tick(now){
  let dx=goal-doll.position.x,walking=Math.abs(dx)>.015
  doll.position.x+=dx*.17;doll.rotation.y=walking?Math.sign(dx)*1.1:now<writingUntil?2.65:angle
  doll.position.y=walking?.1+Math.abs(Math.sin(now/86))*.085:.09
  legs.forEach((leg,i)=>leg.rotation.x=walking?Math.sin(now/86+i*Math.PI)*.57:0)
  arms[1].rotation.x=now<writingUntil?-1.15+Math.sin(now/52)*.25:0
  draw();if(walking||now<writingUntil)frame=requestAnimationFrame(tick)
 }
 function move(x,write=false){goal=Math.max(-5.38,Math.min(5.38,x));writingUntil=write?performance.now()+1700:0;cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)}
 let zoomFrame
 function zoomIn(i){
  cancelAnimationFrame(zoomFrame)
  let start=performance.now(),tx=[-4.2,-1.45,1.65,1.65,4.4][i]||0,t=i<0?1:1.95,x=viewX,z=viewZ,v=zoomFactor
  function advance(now){
   let k=Math.min(1,(now-start)/390),u=k*k*(3-2*k)
   viewX=x+(tx-x)*u;viewZ=z+((i<0?0:-1.15)-z)*u;zoomFactor=v+(t-v)*u;draw()
   if(k<1)zoomFrame=requestAnimationFrame(advance)
  }
  zoomFrame=requestAnimationFrame(advance)
 }
 return {move,resize,zoomIn,reset(){angle=.27;tilt=.44;resize()},refresh(night,t,shirt,items){
  let count=items.length
  labels.forEach(([paper,map],i)=>{
   let ctx=paper.getContext('2d');ctx.clearRect(0,0,256,256)
   ctx.fillStyle='#39413b';ctx.font='bold 39px sans-serif'
   let letters=Array.from(items[i]||'')
   for(let j=0;j<4;j++){
    ctx.fillRect(8,57+j*59,237,letters.length?2:6)
    ctx.fillText(letters.slice(j*6,j*6+6).join(''),8,47+j*59,237)
   }
   map.needsUpdate=true
  })
  sky.intensity=night?.63:1.7;sun.intensity=night?.38:2.15;lamp.intensity=night?5:2
  windowPane.material.color.set(night?0x334b7a:0xaadfea)
  for(let o of [inner,sweater,...arms]){if(!o.userData.unique){o.material=o.material.clone();o.userData.unique=true}o.material.color.set(o===inner?t:shirt)}
  slips.forEach((o,i)=>{if(!o.userData.unique){o.material=o.material.clone();o.userData.unique=true}o.material.color.set(i<count?0xffed82:palette[(i+1)%5])})
  resize()
 }}
}
