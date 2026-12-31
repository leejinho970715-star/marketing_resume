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
/* '다'·'요'로 끝나는 문장 뒤 줄바꿈: 본문 텍스트 전반 */
const runSentenceBreaks=()=>{const sel='main p,main li,main dd,main td,main blockquote,main figcaption,main div,footer p';const unused=''main p,main li,main dd,main td,main blockquote,main figcaption,footer p';document.querySelectorAll(sel).forEach(el=>{const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(node=>{if(!/[다요]\.[ \t]+\S/.test(node.nodeValue))return;const parts=node.nodeValue.split(/(?<=[다요]\.)[ \t]+(?=\S)/);if(parts.length<2)return;const frag=document.createDocumentFragment();parts.forEach((part,i)=>{if(i)frag.appendChild(document.createElement('br'));frag.appendChild(document.createTextNode(part))});node.replaceWith(frag)})})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',runSentenceBreaks);else runSentenceBreaks()
