/* ===========================================================
   INVITEE — Invitation Builder
=========================================================== */

const BUILDER_KEY = 'invitee-current-invitation';

const FONT_OPTIONS = [
  {id:'playfair', label:'Playfair Display', stack:"'Playfair Display', serif"},
  {id:'cormorant', label:'Cormorant Garamond', stack:"'Cormorant Garamond', serif"},
  {id:'jakarta', label:'Plus Jakarta Sans', stack:"'Plus Jakarta Sans', sans-serif"},
];

let builderData = {
  templateId: 'minimal-wedding',
  title: 'The Wedding of',
  names: 'Agsa & Hamza',
  date: '2024-08-24',
  time: '17:00',
  address: 'Grand Hall, City Center',
  description: 'We joyfully invite you to celebrate our special day with us.',
  font: 'playfair',
  fontSize: 26,
  textColor: '',
  bgColor: '',
  photo: null,
};

function loadBuilderState(){
  const params = new URLSearchParams(window.location.search);
  const tplId = params.get('template');
  const saved = JSON.parse(localStorage.getItem(BUILDER_KEY) || 'null');
  if(saved) builderData = Object.assign({}, builderData, saved);
  if(tplId) builderData.templateId = tplId;
}
function saveBuilderState(){
  localStorage.setItem(BUILDER_KEY, JSON.stringify(builderData));
}

function currentTemplate(){
  return getTemplateById(builderData.templateId) || TEMPLATES[0];
}

function renderCanvas(){
  const canvas = document.getElementById('invitationCanvas');
  if(!canvas) return;
  const tpl = currentTemplate();
  const [bg, txt, sec] = tpl.palette;
  const bgColor = builderData.bgColor || bg;
  const textColor = builderData.textColor || txt;
  const fontStack = (FONT_OPTIONS.find(f=>f.id===builderData.font) || FONT_OPTIONS[0]).stack;
  const isCouple = ['wedding','engagement'].includes(tpl.category);

  canvas.style.background = bgColor;
  canvas.style.fontFamily = fontStack;
  canvas.style.color = textColor;

  canvas.innerHTML = `
    <div style="position:absolute;inset:0;z-index:0;">${decorSVG(tpl.decor, [bgColor, textColor, sec, tpl.palette[3]])}</div>
    <div style="position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:14px;">
      ${builderData.photo ? `<img src="${builderData.photo}" style="width:90px;height:90px;border-radius:50%;object-fit:cover;border:3px solid ${tpl.palette[3]};margin-bottom:6px;" />` : ''}
      <div style="font-size:11px;letter-spacing:3px;opacity:.85;text-transform:uppercase;">${esc(builderData.title)}</div>
      ${isCouple ? `
        <div style="font-size:${builderData.fontSize}px;font-style:italic;line-height:1.3;">${esc(builderData.names)}</div>
      ` : `
        <div style="font-size:${builderData.fontSize}px;font-weight:700;line-height:1.25;">${esc(builderData.names)}</div>
      `}
      <div style="font-size:13px;letter-spacing:2px;opacity:.9;">${formatDateShort(builderData.date)}${builderData.time? ' • '+formatTime(builderData.time):''}</div>
      <div style="font-size:12px;opacity:.75;max-width:240px;">${esc(builderData.address)}</div>
      ${builderData.description ? `<div style="font-size:12px;opacity:.7;max-width:260px;font-style:italic;margin-top:6px;">${esc(builderData.description)}</div>` : ''}
    </div>
  `;
}

function formatTime(t){
  try{
    const [h,m] = t.split(':');
    const hour = ((+h+11)%12)+1;
    return `${hour}:${m} ${+h<12?'AM':'PM'}`;
  }catch(e){return t;}
}

function bindField(id, key, evt='input'){
  const el = document.getElementById(id);
  if(!el) return;
  el.value = builderData[key] || '';
  el.addEventListener(evt, ()=>{
    builderData[key] = el.value;
    renderCanvas(); saveBuilderState();
  });
}

