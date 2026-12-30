const tools={
 'Stock Split':'q p a b',
 'Reverse Stock Split':'q p a b',
 'Rights Issue':'q p a b k',
 'Cash Dividend':'q p d t',
 'Stock Dividend':'q p a b',
 'Bonus Shares':'q p a b',
 'Warrant':'q p a b k w f',
 'Average Down/Up':'q p n k f'
}
const labels={
 q:'Jumlah saham / waran dimiliki',p:'Harga cum / saham acuan / rata-rata lama (Rp)',
 a:'Unit lama / waran',b:'Saham hasil / tambahan',k:'Harga tebus / beli per saham (Rp)',
 w:'Harga beli per waran (Rp)',f:'Total biaya transaksi baru (Rp)',n:'Saham dibeli',
 d:'Dividen per saham (Rp)',t:'Pajak (%)'
}
function calculate(name,values){
 const {q,p,a,b,k,n,d,t,w,f}=values
 for(const field of tools[name].split(' ')){
  const v=values[field]
  if(!Number.isFinite(v)||v<0||v>1e10||(!'tfw'.includes(field)&&!v)||
    ('qabn'.includes(field)&&!Number.isInteger(v)))throw Error('Periksa nilai positif dan jumlah unit bulat.')
 }
 if(t>100||d>p||a*b>Number.MAX_SAFE_INTEGER||q*b>Number.MAX_SAFE_INTEGER||
    name==='Stock Split'&&b<=a||name==='Reverse Stock Split'&&b>=a)
   throw Error('Periksa rasio, batas angka, pajak atau dividen.')
 const result={}
 function shares(count,remainder=0){
   result['Saham utuh']=count
   result['Lot penuh (100)']=Math.floor(count/100)
   result['Odd lot (saham)']=count%100
   result['Pecahan terpisah']=remainder
 }
 if(name==='Cash Dividend'){
   result['Bruto']=q*d
   result['Neto']=q*d*(1-t/100)
   result['Harga ex teoretis']=p-d
 }else if(name==='Average Down/Up'){
   shares(q+n)
   result['Rata-rata baru']=(q*p+n*k+f)/(q+n)
 }else{
   const whole=Math.floor(q*b/a),fraction=(q*b%a)/a
   if(name==='Warrant'){
     shares(whole,fraction)
     result['Nilai intrinsik per waran']=Math.max(0,p-k)*b/a
     result['Dana tebus teoretis + biaya']=q*b/a*k+f
     result['Impas saham saat jatuh tempo']=k+(q*w+f)*a/(q*b)
   }else{
     const split=name.endsWith('Split'),rights=name==='Rights Issue'
     shares(whole+(split?0:q),fraction)
     if(rights)result['Dana tebus saham utuh']=whole*k
     result['Harga ex teoretis']=(a*p+(rights?b*k:0))/(split?b:a+b)
   }
 }
 if(Object.values(result).some(x=>!Number.isFinite(x)||x>Number.MAX_SAFE_INTEGER))throw Error('Nilai terlalu besar.')
 return result
}
if(typeof module!=='undefined')module.exports={tools,calculate}
else{
 const form=document.querySelector('#actions')
 const list=document.querySelector('#calculator-list')
 const out=form.querySelector('output')
 let active
 for(const name of Object.keys(tools)){
   const button=document.createElement('button')
   button.textContent=name
   button.setAttribute('aria-controls','actions')
   button.setAttribute('aria-pressed','false')
   button.onclick=()=>{
     if(active!==name)show(name)
     form.querySelector('h4').focus()
   }
   list.append(button)
 }
 function show(name){
   active=name
   form.querySelector("#meaning").textContent=({
     "Rights Issue":"Harga ex memperhitungkan dana baru dari penebusan hak.",
     "Cash Dividend":"Dividen neto adalah jumlah yang diterima setelah pajak.",
     "Warrant":"Harga impas mencakup harga beli waran, biaya, dan harga tebus.",
     "Average Down/Up":"Rata-rata baru memperhitungkan jumlah saham dan biaya pembelian."
   })[name] || "Jumlah saham berubah, tetapi nilai total teoretis tetap sama sebelum pembulatan."
   for(const button of list.children)button.setAttribute('aria-pressed',String(button.textContent===name))
   form.hidden=false
   form.querySelector('h4').textContent=name
   out.textContent=''
   const fields=form.querySelector('div')
   fields.replaceChildren()
   for(const field of tools[active].split(' ')){
     const label=document.createElement('label'),input=document.createElement('input')
     label.textContent=labels[field]
     Object.assign(input,{type:'number',required:true,min:0,step:'any',name:field})
     if('tf'.includes(field))input.value=0
     label.append(input)
     fields.append(label)
   }
 }

 show(Object.keys(tools)[0])
 form.oninput=()=>out.textContent=''
 form.onsubmit=e=>{
   e.preventDefault()
   try{
     const result=calculate(active,Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,Number(v)])))
     out.textContent=Object.entries(result).map(([k,v])=>k+' · '+v.toLocaleString('id-ID',{maximumFractionDigits:8})).join('\n')
   }catch(error){out.textContent=error.message}
 }
}
