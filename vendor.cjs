// Run after npm ci --ignore-scripts to make an offline release.
const fs=require('fs'),root='node_modules/',out='offline/'
fs.mkdirSync(out,{recursive:true})
const copy=(p,n)=>fs.copyFileSync(root+p,out+n)
const bin=p=>fs.readFileSync(root+p).toString('base64')
const face='@vladmandic/face-api/',t='tesseract.js/',m=face+'model/'
for(let path of ['suncalc','tesseract.js','tesseract.js-core','@vladmandic/face-api'])copy(path+(path==='tesseract.js'?'/LICENSE.md':'/LICENSE'),path.split('/').pop()+'.LICENSE')
copy('suncalc/suncalc.js','sky.js')
copy(t+'dist/tesseract.min.js','ocr.js')
for(let n of ['worker.min.js','tesseract.min.js'])copy(t+'dist/'+n+'.LICENSE.txt',n+'.LICENSE.txt')
copy(face+'dist/face-api.js','face.js')
let models={}
for(let n of ['tiny_face_detector_model','face_landmark_68_tiny_model'])models[n]=[JSON.parse(fs.readFileSync(root+m+n+'-weights_manifest.json'))[0].weights,bin(m+n+'.bin')]
fs.writeFileSync(out+'models.js','window.faceData='+JSON.stringify(models))
let pack={worker:bin(t+'dist/worker.min.js'),core:bin('tesseract.js-core/tesseract-core-lstm.wasm.js')}
for(let n of ['eng','chi_sim'])pack[n]=bin('@tesseract.js-data/'+n+'/4.0.0_best_int/'+n+'.traineddata.gz')
fs.writeFileSync(out+'data.js','window.ocrData='+JSON.stringify(pack))
