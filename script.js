const menuBtn=document.getElementById('menuBtn');
const mainNav=document.getElementById('mainNav');
if(menuBtn&&mainNav){
  menuBtn.addEventListener('click',()=>{
    const opened=mainNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded',String(opened));
    menuBtn.textContent=opened?'✕':'☰';
  });
  mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    mainNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded','false');
    menuBtn.textContent='☰';
  }));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();
const backTop=document.getElementById('backTop');
if(backTop){
  window.addEventListener('scroll',()=>backTop.classList.toggle('show',window.scrollY>400));
  backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}
const form=document.getElementById('contactForm');
if(form){
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity()) return;
    const name=document.getElementById('fullName').value.trim();
    const email=document.getElementById('email').value.trim();
    const interest=document.getElementById('interest').value;
    const message=document.getElementById('message').value.trim();
    const text=`Hello CareRise Humanitarian and Empowerment Foundation.%0A%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0AEnquiry: ${encodeURIComponent(interest)}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/2347031059394?text=${text}`,'_blank','noopener');
  });
}
