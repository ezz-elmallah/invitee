/* ===========================================================
   INVITEE — Shared App Logic
   Mobile nav, scroll reveal, toast, FAQ accordion,
   favorites/recently-viewed (localStorage), share helpers.
=========================================================== */

/* ---------- Toast ---------- */
function showToast(msg, icon){
  let toast = document.querySelector('.toast');
  if(!toast){
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `${icon?`<i class="fa-solid ${icon}"></i>`:''}<span>${msg}</span>`;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(()=>toast.classList.remove('show'), 2600);
}
window.showToast = showToast;

/* ---------- Mobile nav ---------- */
function initMobileNav(){
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.mobile-nav');
  if(!toggle || !nav) return;
  const closeBtn = nav.querySelector('.mobile-nav-close');
  toggle.addEventListener('click', ()=>nav.classList.add('open'));
  closeBtn && closeBtn.addEventListener('click', ()=>nav.classList.remove('open'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>nav.classList.remove('open')));
}

/* ---------- Scroll reveal ---------- */
function initReveal(){
  const items = document.querySelectorAll('.reveal');
  if(!items.length) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); }
    });
  }, {threshold:0.15});
  items.forEach(el=>io.observe(el));
}

/* ---------- Sticky navbar shadow ---------- */
function initNavScroll(){
  const nav = document.querySelector('.navbar');
  if(!nav) return;
  window.addEventListener('scroll', ()=>{
    nav.style.boxShadow = window.scrollY > 8 ? 'var(--shadow-md)' : 'none';
  });
}

/* ---------- FAQ accordion ---------- */
function initFAQ(){
  document.querySelectorAll('.faq-item').forEach(item=>{
    const q = item.querySelector('.faq-q');
    q && q.addEventListener('click', ()=>{
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });
}

/* ---------- Favorites (localStorage) ---------- */
const FAV_KEY = 'invitee-favorites';
const RECENT_KEY = 'invitee-recent';

function getFavorites(){ return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); }
function toggleFavorite(id){
  let favs = getFavorites();
  if(favs.includes(id)) favs = favs.filter(f=>f!==id);
  else favs.push(id);
  localStorage.setItem(FAV_KEY, JSON.stringify(favs));
  return favs.includes(id);
}
function isFavorite(id){ return getFavorites().includes(id); }

function addRecentlyViewed(id){
  let recent = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
  recent = recent.filter(r=>r!==id);
  recent.unshift(id);
  recent = recent.slice(0,8);
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
}
function getRecentlyViewed(){ return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); }

window.InviteeStore = { getFavorites, toggleFavorite, isFavorite, addRecentlyViewed, getRecentlyViewed };

/* ---------- Share / Copy link ---------- */
async function shareInvitation(title, url){
  url = url || window.location.href;
  if(navigator.share){
    try{ await navigator.share({title, url}); return; }catch(e){ /* user cancelled */ return; }
  }
  copyLink(url);
}
function copyLink(url){
  url = url || window.location.href;
  navigator.clipboard.writeText(url).then(()=>{
    showToast('Link copied to clipboard', 'fa-check');
  }).catch(()=>{
    showToast('Could not copy link', 'fa-triangle-exclamation');
  });
}
window.shareInvitation = shareInvitation;
window.copyLink = copyLink;

/* ---------- Add to Calendar (.ics generation, fully client-side) ---------- */
function downloadICS({title, description, location, start, end}){
  const fmt = d => d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const ics = [
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Invitee//EN','BEGIN:VEVENT',
    `UID:${Date.now()}@invitee`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description||''}`,
    `LOCATION:${location||''}`,
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], {type:'text/calendar'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${title.replace(/\s+/g,'-')}.ics`;
  link.click();
  showToast('Calendar event downloaded', 'fa-calendar-check');
}
window.downloadICS = downloadICS;

/* ---------- Init on load ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  initMobileNav();
  initReveal();
  initNavScroll();
  initFAQ();
});
