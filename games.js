// All observations are synthetic and end at the decision point.
function scenario(id, level, seed) {
  let state = seed >>> 0
  const pick = n => (state = (Math.imul(state,1664525)+1013904223)>>>0) * n / 2**32 | 0
  const advanced = level === 'advanced', basic = level === 'basic'
  const base = 100 + pick(300), step = 2 + pick(9)
  const price = n => base + step*n
  if(id === 'candle'){
    const high=price(6), low=price(0)
    const close=price(pick(11)-2), open=price(1+pick(5))
    const top=Math.max(open,close)+pick(4)*step
    const bottom=Math.min(open,close)-pick(4)*step
    const rows=[[2,6,1,4].map(price),[4,5,0,2].map(price),[open,top,bottom,close]]
    const strong=Math.abs(close-open)*2>=top-bottom && top>bottom
    const volume=70+pick(81)
    const pass=(basic||strong)&&(!advanced||volume>=120)
    const answer=close>high&&pass?0:close<low&&pass?1:close>=low&&close<=high&&(top>high||bottom<low)?2:3
    return {rows,answer,options:['Breakout naik','Breakout turun','Wick keluar, close kembali','Bukti belum cukup'],
      rule:'O/H/L/C = buka, tertinggi, terendah, tutup. Bandingkan candle terakhir dengan rentang dua candle pertama. Breakout perlu close di luar.'+
      (basic?'':' Syarat tambahan breakout: body ≥ 50% rentang candle terakhir.')+(advanced?' Volume harus ≥ 120% rerata. Aktual '+volume+'%.':''),
      reason:'Rentang '+low+'–'+high+', close '+close+'. Body '+Math.abs(close-open)+' dari '+(top-bottom)+'. '+(advanced?'Volume '+volume+'%. ':'')+'Wick saja tidak mengonfirmasi breakout.'}
  }
  const h1=price(8),l1=price(2),h2=price(6+pick(5)),l2=price(pick(5))
  const close=price(pick(13)-1)
  const trend=h2>h1&&l2>l1?0:h2<h1&&l2<l1?1:2
  if(id==='structure'){
    const invalid=trend===0?close<l2:trend===1&&close>h2
    const bos=trend===0?close>h2:trend===1&&close<l2
    const answer=basic||trend===2?trend:invalid?3:advanced&&bos?4:trend
    const options=['Naik','Turun','Campuran / belum jelas','Tren batal','BOS searah'].slice(0,basic?3:advanced?5:4)
    return {answer,options,points:[h1,l1,h2,l2,...basic?[]:[close]],
      rule:'Pivot terkonfirmasi H1 → L1 → H2 → L2. Naik bila kedua pivot lebih tinggi, turun bila keduanya lebih rendah. Selain itu campuran.'+
      (basic?'':' Close terakhir di bawah L2 saat naik atau di atas H2 saat turun membatalkan tren.')+
      (advanced?' Pilih BOS jika close menembus pivot terakhir searah tren. Sentuhan tidak cukup.':''),
      reason:'ΔH '+(h2-h1)+', ΔL '+(l2-l1)+'. '+options[trend]+'. '+(basic||trend===2?'':('Close '+close+(trend===0?' dibanding support '+l2+' dan high '+h2:' dibanding resistance '+h2+' dan low '+l2)+'.'))}
  }
  const entry=price(6),stop=price(4),target=price(9+pick(5))
  const cost=basic?0:pick(3)+1, aligned=basic||pick(3)>0
  const budget=advanced?100*(step*2+pick(7)-2):Infinity
  const risk=entry-stop+cost,reward=target-entry-cost
  return {points:[stop,entry,target],answer:!aligned?1:risk*100>budget?2:reward<2*risk?3:0,
    options:['Ambil sesuai aturan','Lewati · arah konflik','Lewati · risiko melebihi batas','Lewati · reward kurang'],
    rule:'Long 100 saham. Stop → entry → target. Pilih kegagalan pertama: tren harian harus naik ('+(aligned?'naik':'turun')+'), risiko total '+(advanced?'≤ Rp'+budget:'tanpa batas latihan')+', reward bersih ≥ 2× risiko. Biaya pulang pergi Rp'+cost+'/saham pada setiap hasil.',
    reason:'Tren '+(aligned?'sesuai':'konflik')+'. Risiko = entry − stop + biaya = '+risk+' × 100. Reward = target − entry − biaya = '+reward+' vs minimum '+2*risk+' per saham. Ini uji aturan, bukan prediksi.'}
}
if(typeof module!=='undefined')module.exports=scenario
else for(const id of ['candle','structure','challenge']){
  const root=document.getElementById(id+'-lab')
  const get=k=>root.querySelector('[data-role='+k+']')
  const level=root.querySelector('select')
  let total=0,hits=0
  function start(){
    const seed=crypto.getRandomValues(new Uint32Array(1))[0]
    const q=scenario(id,level.value,seed)
    const values=q.rows?.flat()||q.points
    const min=Math.min(...values),max=Math.max(...values)
    const y=v=>140-120*(v-min)/(max-min)
    const label=q.rows?q.rows.map(r=>r.join('/')).join(' → '):values.join(' → ')
    const chart=get('chart')
    chart.setAttribute('aria-label',label)
    chart.innerHTML=q.rows?q.rows.map(([o,h,l,c],i)=>{
      const x=60+i*100
      return `<path stroke="currentColor" d="M${x} ${y(h)}V${y(l)}"/><rect x="${x-15}" y="${y(Math.max(o,c))}" width="30" height="${Math.max(1,Math.abs(y(o)-y(c)))}" fill="${c>=o?'#63c7ab':'#ed977f'}"/>`
    }).join(''):`<polyline fill="none" stroke="#e5b86d" stroke-width="3" points="${values.map((v,i)=>[20+i*280/(values.length-1),y(v)]).join(' ')}"/>`
    get('question').textContent=q.rule+' '+label
    get('feedback').textContent=''
    get('next').disabled=true
    const box=get('choices')
    box.replaceChildren()
    let done=false
    q.options.forEach((option,i)=>{
      const button=document.createElement('button')
      button.textContent=option
      button.onclick=()=>{
        if(done)return
        done=true
        const ok=i===q.answer
        hits+=Number(ok)
        get('score').textContent=hits+' / '+ ++total
        get('feedback').textContent=(ok?'Benar. ':'Pilihan '+option+' kurang tepat. Jawaban: '+q.options[q.answer]+'. ')+q.reason+' #'+seed
        for(const b of box.children)b.disabled=true
        get('next').disabled=false
        get('next').focus({preventScroll:true})
        window.pctProgressAward(id,ok,level.value)
      }
      box.append(button)
    })
  }
  get('next').onclick=()=>{start();get('choices').firstChild.focus()}
  level.onchange=start
  start()
}
