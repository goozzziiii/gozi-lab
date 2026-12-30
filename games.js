// Each entry contains a prompt, correct answer, two distractors and rationale.
const knowledge={
  basic:[
    ['Bid terbaik 990, ask terbaik 1.000. Berapa spread dalam rupiah?', '10','990','995','Spread adalah selisih ask dan bid. Angka 995 merupakan titik tengah.'],
    ['Dua swing high berurutan 110 lalu 120. Swing low 90 lalu 100. Struktur apa yang terlihat?', 'Uptrend','Downtrend','Lower high','High dan low sama-sama naik. Struktur ini tidak menjamin harga berikutnya.'],
    ['Modal Rp10 juta dengan batas risiko 1% per posisi. Berapa anggaran rugi?', 'Rp100.000','Rp10.000','Rp1.000.000','Kalikan modal dengan 0,01. Anggaran risiko berbeda dari nilai beli posisi.'],
    ['Dari 40 transaksi, 18 untung dan sisanya rugi. Berapa win rate sampel?', '45%','55%','40%','18 dibagi 40 sama dengan 0,45. Sampel ini belum menentukan peluang masa depan.'],
    ['Ingin membeli tanpa membayar lebih dari 1.000. Jenis order mana yang membatasi harga beli?', 'Buy limit 1.000','Market buy','Buy stop-market 1.000','Limit membatasi harga eksekusi. Order bisa tidak terisi meski harga menyentuh batas.'],
    ['Harga melonjak dan Anda mengejar tanpa sinyal karena takut tertinggal. Bias apa yang paling sesuai?', 'FOMO','Anchoring','Hindsight bias','FOMO memicu keputusan karena takut melewatkan peluang. Periksa kembali syarat masuk sebelum bertindak.']
  ],
  intermediate:[
    ['Beli 500 saham pada 1.000 dan jual pada 1.050. Total biaya Rp4.000. Berapa laba bersih?', 'Rp21.000','Rp25.000','Rp29.000','Selisih 50 × 500 menghasilkan Rp25.000 bruto. Kurangi biaya satu kali.'],
    ['Aturan breakout memerlukan close di atas resistance 1.200. High 1.220 dan close 1.200. Kesimpulan?', 'Belum terkonfirmasi','Breakout terkonfirmasi','Tren turun terkonfirmasi','Close tepat pada batas belum melewatinya. Wick tidak cukup dan tidak membuktikan pembalikan.'],
    ['Anggaran rugi Rp150.000. Entry 1.000, stop 950, 100 saham per lot. Tanpa biaya atau gap, berapa lot maksimum?', '30 lot','3 lot','150 lot','Risiko per lot 50 × 100 = Rp5.000. Bagi anggaran dengan risiko per lot.'],
    ['Peluang menang 40%, hasil menang +2R dan kalah −1R. Berapa ekspektasi per transaksi sebelum biaya?', '+0,2R','−0,2R','+0,8R','Ekspektasi = 0,4 × 2R − 0,6 × 1R. R adalah satu unit risiko.'],
    ['Sell stop-market terpicu saat pasar melompat turun melewati stop. Risiko utama?', 'Terjual di bawah harga stop','Pasti terjual tepat di stop','Otomatis menjadi limit order','Stop memicu market order. Likuiditas pada harga yang tersedia menentukan hasil aktual.'],
    ['Setelah rugi, trader menggandakan posisi hanya agar cepat impas. Respons sesuai disiplin risiko?', 'Jeda dan periksa batas rugi','Perlebar stop agar tidak rugi lagi','Tambah posisi sampai impas','Dorongan membalas kerugian bukan sinyal baru. Tinjau batas risiko sebelum mempertimbangkan transaksi lain.']
  ],
  advanced:[
    ['Pada awal periode ekuitas turun 20% dari puncak. Berapa return dari saldo kini untuk kembali ke puncak tanpa arus kas?', '25%','20%','16%','Dari 100 menjadi 80, perlu 20 dibagi 80. Basis persentase berubah setelah drawdown.'],
    ['Harian membentuk higher high dan higher low. Intraday membentuk lower low, tetapi low harian terlindungi belum ditembus. Aturan invalidasi harian memerlukan close harian di bawah low itu. Apa kesimpulannya?', 'Struktur harian belum batal','Pembalikan harian sudah pasti','Sinyal long intraday terkonfirmasi','Pisahkan kerangka waktu. Pelemahan intraday saja tidak memenuhi syarat invalidasi harian atau sinyal masuk.'],
    ['Dua posisi berisiko 1% dan 1,5% dari modal awal yang sama. Keduanya terkena stop tepat sesuai rencana tanpa biaya. Berapa total kerugian?', '2,5%','1,5%','1,25%','Dengan basis sama, jumlahkan kedua risiko. Korelasi memengaruhi peluang rugi bersama, bukan jumlah saat keduanya terjadi.'],
    ['Peluang menang tetap 60% per transaksi independen. Berapa peluang tiga transaksi berikutnya semuanya rugi?', '6,4%','21,6%','40%','Peluang rugi 0,4. Dengan independensi, kalikan 0,4 tiga kali. Asumsi ini belum tentu berlaku di pasar.'],
    ['Sell stop-limit dengan stop 1.000 dan limit 990 sudah terpicu. Bid terbaik hanya 970. Apa yang terjadi saat itu?', 'Order jual belum terisi','Terjual di 970','Pasti terjual di 990','Limit jual menolak harga di bawah 990. Setelah terpicu, order masih memerlukan pembeli yang memenuhi batas.'],
    ['Trader hanya mencatat berita pendukung tesis sambil mengabaikan bukti tandingan. Intervensi mana yang paling langsung mengurangi confirmation bias?', 'Tetapkan kriteria pembatalan sebelum masuk','Naikkan target setelah berita positif','Ulas hanya transaksi yang untung','Kriteria yang ditetapkan lebih dulu membantu menilai bukti yang menyangkal tesis secara konsisten.']
  ]
}
function quiz(level,index,random){
  const [rule,key,b,c,reason]=knowledge[level][index]
  const options=[key,b,c]
  for(let i=2;i>0;i--){
    const j=random(i+1)
    ;[options[i],options[j]]=[options[j],options[i]]
  }
  return {rule,options,answer:options.indexOf(key),reason}
}
// All observations are synthetic and end at the decision point.
function scenario(id, level, seed) {
  let state = seed >>> 0
  const pick = n => (state = (Math.imul(state,1664525)+1013904223)>>>0) * n / 2**32 | 0
  if(id==='challenge')return quiz(level,seed%knowledge[level].length,pick)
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
}
if(typeof module!=='undefined')module.exports=scenario
else for(const id of ['candle','structure','challenge']){
  const root=document.getElementById(id+'-lab')
  const get=k=>root.querySelector('[data-role='+k+']')
  const level=root.querySelector('select')
  let total=0,hits=0
  const decks={}
  function start(){
    if(id==='challenge'){
      const key=level.value
      if(!decks[key]?.length)decks[key]=knowledge[key].map((_,i)=>i)
      const deck=decks[key]
      const slot=Math.floor(Math.random()*deck.length)
      const index=deck[slot]
      ask(quiz(key,index,n=>Math.floor(Math.random()*n)),'',()=>deck.splice(slot,1))
      return
    }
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
    ask(q,' #'+seed)
  }
  function ask(q,suffix,onAnswer){
    if(id==='challenge')get('question').textContent=q.rule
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
        onAnswer?.()
        const ok=i===q.answer
        hits+=Number(ok)
        get('score').textContent=hits+' / '+ ++total
        get('feedback').textContent=(ok?'Benar. ':'Pilihan '+option+' kurang tepat. Jawaban: '+q.options[q.answer]+'. ')+q.reason+suffix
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
