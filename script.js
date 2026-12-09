const menuButton=document.querySelector('.menu-button');
const nav=document.querySelector('#nav');
menuButton?.addEventListener('click',()=>{
  const isOpen=nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded',String(isOpen));
  menuButton.setAttribute('aria-label',isOpen?'Close menu':'Open menu');
});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('is-open');menuButton?.setAttribute('aria-expanded','false');
}));
document.querySelector('#year').textContent=String(new Date().getFullYear());
