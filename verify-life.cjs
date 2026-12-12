const fs=require('fs'),assert=require('node:assert/strict')
eval(fs.readFileSync('life.js','utf8')+`
const pad=n=>String(n).padStart(2,'0')
let cn=parseBill('支付 成 功\\n小 屋 咖啡 店\\n实 付 金额 ¥28.60\\n优惠 金额 ¥3.50\\n2026 年 12 月 10 日 18:25\\n账户 余额 ¥100.00')
assert.deepEqual(cn,{amount:28.6,name:'小屋咖啡店',unit:'¥',date:'2026-12-10',time:'18:25'})
assert.equal(parseBill('Coffee\\nTOTAL £7.40\\nChange £12.60').amount,7.4)
assert(safeLife({}));assert(safeLife({layout:original()}));assert(!safeLife({layout:[]}))
console.log('Life checks passed')
`)
