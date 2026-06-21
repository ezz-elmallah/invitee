/* ===========================================================
   INVITEE — Dark Mode Logic
=========================================================== */
(function(){
  const STORAGE_KEY = 'invitee-theme';

  function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }

  function initTheme(){
    const saved = localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  }

  function toggleTheme(){
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  initTheme();

  document.addEventListener('DOMContentLoaded', ()=>{
    document.querySelectorAll('[data-theme-toggle]').forEach(btn=>{
      btn.addEventListener('click', toggleTheme);
    });
  });

  window.InviteeTheme = { applyTheme, toggleTheme, initTheme };
})();
