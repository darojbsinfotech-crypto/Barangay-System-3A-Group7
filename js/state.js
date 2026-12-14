// Central state + shared helpers. Data survives page-to-page navigation via window.name (no localStorage); a reload resets it.
const navType=performance.getEntriesByType('navigation')[0]?.type;
const D=/^\{/.test(window.name)&&navType!='reload'?JSON.parse(window.name):structuredClone(SEED);
addEventListener('pagehide', () => {
  window.name=JSON.stringify(D)
});

const $=(s, r=document) => r.querySelector(s), esc=s => String(s??'').replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c])), ini=n => n.replace('Hon. ', '').split(' ').map(w => w[0]).slice(0, 2).join('');
const BC={
  Pending:'y',
  Processing:'bl',
  Approved:'g',
  Rejected:'r',
  Released:'gr',
  Open:'y',
  'Under Mediation':'bl',
  Settled:'g',
  Escalated:'r',
  Active:'g',
  Inactive:'gr',
  Event:'bl',
  Health:'g',
  Advisory:'y',
  Emergency:'r'
};

const ICONS={
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  dashboard:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  clipboard:'<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 4.5h6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1zM8 10h8M8 14h8M8 18h5"/>',
  megaphone:'<path d="m3 11 18-5v12L3 13z"/><path d="M11.6 15.4 13 21H8l-1.6-7.4M5 13.6V18h4"/>',
  building:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 21V9h6v12M7 7h.01M12 7h.01M17 7h.01M7 12h.01M17 12h.01"/>',
  chart:'<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',
  admin:'<circle cx="10" cy="7" r="4"/><path d="M3 21a7 7 0 0 1 14 0M18 13l3 1.5v2.6c0 1.5-1 2.7-3 3.2-2-.5-3-1.7-3-3.2v-2.6z"/>',
  logout:'<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  pencil:'<path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16z"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>',
  pin:'<path d="M12 17v5M5 8h14l-2-5H7L5 8zM8 8v5l-3 3h14l-3-3V8"/>',
  printer:'<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  close:'<path d="m18 6-12 12M6 6l12 12"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  checkCircle:'<circle cx="12" cy="12" r="10"/><path d="m8 12 2.5 2.5L16 9"/>',
  alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  package:'<path d="m12 3 9 5-9 5-9-5zM3 8v9l9 5 9-5V8M12 13v9"/>',
  inbox:'<path d="M4 4h16l2 11v5H2v-5zM2 15h6l2 3h4l2-3h6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  pinOff:'<path d="m2 2 20 20M16 3l5 5-4 1-4 4M8 8l8 8M5 19l5-5"/>',
  calendarClock:'<rect x="3" y="4" width="13" height="16" rx="2"/><path d="M7 2v4M12 2v4M3 9h13"/><circle cx="18" cy="16" r="4"/><path d="M18 14v2l1 1"/>'
};

const icon=(name, size=18) => `<svg class="icon" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.file}</svg>`;
const badge=s => `<span class="b ${BC[s]||'gr'}">${esc(s)}</span>`;
const kpiRow=items => `<section class="kpi-grid" aria-label="Key metrics">${items.map(([label, value, glyph])=>`<div class="kpi-card"><span class="kpi-icon">${icon(glyph, 20)}</span><div><span class="kpi-label">${esc(label)}</span><strong>${esc(value)}</strong></div></div>`).join('')}</section>`;
const nid=k => k=='requests'?'REQ-'+Date.now().toString().slice(-6):k=='blotters'?'BL-'+Date.now().toString().slice(-6):Math.max(0, ...D[k].map(x => x.id))+1;
function toast(m){
  const t=document.createElement('div');
  t.className='toast';
  t.innerHTML=icon('checkCircle', 16);
  const text=document.createElement('span');
  text.textContent=m;
  t.append(text);
  $('#toasts').append(t);
  setTimeout(() => t.remove(), 2600)
}

let M=null;
function showM(t, body, save, label='Save'){
  M={t, body, save, label};
  drawM()
}

function closeM(){
  M=null;
  drawM()
}

function drawM(){
  $('#modal').innerHTML=M?`<div class=bd onclick="if(event.target==this)closeM()"><div class=md role=dialog aria-modal=true><div class=mh><h3>${M.t}</h3><button class=x onclick=closeM() aria-label=Close>✕</button></div><div class=mb>${M.body}</div><div class=mf><button class=btn onclick=closeM()>${M.save?'Cancel':'Close'}</button>${M.save?`<button class="btn p" onclick=M.save()>${M.label}</button>`:''}</div></div></div>`:''
}

addEventListener('keydown', e => e.key=='Escape'&&closeM());
const confirmD=(m, fn) => showM('Please confirm', `<p>${m}</p>`, fn, 'Delete');
const kv=(r, lab={}) => `<dl class=kv>${Object.entries(r).map(([k,v])=>`<dt>${lab[k]||k}</dt><dd>${typeof v=='boolean'?(v?'Yes':'No'):esc(v)}</dd>`).join('')}</dl>`;
function formHTML(F, v={}, id='f'){
  return `<form id=${id} novalidate onsubmit="return false">${F.map(f=>{const x=v[f.k]??'',n=`name=${f.k} id=${id}-${f.k}`;return `<label><span>${f.l}${f.r?'<b class=req> *</b>':''}</span>${f.t=='select'?`<select ${n}>${f.o.map(o=>`<option ${o==x?'selected':''}>${o}</option>`).join('')}</select>`:f.t=='textarea'?`<textarea ${n} rows=3 placeholder="${f.p||''}">${esc(x)}</textarea>`:`<input ${n} type=${f.t||'text'} value="${esc(x)}" placeholder="${f.p||''}" ${f.min?'min='+f.min:''} ${f.max?'max='+f.max:''}>`}<small class=err></small></label>`}).join('')}</form>`
}

function readForm(F, id='f'){
  let ok=1, o={};
  F.forEach(f => {
    const e=$(`#${id} [name=${f.k}]`), er=e.parentNode.querySelector('.err');
    let v=e.value.trim(), m='';
    if(f.r&&!v)m='This field is required';
    else if(f.t=='number'&&v&&(v<0||v>120))m='Enter a valid number';
    else if(f.t=='email'&&v&&!/^\S+@\S+\.\S+$/.test(v))m='Enter a valid email address';
    else if(f.min&&v&&v<f.min)m='Date cannot be in the past';
    else if(f.max&&v>f.max)m='Date cannot be in the future';
    er.textContent=m;
    if(m)ok=0;
    o[f.k]=f.t=='number'&&v!==''?+v:v
  });
  return ok?o:null
}

function tog(id){
  document.querySelectorAll('.menu').forEach(m => m.id!=id&&m.classList.remove('show'));
  $('#'+id).classList.toggle('show')
}

addEventListener('click', e => {
  if(!e.target.closest('.dd'))document.querySelectorAll('.menu').forEach(m => m.classList.remove('show'))
});
