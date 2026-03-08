(function(){
  const qs = (s) => document.querySelector(s);

  // Mobile menu
  const toggle = qs('.nav__toggle');
  const menu = qs('#navMenu');
  if (toggle && menu){
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Quick Exit: open neutral page & try to stop the current one
  const quickExit = qs('#quickExitBtn');
  if (quickExit){
    quickExit.addEventListener('click', () => {
      window.open('https://www.google.com', '_self');
      // Some browsers block window close; we still attempt to replace page.
    });
  }

  // Demo local-save form (no server)
  const demoForm = qs('#demoForm');
  const demoSaved = qs('#demoSaved');
  if (demoForm){
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(demoForm).entries());
      localStorage.setItem('gbv_demo_report', JSON.stringify({ data, savedAt: new Date().toISOString() }));
      if (demoSaved) demoSaved.textContent = 'Saved on this device (demo only).';
      demoForm.reset();
    });
  }

  const planForm = qs('#planForm');
  const planSaved = qs('#planSaved');
  if (planForm){
    planForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(planForm).entries());
      localStorage.setItem('gbv_safety_plan', JSON.stringify({ data, savedAt: new Date().toISOString() }));
      if (planSaved) planSaved.textContent = 'Saved on this device (demo only).';
    });
  }
})();
