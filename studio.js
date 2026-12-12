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
 sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.018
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
 const assemblies=[]
 let first
 function begin(){first=world.children.length}
 function group(j,x,z){
  let children=world.children.slice(first),g=new T.Group()
  g.position.set(x,0,z);world.add(g);assemblies[j]=g
  for(let child of children){world.remove(child);child.position.x-=x;child.position.z-=z;g.add(child)}
 }
 begin()
 const mat=ball(.05,.036,1.2,5.6,.05,2.65,0xc58261)
 ball(.05,.062,1.2,5.25,.035,2.38,cream)
 const inner=ball(.05,.08,1.2,5.05,.025,2.22,0xe7b584)
 group(3,.05,1.2)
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
 const orb=ball(-1.01,3.08,-2.61,.49,.49,.05,0xffedac)
 for(let i=0;i<8;i++){let h=.43+i*7%5*.13;part(-2.5+i*.3,1.14+h/2,-2.6,.29,h,.06,blue)}
 part(-1.46,2.38,-2.52,.06,2.51,.06,cream);part(-1.46,2.38,-2.52,2.38,.06,.06,cream)
 for(let x of [-2.76,-.17])for(let i=0;i<3;i++)cyl(x+i*.105,2.33,-2.44,.18,2.87,0xd49477)
 begin()
 part(-1.52,.37,-.92,2.58,.69,3.1,oak);part(-1.52,.88,-.92,2.62,.45,3.11,cream)
 part(-1.52,1.11,-.47,2.67,.25,2.25,blue)
 for(let i=0;i<2;i++)ball(-2.13+1.22*i,1.22,-1.99,1.22,.43,.81,cream)
 part(-1.52,1.26,.1,2.69,.07,.61,0xe7b584)
 for(let i=0;i<6;i++)part(-2.72+i*.46,1.301,.1,.038,.014,.59,cream)
 group(0,-1.52,-.92)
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
 begin()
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
 group(1,1.79,-2)
 begin()
 cyl(1.63,.42,-.64,.12,.8,ink);part(1.63,.82,-.64,.95,.13,.88,ink);part(1.63,1.2,-.21,.93,.82,.14,0x526566)
 group(2,1.63,-.64)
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
 const hair=ball(0,1.36,-.035,1.08,1.1,.98,brown);const face=ball(0,1.29,.18,.98,.89,.83,0xffd4b2)
 const bun=ball(-.19,1.92,-.045,.52,.5,.55,brown);const fringe=ball(-.15,1.68,.3,.91,.42,.5,brown);fringe.rotation.z=.18
 const eyes=[],hands=[-.42,.42].map(x=>ball(x,.52,.07,.19,.19,.19,0xffd4b2))
 for(let x of [-.19,.19]){eyes.push(ball(x,1.32,.556,.075,.105,.069,0x352421));ball(x*1.55,1.21,.505,.13,.06,.04,rose)}
 ball(0,1.19,.588,.095,.045,.025,brown)
 doll.position.set(0,.1,1.4)
 let angle=.27,tilt=.44,down=null,frame,step=0,goal=0,writingUntil=0
 const ray=new T.Raycaster(),pointer=new T.Vector2()
 let pitch=0,orbit=0,center=0;let viewX=0,viewZ=0,zoomFactor=1
 function draw(){
  const theta=angle+orbit,elevation=tilt+pitch
  const a=host.clientWidth/Math.max(1,host.clientHeight),w=Math.max(14.2,(4.3*Math.cos(tilt)+(6+12*Math.abs(Math.sin(angle)))*Math.sin(tilt)+.65)*a)
  Object.assign(cam,{left:-w/2,right:w/2,top:w/2/a,bottom:-w/2/a})
  cam.position.set(19*Math.sin(theta)*Math.cos(elevation),1.78+center+19*Math.sin(elevation),19*Math.cos(theta)*Math.cos(elevation))
  cam.position.x+=viewX;cam.position.z+=viewZ;cam.zoom=zoomFactor;cam.lookAt(viewX,1.78+center,viewZ);cam.updateProjectionMatrix()
  engine.render(world,cam)
 }
 function resize(){if(host.clientWidth){engine.setSize(host.clientWidth,host.clientHeight,false);draw()}}
 new ResizeObserver(resize).observe(host)
 // Move complete furniture assemblies. Anchors use the same local coordinates as actions.
 let selected=-1,outline,activeDrag=false,actionFrame,playing=false
 const ground=new T.Plane(new T.Vector3(0,1,0),0)
 function groundPoint(e){
  let r=canvas.getBoundingClientRect()
  pointer.set((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height)
  ray.setFromCamera(pointer,cam)
  return ray.ray.intersectPlane(ground,new T.Vector3())
 }
 function relocate(e){
  let v=groundPoint(e);if(!v)return
  let row=state.layout[selected]
  row[1]=Math.min(5.4,Math.max(-5.4,v.x));row[2]=Math.min(2.45,Math.max(-2.45,v.z))
  layout(state.layout,selected);draw()
 }
 const extras=[]
 function layout(rows,i){
  selected=i
  if(outline){world.remove(outline);outline.dispose();outline=null}
  for(let j=4;j<assemblies.length;j++)assemblies[j].visible=false
  rows.forEach(([k,x,z,r,s],j)=>{
   if(j>=4&&assemblies[j]?.userData.type!==k){
    if(assemblies[j])world.remove(assemblies[j])
    parent=new T.Group();parent.userData.type=k;world.add(parent);assemblies[j]=parent
    if(k===4)plant(0,0,0)
    if(k===5){cyl(0,.76,0,1.15,.11,cream);cyl(0,.39,0,.12,.75,oak);cyl(0,.07,0,.65,.09,oak)}
    if(k===6){cyl(0,.075,0,.55,.1,ink);cyl(0,1,0,.065,2,oak);cyl(0,2,0,.68,.54,honey);parent.add(Object.assign(new T.PointLight(0xffbd6a,1.1,2.8),{name:'floor'}));parent.children.at(-1).position.y=1.65}
    if(k===7){cyl(0,.54,0,.76,.22,mint);for(let u of [-.19,.19])for(let v of [-.19,.19])cyl(u,.27,v,.08,.53,oak)}
    parent=world
   }
   let obj=assemblies[j];if(!obj)return
   obj.visible=true;obj.position.set(x,0,z);obj.rotation.y=r*Math.PI/2;obj.scale.setScalar(s)
   if(i===j){outline=new T.BoxHelper(obj,0xff822c);world.add(outline)}
  })
 }
 let photos=[]
 function home(a,rows,pics){
  layout(rows,building?itemIndex:-1)
  for(let [o,c] of [[face,a.skin],[hair,a.hair],[fringe,a.hair],[bun,a.hair],[sweater,a.top],...arms.map(v=>[v,a.top]),...hands.map(v=>[v,a.skin])]){
   if(!o.userData.unique){o.material=o.material.clone();o.userData.unique=true}
   o.material.color.set(c)
  }
  bun.visible=a.bun
  eyes.forEach((o,i)=>o.position.x=(i?1:-1)*.19*a.eyes)
  for(let j=0;j<6;j++){
   let pic=pics[j],old=photos[j]
   if(old&&old.src===pic?.pic&&old.id===pic.id)continue
   if(old){world.remove(old.o);old.o.material.map.dispose();old.o.material.dispose();old.o.geometry.dispose();photos[j]=null}
   if(!pic)continue
   let tex=new T.TextureLoader().load(pic.pic,()=>draw());tex.colorSpace=T.SRGBColorSpace
   let o=new T.Mesh(new T.PlaneGeometry(.77,.85),new T.MeshBasicMaterial({map:tex}))
   o.position.set(-5.91,3.17-Math.floor(j/3)*1.1,.06+j%3*.93);o.rotation.y=Math.PI/2;o.userData.photo=pic.id;world.add(o)
   photos[j]={o,src:pic.pic,id:pic.id}
  }
  draw()
 }
 const stars=[]
 for(let j=0;j<12;j++)stars.push(ball(-2.41+j%6*.38,2.62+Math.floor(j/6)*.57+.15*Math.sin(j),-2.59,.045,.045,.027,cream))
 const rain=Array.from({length:25},(_,i)=>ball(-2.5+(i*13%25)*.084,1.8+(i*7%25)*.07,-2.55,.026,.12,.018,cream))
 function skyState(data,night,code){
  const h=night?data.moon:data.sun
  orb.visible=h>0||!!state.light;orb.position.y=2.04+Math.max(0,Math.sin(h))*1.24
  orb.material.color.set(night?0xfff8d7:0xffe47b)
  windowPane.material.color.set(night?0x29385f:code>=3?0x99aab3:h<.2?0xf8bb94:0xaadfea)
  sun.position.y=3+Math.max(0,Math.sin(data.sun))*9
  stars.forEach(o=>o.visible=night&&!(code>=3))
  rain.forEach(o=>{o.visible=code>=51;o.scale.y=(code>=71&&code<=77)?.04:.13})
  draw()
 }
 // Props are built in the character's local frame.
 parent=doll
 const prop=(color,w,h,d)=>{let o=part(0,0,0,w,h,d,color);o.visible=false;return o}
 const pageL=prop(cream,.36,.045,.48),pageR=prop(cream,.36,.045,.48),pencil=prop(honey,.055,.46,.055)
 const penMarks=Array.from({length:5},()=>prop(ink,.24,.01,.012))
 const towel=prop(mint,.61,.25,.09),spoon=prop(oak,.07,.82,.07)
 const effects=Array.from({length:12},()=>{let o=ball(0,0,0,.09,.09,.09,cream);o.visible=false;return o})
 const props=[...penMarks,pageL,pageR,pencil,towel,spoon,...effects]
 parent=world
 const lid=world.children.find(o=>o.position.x===-3.65&&o.position.y===1.71)
 const handle=world.children.find(o=>o.position.x===-3.65&&o.position.y===1.77)
 const dish=ball(-3.65,1.68,-2.1,.54,.085,.54,honey)
 const plate=cyl(-4.4,1.45,-1.82,.65,.06,cream)
 const meal=Array.from({length:9},(_,i)=>ball(-4.4+Math.cos(i*2.4)*.17,1.51+.04*(i%3),-1.82+.14*Math.sin(i*2.4),.17,.1,.17,[rose,mint,honey][i%3]))
 meal.forEach(o=>o.visible=false)
 const cover=part(0,0,0,1,.6,1,blue,new T.BoxGeometry(1,1,1,16,8,12));cover.visible=false
 const cv=cover.geometry.attributes.position
 for(let i=0;i<cv.count;i++){
  let x=cv.getX(i),y=cv.getY(i),z=cv.getZ(i)
  cv.setY(i,y-.49*Math.pow(Math.abs(2*x),3)+.033*Math.cos(28*x+z*4))
 }
 cover.geometry.computeVertexNormals()
 const up=new T.Vector3(0,1,0)
 function reach(j,x,y,z){
  let arm=arms[j],hand=hands[j],base=new T.Vector3(j?.32:-.32,.91,0)
  hand.position.set(x,y,z)
  const delta=hand.position.clone().sub(base);arm.position.copy(base).lerp(hand.position,.5)
  arm.scale.y=delta.length()+.09;arm.quaternion.setFromUnitVectors(up,delta.normalize())
 }
 function neutral(){
  props.forEach(o=>o.visible=false);cover.visible=false
  doll.rotation.set(0,angle,0);doll.scale.setScalar(1)
  legs.forEach(o=>o.rotation.x=0);eyes.forEach(o=>o.scale.y=.105)
  reach(0,-.42,.52,.07);reach(1,.42,.52,.07)
  lid.visible=handle.visible=true
 }
 const glow=new T.PointLight(0xffe2b7,0,4.8)
 world.add(glow)
 const hiddenObjects=[]
 function stop(){
  orbit=0;pitch=0;center=0;glow.intensity=0
  while(hiddenObjects.length)hiddenObjects.pop().visible=true
 
  cancelAnimationFrame(actionFrame);neutral();playing=false;$('actionLabel').textContent=''
 }
 function play(k){
  stop();cancelAnimationFrame(frame);cancelAnimationFrame(zoomFrame)
  playing=true
  for(let obj of world.children){
   if(!obj.visible)continue
   if((k>=3&&obj.userData.zone===4)||assemblies.indexOf(obj)>=4){hiddenObjects.push(obj);obj.visible=false}
  }
  const t0=performance.now(),from=doll.position.clone(),bed=assemblies[0],desk=assemblies[1]
  const anchor=k===2?bed:desk,scale=k<2?1:anchor.scale.x
  const target=k<2?new T.Vector3(k===0?-3.65:4.39,.08,k===0?-1.09:-1.18):anchor.localToWorld(new T.Vector3(k===2?0:k===3?-.16:.81,k===2?1.74:.52,k===2?.25:1.22))
  const phases=[['取下锅盖','翻炒','盛盘'],['打开水龙头','揉出泡沫','擦干脸'],['靠上枕头','盖好被子','呼吸渐缓'],['翻开书','安静阅读','翻到下一页'],['打开本子','写下计划','收好便签']][k]
  const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>v*v*(3-2*v)
  function animate(now){
   const t=(now-t0)/1000,q=ease(clamp(t/1.45)),u=Math.max(0,t-1.45),v=Math.sin(u*6),ending=ease(clamp((u-5.8)/1.1)),a=1-ending
   const walk=clamp(t/1.16),land=ease(clamp((t-1.16)/.55))
   neutral()
   $('actionLabel').textContent=t<1.2?'走过去…':phases[u<1.25?0:u<4.3?1:2]
   orbit=([1.04,.18,.54,1.14,1.14][k]-angle)*q*a
   pitch=([.53,.28,.75,.43,.6][k]-tilt)*q*a
   center=(k<2?-.46:0)*q*a
   glow.intensity=(k===2?.9:3.3)*q*a;glow.position.set(target.x+.6,2.9,target.z+.15)
   viewX=target.x*q*a;viewZ=(target.z-(k===2?.68:.24))*q*a;zoomFactor=1+q*a*1.91
   doll.position.copy(from).lerp(target,ease(walk));doll.scale.setScalar(1+(scale-1)*q)
   const yaw=(k<2?0:anchor.rotation.y)+Math.PI
   doll.rotation.y=walk<1?Math.sign(target.x-from.x)*1.1:k===1?yaw*(1-ease(clamp((u-.3)/.8))):yaw
   if(walk<1){
    doll.position.y=.08+Math.abs(Math.sin(13*t))*.085
    legs.forEach((o,i)=>o.rotation.x=Math.sin(13*t+i*Math.PI)*.64)
    reach(0,-.43,.6,.27*Math.cos(13*t));reach(1,.43,.6,-.27*Math.cos(13*t))
   }else if(k===2){
    doll.rotation.order='YXZ';doll.rotation.y=anchor.rotation.y;doll.rotation.x=-land*Math.PI/2
    doll.position.y+=.018*Math.sin(u*2)
    eyes.forEach(o=>o.scale.y=.105*(1-.88*clamp(u)))
    cover.visible=true;cover.position.copy(bed.localToWorld(new T.Vector3(0,1.77,.22-.29*clamp(u/2))))
    cover.scale.set(2.31*scale,(.82+.035*Math.sin(u*2))*scale,(1.08+.66*clamp(u/2))*scale);cover.rotation.y=bed.rotation.y
   }else if(k===0){
    lid.visible=handle.visible=false;meal.forEach((o,i)=>o.visible=u>4.4+i*.1)
    let stir=u<4.3,dx=stir?.17*Math.sin(6*u):.69*clamp((u-4.3)/.75)
    reach(1,dx,1.63+.06*v,.73);reach(0,-.37,1.44,.66)
    spoon.visible=true;spoon.position.set(dx,1.63+.1*v,.87);spoon.rotation.x=-.56
    effects.forEach((o,i)=>{let f=(u*.65+i/12)%1;o.visible=true;o.position.set(.19*Math.cos(i+u),1.67+f*.85,.99+.08*Math.sin(i));o.scale.setScalar(.085*(1-f))})
   }else if(k===1){
    let dry=u>4.2,h=dry?1.16+.13*v:.83+.37*(.5+.5*v)
    for(let j=0;j<2;j++)reach(j,(j?1:-1)*.24,h,.63)
    towel.visible=dry;towel.position.set(0,h,.65)
    effects.forEach((o,i)=>{o.visible=!dry;o.position.set(.34*Math.sin(i*3+u),h+.11*Math.cos(i+u*3),.64);o.scale.setScalar(.065+.028*Math.sin(i+u*4))})
   }else{
    let read=k===3,h=read?.89:.83,z=read?.74:.92
    for(let j=0;j<2;j++){
     let sign=j?1:-1,page=j?pageR:pageL
     page.visible=true;page.position.set(sign*.18,h,z);page.rotation.x=read?-.94:0;page.rotation.z=sign*.17
     if(j&&read&&u>4)page.rotation.z+=Math.PI*Math.sin(clamp((u-4)/1.6)*Math.PI)
     reach(j,sign*.31+(j&&!read?.13*v:0),h+.065,z)
    }
    penMarks.forEach((o,i)=>{o.visible=!read&&u>.43*i;o.position.set(-.18,h+.07,z-.15+i*.07)})
    pencil.visible=!read;pencil.position.set(.26+.13*v,h+.2,z-.04);pencil.rotation.z=-.35+.15*v
    doll.rotation.x=.09+.03*Math.sin(3*u);eyes.forEach(o=>o.scale.y=Math.sin(u*3)>.99?.025:.105)
   }
   if(u>5.8){
    doll.position.lerp(new T.Vector3(Math.max(-5,Math.min(5,target.x)),.09,1.45),ending)
    doll.rotation.x*=a;doll.rotation.y=doll.rotation.y*a+angle*ending
    props.forEach(o=>o.visible=false);cover.visible=false
   }
   if(u>=6.9){stop();goal=doll.position.x;draw();return}
   draw();actionFrame=requestAnimationFrame(animate)
  }
  actionFrame=requestAnimationFrame(animate)
 }
 canvas.onpointerdown=e=>{
 if(playing){stop();zoomIn(-1)}
 if(building){activeDrag=true;track();canvas.setPointerCapture(e.pointerId);relocate(e);return}
 down=[e.clientX,e.clientY,angle,tilt];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(activeDrag){relocate(e);return}if(!down)return;angle=Math.max(-.68,Math.min(.68,down[2]-(e.clientX-down[0])*.006));tilt=Math.max(.16,Math.min(.85,down[3]+(e.clientY-down[1])*.005));draw()}
 canvas.onpointercancel=()=>down=null
 canvas.onpointerup=e=>{
  if(activeDrag){activeDrag=false;persist();return}let a=down;down=null;if(!a||Math.hypot(e.clientX-a[0],e.clientY-a[1])>6)return
  let r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height)
  ray.setFromCamera(pointer,cam)
  let hit=ray.intersectObjects(world.children,true)[0]
  if(hit){if(hit.object.userData.photo){zoom(hit.object.userData.photo);return}let i=hit.object.userData.zone;if(i>=0)arrive(i);else move(hit.point.x)}
 }
 function tick(now){
  let dx=goal-doll.position.x,walking=Math.abs(dx)>.015
  doll.position.x+=dx*.17;doll.rotation.y=walking?Math.sign(dx)*1.1:now<writingUntil?2.65:angle
  doll.position.y=walking?.1+Math.abs(Math.sin(now/86))*.085:.09
  legs.forEach((leg,i)=>leg.rotation.x=walking?Math.sin(now/86+i*Math.PI)*.57:0)
  arms[1].rotation.x=now<writingUntil?-1.15+Math.sin(now/52)*.25:0
  draw();if(walking||now<writingUntil)frame=requestAnimationFrame(tick)
 }
 function move(x,write=false){if(playing){stop();zoomIn(-1)}goal=Math.max(-5.38,Math.min(5.38,x));writingUntil=write?performance.now()+1700:0;cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)}
 let zoomFrame
 function zoomIn(i){
  cancelAnimationFrame(zoomFrame)
  let start=performance.now(),tx=[-4.2,assemblies[0].position.x,1.65,assemblies[1].position.x,4.4][i]||0,t=i<0?1:1.95,x=viewX,z=viewZ,v=zoomFactor
  function advance(now){
   let k=Math.min(1,(now-start)/390),u=k*k*(3-2*k)
   viewX=x+(tx-x)*u;viewZ=z+((i<0?0:-1.15)-z)*u;zoomFactor=v+(t-v)*u;draw()
   if(k<1)zoomFrame=requestAnimationFrame(advance)
  }
  zoomFrame=requestAnimationFrame(advance)
 }
 return {move,resize,zoomIn,play,home,decorate:(rows,i)=>{stop();zoomIn(-1);layout(rows,i);draw()},sky:skyState,reset(){angle=.27;tilt=.44;resize()},refresh(night,t,shirt,items){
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
  sky.intensity=night?1.02:1.7;sun.intensity=night?.38:2.15;lamp.intensity=night?5:2
  windowPane.material.color.set(night?0x334b7a:0xaadfea)
  for(let o of [inner,sweater,...arms]){if(!o.userData.unique){o.material=o.material.clone();o.userData.unique=true}o.material.color.set(o===inner?t:shirt)}
  slips.forEach((o,i)=>{if(!o.userData.unique){o.material=o.material.clone();o.userData.unique=true}o.material.color.set(i<count?0xffed82:palette[(i+1)%5])})
  resize()
 }}
}
