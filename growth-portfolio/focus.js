(()=>{function reveal(hash){
  if(!hash||hash==='#')return
  let target=document.getElementById(hash.slice(1)),changed=false
  for(let node=target;node;node=node.parentElement)if(node.tagName==='DETAILS'&&!node.open){node.open=true;changed=true}
  if(changed)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))
 }
 document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(link)reveal(link.hash)},true)
 addEventListener('hashchange',()=>reveal(location.hash));reveal(location.hash)
 document.querySelectorAll('details.more-proof').forEach(d=>d.addEventListener('toggle',()=>{requestAnimationFrame(()=>window.ScrollTrigger?.refresh())}))
 let closed=[]
 addEventListener('beforeprint',()=>{closed=[...document.querySelectorAll('details:not([open])')];closed.forEach(d=>d.open=true)})
 addEventListener('afterprint',()=>{closed.forEach(d=>d.open=false);closed=[]})
})()

document.addEventListener('toggle',e=>{if(e.target.matches('details'))requestAnimationFrame(()=>window.ScrollTrigger?.refresh())},true)
