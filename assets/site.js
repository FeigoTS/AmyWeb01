(() => {
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');
  const closeMenu = () => { links?.classList.remove('is-open'); toggle?.setAttribute('aria-expanded','false'); };
  toggle?.addEventListener('click', () => {const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded',String(open)); links.classList.toggle('is-open',open);});
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown', e => {if(e.key==='Escape' && toggle?.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus();}});
  let keyboardNavigation = false;
  document.addEventListener('keydown', e => {if(e.key === 'Tab')keyboardNavigation = true;});
  document.addEventListener('pointerdown', () => {keyboardNavigation = false;});
  document.addEventListener('focusin', e => {
    if(!keyboardNavigation || e.target.closest('header') || e.target.classList.contains('skip-link'))return;
    requestAnimationFrame(() => {
      const r=e.target.getBoundingClientRect(), top=document.querySelector('header.nav').getBoundingClientRect().bottom+16;
      if(r.top<top)window.scrollBy({top:r.top-top,behavior:'instant'});
      else if(r.bottom>innerHeight-20)window.scrollBy({top:r.bottom-innerHeight+20,behavior:'instant'});
    });
  });
})();
