const bytes64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const loaded={}
function dependency(n){
 if(!loaded[n])loaded[n]=new Promise((yes,no)=>{
  let script=document.createElement('script');script.src='offline/'+n+'.js'
  script.onload=yes;script.onerror=no;document.head.append(script)
 })
 return loaded[n]
}
let workerReady,scanNo=0
async function prepareOCR(){
 await Promise.all(['ocr','data'].map(dependency))
 const url=k=>URL.createObjectURL(new Blob([bytes64(ocrData[k])],{type:'application/javascript'}))
 let w=await Tesseract.createWorker('eng+chi_sim',1,{
 workerPath:URL.createObjectURL(new Blob(["const nativeFetch=self.fetch.bind(self);self.fetch=async u=>!String(u).includes('traineddata')?nativeFetch(u):new Response(Uint8Array.from(atob(String(u).includes('chi_sim')?'"+ocrData.chi_sim+"':'"+ocrData.eng+"'),c=>c.charCodeAt(0)));",bytes64(ocrData.core),';\n',bytes64(ocrData.worker)],{type:'application/javascript'})),corePath:'file:///unavailable.js',langPath:'file:///local/',workerBlobURL:false,cacheMethod:'none',errorHandler:e=>console.warn(e)})
 await w.setParameters({tessedit_pageseg_mode:'6'})
 return w
}
function parseBill(text){
 let lines=text.replace(/([\u4e00-\u9fff])[ \t]+(?=[\u4e00-\u9fff])/g,'$1').replace(/[，]/g,',').replace(/[：]/g,':').split(/\n/).map(l=>l.trim()).filter(Boolean)
 let choices=[]
 for(let l of lines){
  let compact=l.replace(/\s/g,'')
  if(/余额|优惠|折扣|找零|小计|退款|subtotal|saving|discount|change|balance|cashback/i.test(compact))continue
  let price=compact.match(/(?:£|¥|￥|GBP|CNY)?-?\d[\d,]*\.\d{2}(?!\d)/gi)||[]
  if(!price.length)price=compact.match(/(?:£|¥|￥|GBP|CNY)-?\d+\b/gi)||[]
  for(let v of price)choices.push({v:Number(v.replace(/[^\d.]/g,'')),rank:(/实付|支付金额|实际支付|合计|总计|total|amountpaid|amountdue/i.test(compact)?8:0)+(/[£¥￥]|GBP|CNY/.test(v)?3:0)+(/^[-−]/.test(compact)?2:0),line:l})
 }
 choices.sort((a,b)=>b.rank-a.rank)
 let d=text.match(/(20\d\d)\s*[-/.年]\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})/),uk=text.match(/(\d{1,2})[./-](\d{1,2})[./-](20\d\d)/)
 let date=d?[d[1],pad(d[2]),pad(d[3])].join('-'):uk?[uk[3],pad(uk[2]),pad(uk[1])].join('-'):''
 return {amount:choices[0]?.v||'',unit:/[¥￥]|CNY|人民币|微信|支付宝|元/.test(text)?'¥':'£',date,time:text.match(/\b(?:[01]\d|2[0-3]):[0-5]\d\b/)?.[0],name:lines.find(l=>/[a-zA-Z\u4e00-\u9fff]{2}/.test(l)&&!/支付成功|交易详情|total|receipt|付款成功|订单|金额|余额|优惠|balance|discount/i.test(l))?.slice(0,60)||'账单支出'}
}
async function scanBill(file){
 const token=++scanNo
 if(!file)return
 $('ocrHint').textContent='正在本机识别…';$('submitBtn').disabled=true
 try{
  let w=await Promise.race([workerReady??=prepareOCR(),new Promise((_,no)=>setTimeout(no,45000))]),im=await createImageBitmap(file)
  let c=document.createElement('canvas'),f=Math.min(2,2200/Math.max(im.width,im.height))
  c.width=im.width*f;c.height=im.height*f
  let ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);im.close()
  let {data:{text}}=await Promise.race([w.recognize(c),new Promise((_,no)=>setTimeout(no,80000))])
  if(token!==scanNo||+$('cat').value!==8)return
  const a=parseBill(text)
  $('memo').value=a.name;$('num').value=a.amount;$('unit').value=a.unit
  if(a.date&&offset(a.date,0)===a.date)$('dateBox').value=a.date
  if(a.time)$('start').value=a.time
  $('rawBill').textContent=text
  $('ocrHint').textContent=(a.amount?'已填入候选金额。':'金额未识别，请手填。')+(a.date?'':'未找到日期，沿用所选日。')+'请核对币种、商家、日期和实际支出后保存。'
 }catch(e){console.warn(e);workerReady=null;$('ocrHint').textContent='识别失败，请换清晰截图或手动录入。'}
 finally{if(token===scanNo)$('submitBtn').disabled=false}
}
let faceReady
async function prepareFace(){
 await dependency('face');await dependency('models')
 await faceapi.tf.setBackend('cpu');await faceapi.tf.ready()
 for(let [key,net] of [['tiny_face_detector_model',faceapi.nets.tinyFaceDetector],['face_landmark_68_tiny_model',faceapi.nets.faceLandmark68TinyNet]]){
  const [spec,raw]=faceData[key]
  net.loadFromWeightMap(faceapi.tf.io.decodeWeights(bytes64(raw).buffer,spec))
 }
}
let pendingAvatar
async function makeLook(file){
 if(!file)return
 $('aiStatus').textContent='正在本机分析五官和配色…';$('keepLook').disabled=true
 try{
  await(faceReady??=prepareFace())
  let im=await createImageBitmap(file),el=document.createElement('canvas'),f=Math.min(1,1024/Math.max(im.width,im.height))
  el.width=im.width*f;el.height=im.height*f
  let g=el.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,el.width,el.height);im.close()
  let result=await faceapi.detectSingleFace(el,new faceapi.TinyFaceDetectorOptions({inputSize:512,scoreThreshold:.32})).withFaceLandmarks(true)
  if(!result){$('aiStatus').textContent='没有检测到人脸，请试试单人正面、光线充足的照片。';return}
  let p=result.landmarks.positions,b=result.detection.box
  const sample=(x,y)=>{
   let n=Math.max(2,Math.floor(b.width*.07)),a=g.getImageData(Math.min(el.width-n,Math.max(0,x-n/2)),Math.min(el.height-n,Math.max(0,y-n/2)),n,n).data
   return '#'+[0,1,2].map(j=>{let sum=0;for(let i=j;i<a.length;i+=4)sum+=a[i];return Math.round(sum/(n*n)).toString(16).padStart(2,'0')}).join('')
  }
  pendingAvatar={skin:sample((p[36].x+p[30].x)/2,p[30].y),hair:sample(p[27].x,b.y-.06*b.height),top:sample(p[30].x,p[8].y+.34*b.height),eyes:Math.min(1.23,Math.max(.8,(p[45].x-p[36].x)/(.62*(p[16].x-p[0].x)))),bun:true}
  lookPreview();$('aiStatus').textContent='已生成卡通角色。可调发色、肤色和衣服后使用。'
 }catch(e){console.warn(e);$('aiStatus').textContent='模型加载失败，请确认已完整解压。'}
}
function lookPreview(){
 const a=pendingAvatar
 $('keepLook').disabled=false
 for(let n of ['skin','hair','top'])$('look'+n).value=a[n]
 $('bun').checked=a.bun
 $('lookPreview').innerHTML='<svg viewBox="0 0 120 130" style="width:170px;margin:auto"><ellipse cx="60" cy="117" rx="35" ry="9" fill="#c5b594"/><rect x="35" y="77" width="50" height="40" rx="16" fill="'+a.top+'"/><circle cx="60" cy="52" r="42" fill="'+a.hair+'"/><circle cx="44" cy="15" r="'+(a.bun?15:0)+'" fill="'+a.hair+'"/><ellipse cx="60" cy="59" rx="37" ry="32" fill="'+a.skin+'"/><ellipse cx="52" cy="31" rx="31" ry="13" fill="'+a.hair+'"/>'+[-1,1].map(i=>'<circle cx="'+(60+i*15*a.eyes)+'" cy="58" r="4" fill="#432e25"/>').join('')+'<path d="M54 71q6 7 12 0" fill="none" stroke="#442e29" stroke-width="2"/></svg>'
}
function resetLook(){
 pendingAvatar={...state.look||{skin:'#ffdfb9',hair:'#634335',top:'#ea9667',eyes:1,bun:true}}
 $('aiStatus').textContent='照片在本机处理，仅保存角色参数。';lookPreview()
}
const places={Birmingham:[52.48,-1.90],London:[51.51,-.13],Manchester:[53.48,-2.24],Hefei:[31.82,117.23],Wuhu:[31.35,118.43]}
let weatherNow=null,weatherId=0
function skyData(){
 let now=new Date(),[lat,lon]=state.coords||places.Birmingham
 if(!window.SunCalc)return {night:now.getHours()<7||now.getHours()>18,sun:0,moon:0}
 let times=SunCalc.getTimes(now,lat,lon),moon=SunCalc.getMoonTimes(now,lat,lon),sun=SunCalc.getPosition(now,lat,lon),luna=SunCalc.getMoonPosition(now,lat,lon)
 const fmt=d=>d&&Number.isFinite(+d)?d.toTimeString().slice(0,5):'—'
 return {night:sun.altitude<-.014,sun:sun.altitude,moon:luna.altitude,rise:fmt(times.sunrise),set:fmt(times.sunset),moonrise:fmt(moon.rise),moonset:fmt(moon.set)}
}
function climate(){
 let a=skyData(),night=lighting(),time=new Date(),w=weatherNow
 let place=Object.keys(places).find(k=>String(places[k])===String(state.coords||places.Birmingham))||'自设位置'
 $('skyStrip').classList.toggle('dark',night)
 $('skyStrip').innerHTML='<b>'+place+'　'+clock()+'</b><span>日出 '+a.rise+'　日落 '+a.set+'</span><span>月出 '+a.moonrise+'　月落 '+a.moonset+'</span><button class="tiny push" onclick="locationPanel()">'+(w?w.name+' '+w.temp+'°C · '+w.at:state.weather?'天气暂不可用':'地点与天气')+'</button>'
 document.body.classList.toggle('late',night)
 const mark=$('scene').querySelector('circle[cx="448"]')
 if(mark){let alt=night?a.moon:a.sun;mark.setAttribute('fill',night?'#fffce4':'#fff1aa');mark.setAttribute('cy',String(175-95*Math.sin(alt)));mark.style.opacity=alt>0||state.light?'1':'0'}
 if(spatial&&studio)studio.sky(a,night,w?.code)
}
function locationPanel(){
 let [lat,lon]=state.coords||places.Birmingham
 $('lat').value=lat;$('lon').value=lon;$('online').checked=!!state.weather;$('locationStatus').textContent='';$('locationBox').showModal()
}
function locate(){
 $('locationStatus').textContent='正在请求设备定位…'
 navigator.geolocation.getCurrentPosition(p=>{$('lat').value=p.coords.latitude.toFixed(2);$('lon').value=p.coords.longitude.toFixed(2);$('locationStatus').textContent='已填入近似位置。'},()=>$('locationStatus').textContent='定位不可用，请选择城市或填写经纬度。',{timeout:9000})
}
async function weather(){
 let n=++weatherId
 weatherNow=null
 if(state.weather){
  let [lat,lon]=state.coords||places.Birmingham
  try{
   let r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+lat.toFixed(2)+'&longitude='+lon.toFixed(2)+'&current=temperature_2m,weather_code&timezone=auto',{signal:AbortSignal.timeout(10000),credentials:'omit',referrerPolicy:'no-referrer'})
   let {current:c}=await r.json()
   if(n!==weatherId||!Number.isFinite(c.temperature_2m)||!Number.isFinite(c.weather_code))return
   let k=c.weather_code
   weatherNow={name:k===0?'晴':k<=3?'多云':k<50?'雾':k>=95?'雷雨':k>=71&&k<=77||k===85||k===86?'雪':'雨',code:k,temp:c.temperature_2m,at:clock()}
  }catch{if(n!==weatherId)return}
 }
 climate()
}
function safeLife(o){
 let a=o.look
 return (!a||['hair','skin','top'].every(k=>/^#[0-9a-f]{6}$/i.test(a[k]))&&Number.isFinite(a.eyes)&&a.eyes>=.7&&a.eyes<=1.4&&typeof a.bun==='boolean')&&(!o.coords||Array.isArray(o.coords)&&o.coords.length===2&&o.coords.every((v,i)=>Number.isFinite(v)&&Math.abs(v)<=(i?180:90)))&&(!o.layout||Array.isArray(o.layout)&&o.layout.length>=4&&o.layout.slice(0,4).every((v,i)=>v[0]===i)&&o.layout.slice(4).every(v=>v[0]>=4)&&o.layout.length<=30&&o.layout.every(v=>Array.isArray(v)&&v.length===5&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<100)&&Number.isInteger(v[0])&&v[0]>=0&&v[0]<=7&&v[4]>=.45&&v[4]<=1.6))
}
function wallPics(){return state.rows.filter(r=>r.pic&&r.pin)}
function showGallery(){
 $('prints').innerHTML=wallPics().map(r=>'<figure><img src="'+r.pic+'" onclick="zoom('+r.id+')"><small>'+r.d+'</small><br>'+esc(r.m.slice(0,48))+'<br><button class=tiny onclick="edit('+r.id+')">编辑</button> <button class=tiny onclick="find('+r.id+').pin=false;persist();render()">取下</button></figure>').join('')||'还没有照片。取下的照片可在清单的相片页找到。'
 if(!$('gallery').open)$('gallery').showModal()
}
async function postPhotos(el){
 el.disabled=true
 try{for(let f of [...el.files]){
  let pic=await shrink(f)
  state.rows.unshift({id:Date.now()*1000+(seq++%1000),k:11,d:day,s:clock(),e:'',m:f.name.replace(/\.[^.]+$/,''),pic,pin:true,done:false,n:0,u:'£'})
 }}catch{alert('有图片无法读取，请选择 JPG 或 PNG。')}finally{el.disabled=false;el.value='';persist();render()}
}
let building=false,itemIndex=0,historyPlan=[]
const original=()=>[[0,-1.52,-.92,0,1],[1,1.79,-2,0,1],[2,1.63,-.64,0,1],[3,.05,1.2,0,1]]
const furniture=['床','长书桌','办公椅','地毯','盆栽','小圆桌','落地灯','矮凳']
function track(){historyPlan.push(JSON.stringify(state.layout));if(historyPlan.length>35)historyPlan.shift()}
function buildMode(){
 mode(true);if(!spatial)return
 state.layout??=original();building=true;$('builder').hidden=false;selectItem(0)
}
function selectItem(i){
 itemIndex=i;$('furn').innerHTML=state.layout.map((r,j)=>'<option value="'+j+'">'+(j+1)+' · '+furniture[r[0]]+'</option>').join('')
 $('furn').value=i;studio.decorate(state.layout,i)
}
function alter(n){
 track();let r=state.layout[itemIndex]
 if(n===1)r[3]=(r[3]+1)%4
 if(n===2||n===3)r[4]=Math.min(1.6,Math.max(.5,r[4]+(n===2?.1:-.1)))
 if(n===4&&itemIndex>=4){state.layout.splice(itemIndex,1);itemIndex=0}
 selectItem(itemIndex)
}
function insertItem(k){if(state.layout.length>=30)return say('摆件已满');track();state.layout.push([k,-3,1.3,0,1]);selectItem(state.layout.length-1)}
function restoreLayout(){track();state.layout=original();selectItem(0)}
function undoLayout(){if(historyPlan.length){state.layout=JSON.parse(historyPlan.pop());selectItem(0)}}
function finishLayout(){building=false;$('builder').hidden=true;persist();refreshRoom()}
function playLife(i){
 if(building)finishLayout()
 if(!spatial)mode(true)
 if(!spatial)return
 clearTimeout(approaching);studio.play(i)
}
function resident(shirt){
 const a=state.look||{hair:'#634335',skin:'#ffdfb9',top:shirt,bun:true,eyes:1}
 const h=$('hero')
 h.querySelectorAll('.hair').forEach(o=>o.setAttribute('fill',a.hair))
 h.querySelector('.face').setAttribute('fill',a.skin)
 h.querySelector('.bun').style.display=a.bun?'':'none'
 h.querySelectorAll('.cloth').forEach(o=>o.setAttribute('fill',a.top))
 if($('gallery').open)showGallery()
 if(spatial&&studio)studio.home(a,state.layout||original(),wallPics().slice(0,6))
 climate()
}
function startLife(){
 $('cities').innerHTML=Object.keys(places).map(k=>'<button type=button class=tiny onclick="$(\'lat\').value=places.'+k+'[0];$(\'lon\').value=places.'+k+'[1]">'+k+'</button>').join('')
 weather();setInterval(weather,900000);setInterval(climate,60000)
}
