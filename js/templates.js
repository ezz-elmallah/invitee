/* ===========================================================
   INVITEE — Template Data & Decoration Renderer
   20 templates across 7 categories. Each maps to one of 6
   hand-built decorative "styles" (SVG, no external assets)
   so every card looks distinct while staying lightweight.
=========================================================== */

const TEMPLATE_CATEGORIES = [
  {id:'wedding', name:'Wedding'},
  {id:'engagement', name:'Engagement'},
  {id:'birthday', name:'Birthday'},
  {id:'baby', name:'Baby & Kids'},
  {id:'graduation', name:'Graduation'},
  {id:'islamic', name:'Islamic Events'},
  {id:'corporate', name:'Corporate'},
];

/* decor = which SVG decoration generator to use
   palette = [bg, primary text, secondary, accent] */
const TEMPLATES = [
  {id:'luxury-gold-wedding', name:'Luxury Gold Wedding', category:'wedding', premium:true, decor:'gold', palette:['#15131f','#e8c873','#cdbb96','#d4af37'], font:"'Playfair Display', serif'"},
  {id:'floral-wedding', name:'Elegant Floral Wedding', category:'wedding', premium:true, decor:'floral', palette:['#fbf9f4','#3a3326','#7d7256','#b98d6f'], font:"'Playfair Display', serif"},
  {id:'arabic-wedding', name:'Arabic Wedding', category:'wedding', premium:true, decor:'arabesque', palette:['#0e3b34','#e9c46a','#cdd9c8','#e9c46a'], font:"'Playfair Display', serif"},
  {id:'islamic-wedding', name:'Islamic Wedding', category:'wedding', premium:false, decor:'arabesque', palette:['#0b2e3e','#d4af37','#bcd4d8','#d4af37'], font:"'Playfair Display', serif"},
  {id:'royal-wedding', name:'Royal Wedding', category:'wedding', premium:true, decor:'royal', palette:['#1b1330','#d4af37','#c9b8e8','#a78bfa'], font:"'Playfair Display', serif"},
  {id:'minimal-wedding', name:'Minimal Wedding', category:'wedding', premium:false, decor:'minimal', palette:['#faf9f6','#221f33','#6b6584','#221f33'], font:"'Playfair Display', serif"},
  {id:'beach-wedding', name:'Beach Wedding', category:'wedding', premium:false, decor:'beach', palette:['#eef7f7','#1f4e5f','#5a8a96','#e8b4bc'], font:"'Playfair Display', serif"},

  {id:'elegant-engagement', name:'Elegant Engagement', category:'engagement', premium:false, decor:'minimal', palette:['#fbf7f4','#2c2620','#8a7b68','#b98d6f'], font:"'Playfair Display', serif"},
  {id:'rose-gold-engagement', name:'Rose Gold Engagement', category:'engagement', premium:true, decor:'floral', palette:['#fdf0f1','#5c3a3e','#a9707a','#e8b4bc'], font:"'Playfair Display', serif"},
  {id:'modern-engagement', name:'Modern Engagement', category:'engagement', premium:false, decor:'royal', palette:['#f3f1fb','#221f33','#7c3aed','#a78bfa'], font:"'Playfair Display', serif"},

  {id:'kids-birthday', name:'Kids Birthday', category:'birthday', premium:false, decor:'playful', palette:['#fff7e6','#7a3b2e','#f4a261','#2a9d8f'], font:"'Plus Jakarta Sans', sans-serif"},
  {id:'adult-birthday', name:'Adult Birthday', category:'birthday', premium:false, decor:'gold', palette:['#15131f','#f4d35e','#cdbb96','#f4d35e'], font:"'Playfair Display', serif"},
  {id:'luxury-birthday', name:'Luxury Birthday', category:'birthday', premium:true, decor:'royal', palette:['#1b1330','#d4af37','#c9b8e8','#d4af37'], font:"'Playfair Display', serif"},

  {id:'baby-shower', name:'Baby Shower', category:'baby', premium:true, decor:'playful', palette:['#eef6fb','#2b4a5e','#9fd0e8','#f6b8c4'], font:"'Plus Jakarta Sans', sans-serif"},
  {id:'gender-reveal', name:'Gender Reveal', category:'baby', premium:false, decor:'playful', palette:['#fbf1f6','#4a2b3e','#f6b8c4','#9fd0e8'], font:"'Plus Jakarta Sans', sans-serif"},

  {id:'graduation-hs', name:'High School Graduation', category:'graduation', premium:false, decor:'corporate', palette:['#0e2540','#d4af37','#9fb3c8','#d4af37'], font:"'Playfair Display', serif"},
  {id:'graduation-uni', name:'University Graduation', category:'graduation', premium:true, decor:'corporate', palette:['#1a1a2e','#d4af37','#a8a8c8','#d4af37'], font:"'Playfair Display', serif"},

  {id:'ramadan-iftar', name:'Ramadan Iftar', category:'islamic', premium:false, decor:'arabesque', palette:['#1b1a3a','#e9c46a','#b9b6d6','#e9c46a'], font:"'Playfair Display', serif"},
  {id:'eid-celebration', name:'Eid Celebration', category:'islamic', premium:false, decor:'arabesque', palette:['#0e3b34','#f4d35e','#cdd9c8','#f4d35e'], font:"'Playfair Display', serif"},
  {id:'aqiqah', name:'Aqiqah', category:'islamic', premium:false, decor:'minimal', palette:['#f6f3ea','#3a3326','#8a7b68','#b98d6f'], font:"'Playfair Display', serif"},

  {id:'business-seminar', name:'Business Seminar', category:'corporate', premium:false, decor:'corporate', palette:['#0c1f3d','#ffffff','#9fb3c8','#4f86c6'], font:"'Plus Jakarta Sans', sans-serif"},
  {id:'conference', name:'Conference 2024', category:'corporate', premium:false, decor:'corporate', palette:['#101820','#ffffff','#9fa8b3','#7c3aed'], font:"'Plus Jakarta Sans', sans-serif"},
  {id:'grand-opening', name:'Grand Opening', category:'corporate', premium:true, decor:'royal', palette:['#1b1330','#ffffff','#c9b8e8','#a78bfa'], font:"'Plus Jakarta Sans', sans-serif"},
];

