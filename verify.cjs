const assert=require('node:assert'),fs=require('fs')
let elements={},document={getElementById(id){return elements[id]??={style:{},reset(){},showModal(){},close(){},focus(){},files:[]}}},indexedDB={open(){return {}}}
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
;(async()=>{
db={transaction(){return {objectStore(){return {put(){}}}}}}
room();render();assert($('scene').innerHTML.includes("svg"));
async function put(k,m,s,e='',n=0,u='£'){
add(k);$('memo').value=m;$('start').value=s;$('end').value=e;$('num').value=n;$('unit').value=u;await $('entry').onsubmit({preventDefault(){}})
}
await put(0,'abc\\ndef','11:00');assert.equal(state.rows.length,2);toggle(state.rows[0].id);
await put(1,'reading','09:00','11:30');await put(1,'review','10:00','12:00');await put(8,'tea','12:00','',6.5);await put(8,'food','13:00','',18,'¥')
go(offset(day,-1));await put(7,'sleep','23:00','07:30');await put(5,'mask','22:30')
go(today());visit(4);assert($('content').innerHTML.includes('mask'));assert.equal(minutes(7),450);assert.equal(minutes(1),180);assert.equal(money(list()),'£6.50 · ¥18.00');assert(valid(JSON.parse(JSON.stringify(state))));for(let i=0;i<5;i++)tab(i);console.log('PASS');process.exit()
})()
`)
