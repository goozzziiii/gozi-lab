const field=id=>document.getElementById(id)
const key=crypto.randomUUID()
for(const button of document.querySelectorAll('button')){
  button.onclick=async()=>{
    const action=button.id
    const output=document.querySelector('output')
    output.textContent='…'
    try{
      const response=await fetch('/api',{method:'POST',
        headers:{'Content-Type':'application/json',Authorization:'Bearer '+field('token').value},
        body:JSON.stringify({action,key,batch:'demo',method:field('method').value,
          invoice:field('invoice').value,amount:Number(field('amount').value),reference:field('reference').value})})
      if(!response.ok)throw Error()
      const data=await response.json()
      if(data.invoice)field('invoice').value=data.invoice
      output.textContent=[data].flat().map(o=>[
        o.invoice,o.method+' · Rp'+o.amount,o.status,
        'Batas reservasi '+new Date(o.expires*1000).toLocaleString('id-ID'),o.reference
      ].join('\n')).join('\n')
    }catch{output.textContent='Permintaan ditolak. Periksa akses, kuota, invoice dan transaksi.'}
  }
}
