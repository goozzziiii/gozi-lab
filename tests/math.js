const assert=require('node:assert/strict')
const {calculate,tools}=require('../quant')
const scenario=require('../games')
const sample={q:105,p:1200,a:2,b:3,k:600,n:95,f:200,w:30,d:80,t:10}
const answers=[
 [157,1,57,.5,800],[70,0,70,0,1800],[262,2,62,.5,94200,840],
 [8400,7560,1120],[262,2,62,.5,480],[262,2,62,.5,480],
 [157,1,57,.5,900,94700,97850/157.5],[200,2,0,0,916]
]
Object.keys(tools).forEach((name,i)=>{
 const input=i===1?{...sample,a:3,b:2}:sample
 const actual=Object.values(calculate(name,input))
 assert.equal(actual.length,answers[i].length)
 actual.forEach((x,j)=>assert(Math.abs(x-answers[i][j])<1e-8,name))
 assert.throws(()=>calculate(name,{...input,q:0}))
})
for(const level of ['basic','intermediate','advanced']){
 for(const id of ['candle','structure']){
  const outcomes=new Set()
  for(let seed=0;seed<3000;seed++){
   const q=scenario(id,level,seed)
   let expected
   if(q.rows){
    for(const [o,h,l,c] of q.rows)assert(l<=Math.min(o,c)&&Math.max(o,c)<=h)
    const [a,b,[o,h,l,c]]=q.rows
    const hi=Math.max(a[1],b[1]),lo=Math.min(a[2],b[2])
    const ok=level==='basic'||Math.abs(o-c)/(h-l)>=.5&&
      (level!=='advanced'||Number(q.rule.match(/Aktual (\d+)/)[1])>=120)
    expected=c>hi||c<lo?ok?Number(c<lo):3:h>hi||l<lo?2:3
   }else if(id==='structure'){
    const [a,b,c,d,e]=q.points
    const direction=Math.sign(c-a)
    expected=direction&&direction===Math.sign(d-b)?Number(direction<0):2
    if(expected!==2){
     if(direction*(e-(direction>0?d:c))<0)expected=3
     else if(level==='advanced'&&direction*(e-(direction>0?c:d))>0)expected=4
    }
   }
   assert.equal(q.answer,expected,id+' '+seed)
   outcomes.add(expected)
  }
  console.log(id,level,[...outcomes])
 }
}
const html=require('fs').readFileSync('index.html','utf8')
function extract(name,end){
 const start=html.indexOf('function '+name+'(')
 return Function('return '+html.slice(start,html.indexOf(end,start)))()
}
const size=extract('size','const f=document')
const simulate=extract('simulate','const f=document')
assert.equal(size(10000000,1,1000,950,0,0).lots,20)
assert.equal(size(10000000,1,1000,950,.15,.25).lots,18)
assert.equal(size(10000000,1,1000,1000,0,0),null)
for(const p of [0,1]){
 const s=simulate(p,2,0,10,.01,5)
 assert.equal(s.lossProbability,1-p)
 assert(Math.abs(s.terminal[1]-(p?1.02:.99)**10)<1e-9)
}
const keys={
 basic:['10','Uptrend','Rp100.000','45%','Buy limit 1.000','FOMO'],
 intermediate:['Rp21.000','Belum terkonfirmasi','30 lot','+0,2R','Terjual di bawah harga stop','Jeda dan periksa batas rugi'],
 advanced:['25%','Struktur harian belum batal','2,5%','6,4%','Order jual belum terisi','Tetapkan kriteria pembatalan sebelum masuk']
}
for(const [level,key] of Object.entries(keys)){
 const prompts=new Set()
 for(let seed=0;seed<3000;seed++){
  const q=scenario('challenge',level,seed)
  prompts.add(q.rule)
  assert.equal(q.options[q.answer],key[seed%6])
  assert.equal(new Set(q.options).size,3)
  assert(q.reason.length>40 && !q.points && !q.rows)
 }
 assert.equal(prompts.size,6)
 console.log('knowledge',level,prompts.size)
}