/* ---------- Decorative SVG backgrounds (procedural, original) ---------- */
function decorSVG(decor, palette){
  const [bg,,sec,acc] = palette;
  const defs = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${shade(bg,-6)}"/>
    </linearGradient></defs>`;
  const rect = `<rect width="300" height="400" fill="url(#g)"/>`;

  switch(decor){
    case 'floral':
      return `${defs}${rect}
        <g fill="none" stroke="${acc}" stroke-width="1.4" opacity="0.55">
          <path d="M20 20 Q40 10 55 25 Q40 35 20 20"/>
          <path d="M280 380 Q260 390 245 375 Q260 365 280 380"/>
          <circle cx="30" cy="35" r="4" fill="${acc}" stroke="none"/>
          <circle cx="270" cy="365" r="4" fill="${acc}" stroke="none"/>
        </g>
        <g opacity="0.7">
          ${leafCluster(26,30,acc,sec)} ${leafCluster(274,372,acc,sec,true)}
        </g>
        <rect x="14" y="14" width="272" height="372" fill="none" stroke="${sec}" stroke-width="1" opacity="0.4"/>`;
    case 'gold':
      return `${defs}${rect}
        <rect x="16" y="16" width="268" height="368" fill="none" stroke="${acc}" stroke-width="1.5"/>
        <rect x="22" y="22" width="256" height="356" fill="none" stroke="${acc}" stroke-width="0.5" opacity="0.6"/>
        <g stroke="${acc}" stroke-width="1" fill="none" opacity="0.85">
          <path d="M30 30 L30 60 M30 30 L60 30"/>
          <path d="M270 30 L270 60 M270 30 L240 30"/>
          <path d="M30 370 L30 340 M30 370 L60 370"/>
          <path d="M270 370 L270 340 M270 370 L240 370"/>
        </g>
        <circle cx="150" cy="60" r="3" fill="${acc}"/>`;
    case 'arabesque':
      return `${defs}${rect}
        <g stroke="${acc}" stroke-width="1" fill="none" opacity="0.5">
          ${Array.from({length:6}).map((_,i)=>`<path d="M${20+i*52} 380 Q${40+i*52} 350 ${20+i*52} 320 Q${0+i*52} 350 ${20+i*52} 380Z"/>`).join('')}
        </g>
        <circle cx="150" cy="55" r="22" fill="none" stroke="${acc}" stroke-width="1.3" opacity="0.8"/>
        <circle cx="150" cy="55" r="14" fill="none" stroke="${acc}" stroke-width="0.8" opacity="0.6"/>
        <rect x="14" y="14" width="272" height="372" fill="none" stroke="${acc}" stroke-width="1" opacity="0.4"/>`;
    case 'royal':
      return `${defs}${rect}
        <rect x="16" y="16" width="268" height="368" fill="none" stroke="${acc}" stroke-width="1.2"/>
        <path d="M150 28 L160 48 L182 48 L165 61 L172 82 L150 69 L128 82 L135 61 L118 48 L140 48 Z" fill="${acc}" opacity="0.9"/>
        <g stroke="${acc}" stroke-width="0.8" fill="none" opacity="0.5">
          <path d="M30 380 Q150 340 270 380"/>
        </g>`;
    case 'minimal':
      return `${defs}${rect}
        <line x1="150" y1="36" x2="150" y2="70" stroke="${acc}" stroke-width="1"/>
        <line x1="150" y1="330" x2="150" y2="364" stroke="${acc}" stroke-width="1"/>
        <circle cx="150" cy="200" r="1.6" fill="${acc}"/>`;
    case 'beach':
      return `${defs}${rect}
        <path d="M0 330 Q75 310 150 330 T300 330 V400 H0 Z" fill="${acc}" opacity="0.35"/>
        <path d="M0 350 Q75 335 150 350 T300 350 V400 H0 Z" fill="${sec}" opacity="0.45"/>
        <circle cx="245" cy="60" r="20" fill="${acc}" opacity="0.6"/>`;
    case 'playful':
      return `${defs}${rect}
        <circle cx="40" cy="40" r="14" fill="${acc}" opacity="0.8"/>
        <circle cx="260" cy="60" r="10" fill="${sec}" opacity="0.8"/>
        <circle cx="50" cy="360" r="10" fill="${sec}" opacity="0.7"/>
        <circle cx="255" cy="345" r="16" fill="${acc}" opacity="0.7"/>
        <path d="M0 0 L300 0 L300 18 Q150 36 0 18 Z" fill="${acc}" opacity="0.25"/>`;
    case 'corporate':
      return `${defs}${rect}
        <rect x="0" y="0" width="300" height="6" fill="${acc}"/>
        <rect x="0" y="394" width="300" height="6" fill="${acc}"/>
        <g opacity="0.18" stroke="${sec}" stroke-width="0.6">
          ${Array.from({length:8}).map((_,i)=>`<line x1="0" y1="${i*50}" x2="300" y2="${i*50}"/>`).join('')}
        </g>`;
    default:
      return `${defs}${rect}`;
  }
}
function leafCluster(x,y,acc,sec,flip=false){
  const s = flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${s},1)">
    <path d="M0 0 Q14 -10 26 0 Q14 8 0 0" fill="${acc}" opacity="0.55"/>
    <path d="M0 10 Q12 2 22 10 Q12 16 0 10" fill="${sec}" opacity="0.5"/>
  </g>`;
}
function shade(hex,amt){
  try{
    let c = hex.replace('#','');
    if(c.length===3) c = c.split('').map(x=>x+x).join('');
    const num = parseInt(c,16);
    let r=(num>>16)+amt, g=((num>>8)&0xff)+amt, b=(num&0xff)+amt;
    r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));
    return `#${(r<<16|g<<8|b).toString(16).padStart(6,'0')}`;
  }catch(e){return hex;}
}

