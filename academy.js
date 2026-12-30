(()=>{
  const row=document.querySelector('#courses')
  const cards=[...row.children]
  function select(card){
    row.classList.add('has-choice')
    for(const item of cards){
      item.classList.toggle('selected',item===card)
      item.querySelector('.course-title button').setAttribute('aria-pressed',String(item===card))
    }
  }
  for(const card of cards){
    const heading=card.querySelector('.course-title')
    const button=document.createElement('button')
    button.type='button'
    button.textContent=heading.textContent
    button.setAttribute('aria-pressed','false')
    heading.replaceChildren(button)
    card.addEventListener('click',()=>{
      select(card)
      if(row.scrollWidth>row.clientWidth){
        row.scrollBy({left:distance(card),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
      }
    })
    card.addEventListener('focusin',()=>select(card))
  }
  function distance(card){
    const bounds=card.getBoundingClientRect()
    return bounds.left+bounds.width/2-row.getBoundingClientRect().left-row.clientWidth/2
  }
  let timer
  row.addEventListener('scroll',()=>{
    clearTimeout(timer)
    timer=setTimeout(()=>select(cards.reduce((a,b)=>Math.abs(distance(a))<Math.abs(distance(b))?a:b)),120)
  },{passive:true})
})()
