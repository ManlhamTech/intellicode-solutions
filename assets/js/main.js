const toggle=document.querySelector('.nav-toggle');
const nav=document.getElementById('nav');
if(toggle){toggle.addEventListener('click',()=>{
  const expanded=toggle.getAttribute('aria-expanded')==='true';
  toggle.setAttribute('aria-expanded',String(!expanded));
  nav.style.display=expanded?'none':'flex';
});}