/* ---------- Render a full thumbnail SVG (used in gallery cards) ---------- */
function renderTemplateThumb(tpl, data){
  data = data || {};
  const [bg,txt,sec] = tpl.palette;
  const title = data.title || categoryDefaultTitle(tpl.category);
  const names = data.names || 'Names Here';
  const date = data.date ? formatDateShort(data.date) : '24 . 08 . 2024';
  const isCouple = ['wedding','engagement'].includes(tpl.category);

  return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" font-family="${tpl.font}">
    ${decorSVG(tpl.decor, tpl.palette)}
    <text x="150" y="150" text-anchor="middle" font-size="11" letter-spacing="3" fill="${sec}" opacity="0.85">${esc(title.toUpperCase())}</text>
    ${isCouple ? `
      <text x="150" y="195" text-anchor="middle" font-size="26" fill="${txt}" font-style="italic">${esc(names.split('&')[0]?.trim()||names)}</text>
      <text x="150" y="220" text-anchor="middle" font-size="14" fill="${sec}">&amp;</text>
      <text x="150" y="250" text-anchor="middle" font-size="26" fill="${txt}" font-style="italic">${esc(names.split('&')[1]?.trim()||'')}</text>
    ` : `
      <text x="150" y="215" text-anchor="middle" font-size="24" fill="${txt}" font-weight="700">${esc(names)}</text>
    `}
    <text x="150" y="295" text-anchor="middle" font-size="12" letter-spacing="2" fill="${sec}">${esc(date)}</text>
  </svg>`;
}
function categoryDefaultTitle(cat){
  const map = {wedding:'The Wedding of', engagement:'Engagement Of', birthday:"You're Invited", baby:'Please Join Us', graduation:'Class of 2024', islamic:'Please Join Us', corporate:'You Are Invited'};
  return map[cat] || "You're Invited";
}
function formatDateShort(d){
  try{
    const dt = new Date(d);
    if(isNaN(dt)) return d;
    return dt.toLocaleDateString('en-GB',{day:'2-digit',month:'2-digit',year:'numeric'}).replace(/\//g,' . ');
  }catch(e){return d;}
}
function esc(str){
  return String(str).replace(/[&<>"']/g, s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}

function getTemplateById(id){ return TEMPLATES.find(t=>t.id===id); }

/* ===========================================================
   Gallery page controller (templates.html)
=========================================================== */
let galleryState = { category:'all', query:'', view:'all' };

function renderGallery(){
  const grid = document.getElementById('tplGrid');
  if(!grid) return;
  let list = TEMPLATES.slice();

  if(galleryState.view === 'favorites'){
    const favs = InviteeStore.getFavorites();
    list = list.filter(t=>favs.includes(t.id));
  } else if(galleryState.view === 'recent'){
    const recent = InviteeStore.getRecentlyViewed();
    list = recent.map(id=>getTemplateById(id)).filter(Boolean);
  }
  if(galleryState.category !== 'all'){
    list = list.filter(t=>t.category === galleryState.category);
  }
  if(galleryState.query.trim()){
    const q = galleryState.query.toLowerCase();
    list = list.filter(t=> t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  }

  if(!list.length){
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <i class="fa-regular fa-folder-open"></i>
      <p>No templates found. Try a different search or category.</p>
    </div>`;
    return;
  }

  grid.innerHTML = list.map(t=>{
    const favActive = InviteeStore.isFavorite(t.id) ? 'active' : '';
    return `
    <div class="tpl-card reveal in-view" data-id="${t.id}">
      <div class="tpl-thumb">
        ${t.premium ? `<span class="tpl-badge"><i class="fa-solid fa-crown"></i> Premium</span>` : ''}
        <button class="tpl-fav ${favActive}" data-fav="${t.id}" title="Save to favorites">
          <i class="fa-solid fa-heart"></i>
        </button>
        ${renderTemplateThumb(t)}
        <div class="tpl-overlay">
          <a href="builder.html?template=${t.id}" class="btn btn-primary btn-sm btn-block">Use This Template</a>
        </div>
      </div>
      <div class="tpl-info">
        <h4>${t.name}</h4>
        <span>${capitalize(t.category)}</span>
      </div>
    </div>`;
  }).join('');

  grid.querySelectorAll('[data-fav]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault(); e.stopPropagation();
      const active = InviteeStore.toggleFavorite(btn.dataset.fav);
      btn.classList.toggle('active', active);
      showToast(active ? 'Added to favorites' : 'Removed from favorites', 'fa-heart');
      if(galleryState.view === 'favorites') renderGallery();
    });
  });
  grid.querySelectorAll('.tpl-card').forEach(card=>{
    card.addEventListener('click', ()=>{
      InviteeStore.addRecentlyViewed(card.dataset.id);
    });
  });
}
function capitalize(s){ return s.charAt(0).toUpperCase()+s.slice(1); }

function initGalleryPage(){
  const grid = document.getElementById('tplGrid');
  if(!grid) return;

  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('category');
  if(catParam) galleryState.category = catParam;

  const chips = document.querySelectorAll('.chip[data-cat]');
  chips.forEach(chip=>{
    chip.addEventListener('click', ()=>{
      chips.forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      galleryState.category = chip.dataset.cat;
      renderGallery();
    });
    if(chip.dataset.cat === galleryState.category) { chips.forEach(c=>c.classList.remove('active')); chip.classList.add('active'); }
  });

  const search = document.getElementById('tplSearch');
  search && search.addEventListener('input', (e)=>{
    galleryState.query = e.target.value;
    renderGallery();
  });

  document.querySelectorAll('[data-view]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('[data-view]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      galleryState.view = btn.dataset.view;
      renderGallery();
    });
  });

  renderGallery();
}

document.addEventListener('DOMContentLoaded', initGalleryPage);
