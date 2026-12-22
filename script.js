const $=s=>document.querySelector(s), nav=$('#nav'), menu=$('#menu');
const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.tagName==='A')setMenu(false)};
document.querySelectorAll('[data-service]').forEach(a=>a.onclick=()=>$('#service').value=a.dataset.service);
$('#form').onsubmit=e=>{
  e.preventDefault();
  const data=[...new FormData(e.target)].map(([k,v])=>[k,v.trim()]);
  const empty=data.find(([k,v])=>!v&&!['Destination','Message'].includes(k));
  if(empty){const el=e.target.elements[empty[0]];el.value='';el.reportValidity();return}
  const text='Hello Hamza Crane Service,\n\n'+data.map(([k,v])=>k+': '+(v||'-')).join('\n');
  location.href='https://wa.me/919027328191?text='+encodeURIComponent(text);
};
const box=$('#box');
document.querySelectorAll('.shot img').forEach(i=>i.parentElement.onclick=()=>{const b=box.querySelector('img');b.src=i.src;b.alt=i.alt;box.showModal()});
box.onclick=e=>{if(e.target.tagName!=='IMG')box.close()};
$('#year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('seen');io.unobserve(x.target)}}));
  document.querySelectorAll('section h2,.card').forEach(el=>{el.classList.add('reveal');io.observe(el)});
}