function initBuilder(){
  const canvas = document.getElementById('invitationCanvas');
  if(!canvas) return;
  loadBuilderState();

  bindField('fieldTitle','title');
  bindField('fieldNames','names');
  bindField('fieldDate','date');
  bindField('fieldTime','time');
  bindField('fieldAddress','address');
  bindField('fieldDescription','description');

  const fontSelect = document.getElementById('fieldFont');
  if(fontSelect){
    fontSelect.innerHTML = FONT_OPTIONS.map(f=>`<option value="${f.id}">${f.label}</option>`).join('');
    fontSelect.value = builderData.font;
    fontSelect.addEventListener('change', ()=>{ builderData.font = fontSelect.value; renderCanvas(); saveBuilderState(); });
  }

  const fontSize = document.getElementById('fieldFontSize');
  if(fontSize){
    fontSize.value = builderData.fontSize;
    fontSize.addEventListener('input', ()=>{ builderData.fontSize = +fontSize.value; renderCanvas(); saveBuilderState(); });
  }

  const textColor = document.getElementById('fieldTextColor');
  if(textColor){
    textColor.addEventListener('input', ()=>{ builderData.textColor = textColor.value; renderCanvas(); saveBuilderState(); });
  }
  const bgColor = document.getElementById('fieldBgColor');
  if(bgColor){
    bgColor.addEventListener('input', ()=>{ builderData.bgColor = bgColor.value; renderCanvas(); saveBuilderState(); });
  }
  document.querySelectorAll('.swatch[data-bg]').forEach(sw=>{
    sw.addEventListener('click', ()=>{
      document.querySelectorAll('.swatch[data-bg]').forEach(s=>s.classList.remove('active'));
      sw.classList.add('active');
      builderData.bgColor = sw.dataset.bg;
      renderCanvas(); saveBuilderState();
    });
  });

  const upload = document.getElementById('photoUpload');
  const uploadZone = document.getElementById('uploadZone');
  if(upload && uploadZone){
    uploadZone.addEventListener('click', ()=>upload.click());
    upload.addEventListener('change', (e)=>{
      const file = e.target.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = ()=>{
        builderData.photo = reader.result;
        renderCanvas(); saveBuilderState();
        showToast('Photo added', 'fa-image');
      };
      reader.readAsDataURL(file);
    });
  }

  const tplSelect = document.getElementById('fieldTemplate');
  if(tplSelect){
    tplSelect.innerHTML = TEMPLATES.map(t=>`<option value="${t.id}">${t.name}</option>`).join('');
    tplSelect.value = builderData.templateId;
    tplSelect.addEventListener('change', ()=>{
      builderData.templateId = tplSelect.value;
      renderCanvas(); saveBuilderState();
    });
  }

  // Tabs
  document.querySelectorAll('.builder-tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      document.querySelectorAll('.builder-tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.builder-panel-section').forEach(s=>s.style.display='none');
      const target = document.getElementById(tab.dataset.tab);
      if(target) target.style.display='block';
    });
  });

  // Downloads
  document.getElementById('btnDownloadPNG')?.addEventListener('click', ()=>downloadCanvasAsImage('invitationCanvas', builderData.names));
  document.getElementById('btnDownloadPDF')?.addEventListener('click', ()=>downloadCanvasAsPDF('invitationCanvas', builderData.names));
  document.getElementById('btnGoPreview')?.addEventListener('click', ()=>{
    saveBuilderState();
    window.location.href = 'preview.html';
  });

  renderCanvas();
}

/* ---------- Export helpers (html2canvas + jsPDF via CDN) ---------- */
function downloadCanvasAsImage(elId, name){
  const el = document.getElementById(elId);
  if(!el || !window.html2canvas) return;
  showToast('Preparing image…', 'fa-spinner');
  html2canvas(el, {scale:3, useCORS:true, backgroundColor:null}).then(canvas=>{
    const link = document.createElement('a');
    link.download = `${(name||'invitation').replace(/\s+/g,'-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Image downloaded', 'fa-download');
  });
}

function downloadCanvasAsPDF(elId, name){
  const el = document.getElementById(elId);
  if(!el || !window.html2canvas || !window.jspdf) return;
  showToast('Preparing PDF…', 'fa-spinner');
  html2canvas(el, {scale:3, useCORS:true, backgroundColor:null}).then(canvas=>{
    const { jsPDF } = window.jspdf;
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({orientation:'portrait', unit:'pt', format:[canvas.width/3, canvas.height/3]});
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width/3, canvas.height/3);
    pdf.save(`${(name||'invitation').replace(/\s+/g,'-')}.pdf`);
    showToast('PDF downloaded', 'fa-file-pdf');
  });
}
window.downloadCanvasAsImage = downloadCanvasAsImage;
window.downloadCanvasAsPDF = downloadCanvasAsPDF;
window.getBuilderData = ()=>builderData;

document.addEventListener('DOMContentLoaded', initBuilder);
