const NAV=[
  ['dashboard', 'Dashboard', 'dashboard'],
  ['residents', 'Residents', 'users'],
  ['requests', 'Certificate Requests', 'file'],
  ['blotters', 'Blotter/Complaints', 'clipboard'],
  ['announcements', 'Announcements', 'megaphone'],
  ['officials', 'Officials', 'building'],
  ['reports', 'Reports', 'chart'],
  ['settings', 'Settings', 'settings']
];
const S={tab:'dashboard', q:{}, sort:{}, pg:{}, f:{}, ch:'type'};
const set=(r, s) => {
  r.status=s;
  r.upd=today
}, A=(k, l, show, fn) => ({k, l, show, fn}), inn=(r, a) => a.includes(r.status);

const T={
  residents:{
    h:'Residents',
    t:'Resident',
    fl:{purok:PU, status:['Active', 'Inactive']},
    cols:[
      ['name', 'Name', r => `<span class=av>${ini(r.name)}</span>${esc(r.name)}`],
      ['age', 'Age'],
      ['gender', 'Gender'],
      ['purok', 'Purok / Zone'],
      ['contact', 'Contact'],
      ['status', 'Status', r => badge(r.status)]
    ],
    F:[
      {k:'name', l:'Full name', r:1, p:'e.g. Ana Sample'},
      {k:'age', l:'Age', t:'number', r:1},
      {k:'gender', l:'Gender', t:'select', o:['Female', 'Male']},
      {k:'purok', l:'Purok / Zone', t:'select', o:PU},
      {k:'contact', l:'Contact number', r:1, p:'0900-000-0000'},
      {k:'address', l:'Address', r:1},
      {k:'status', l:'Status', t:'select', o:['Active', 'Inactive']}
    ]
  },
  requests:{
    h:'Certificate Requests',
    t:'Request',
    tabs:RS,
    fl:{type:TYPES},
    def:{upd:today, pickup:''},
    cols:[
      ['id', 'Ref No.'],
      ['resident', 'Resident'],
      ['type', 'Type'],
      ['purpose', 'Purpose'],
      ['date', 'Date'],
      ['status', 'Status', r => badge(r.status)]
    ],
    F:[
      {k:'resident', l:'Resident name', r:1},
      {k:'type', l:'Certificate type', t:'select', o:TYPES},
      {k:'purpose', l:'Purpose', r:1},
      {k:'date', l:'Date', t:'date', r:1},
      {k:'status', l:'Status', t:'select', o:RS}
    ],
    x:[
      A('pr', 'Process', r => r.status=='Pending', r => set(r, 'Processing')),
      A('ap', 'Approve', r => inn(r, ['Pending', 'Processing']), r => set(r, 'Approved')),
      A('rj', 'Reject', r => inn(r, ['Pending', 'Processing']), r => set(r, 'Rejected')),
      A('rl', 'Release', r => r.status=='Approved', r => set(r, 'Released'))
    ]
  },
  blotters:{
    h:'Blotter / Complaints',
    t:'Case',
    fl:{status:BS, type:IT},
    cols:[
      ['id', 'Case No.'],
      ['complainant', 'Complainant'],
      ['respondent', 'Respondent'],
      ['type', 'Incident'],
      ['date', 'Date'],
      ['status', 'Status', r => badge(r.status)]
    ],
    F:[
      {k:'complainant', l:'Complainant', r:1},
      {k:'respondent', l:'Respondent', r:1},
      {k:'type', l:'Incident type', t:'select', o:IT},
      {k:'date', l:'Date', t:'date', r:1},
      {k:'status', l:'Status', t:'select', o:BS},
      {k:'details', l:'Details', t:'textarea'}
    ],
    x:[
      A('md', 'Mediate', r => r.status=='Open', r => r.status='Under Mediation'),
      A('st', 'Settle', r => inn(r, ['Open', 'Under Mediation']), r => r.status='Settled'),
      A('es', 'Escalate', r => inn(r, ['Open', 'Under Mediation']), r => r.status='Escalated')
    ]
  },
  announcements:{
    h:'Announcements',
    t:'Announcement',
    fl:{cat:['Event', 'Health', 'Advisory', 'Emergency']},
    def:{pinned:false},
    card:r => `<div class=card-kicker>${badge(r.cat)}${r.pinned?`<span class=pinned-label title=Pinned>${icon('pin',14)} Pinned</span>`:''}</div><h4>${esc(r.title)}</h4><p class=help>${esc(r.body)}</p><span class=card-meta>${icon('calendar',14)}${r.date}</span>`,
    F:[
      {k:'title', l:'Title', r:1},
      {k:'cat', l:'Category', t:'select', o:['Event', 'Health', 'Advisory', 'Emergency']},
      {k:'body', l:'Message', t:'textarea', r:1},
      {k:'date', l:'Date', t:'date', r:1}
    ],
    x:[A('pin', 'Pin/Unpin', () => 1, r => r.pinned=!r.pinned)]
  },
  officials:{
    h:'Officials',
    t:'Official',
    fl:{position:['Punong Barangay', 'Kagawad', 'SK Chairperson', 'Barangay Secretary', 'Barangay Treasurer']},
    card:r => `<div class="row official-card"><span class="av lg">${ini(r.name)}</span><div><h4>${esc(r.name)}</h4><small>${r.position}</small></div></div><p class=help>Term ${r.term} · ${r.contact}</p>`,
    F:[
      {k:'name', l:'Full name', r:1},
      {
        k:'position',
        l:'Position',
        t:'select',
        o:['Punong Barangay', 'Kagawad', 'SK Chairperson', 'Barangay Secretary', 'Barangay Treasurer']
      },
      {k:'term', l:'Term', r:1},
      {k:'contact', l:'Contact', r:1}
    ]
  }
};

function getRows(k){
  const q=(S.q[k]||'').toLowerCase(), f=S.f[k]||{}, s=S.sort[k];
  let r=D[k].filter(x => (!q||Object.values(x).join(' ').toLowerCase().includes(q))&&Object.entries(f).every(([a, v]) => !v||x[a]==v));
  if(s)r.sort((a, b) => (a[s.k]>b[s.k]?1:-1)*s.d);
  else if(k=='announcements')r.sort((a, b) => b.pinned-a.pinned);
  return r
}

function sec(k){
  const c=T[k], f=S.f[k]||{};
  const shell=c.card?'collection':'card';
  return `<div class=bar><h2>${c.h}</h2><span class=sp></span><button class="btn p" onclick="openForm('${k}')">${icon('plus',16)} Add ${c.t}</button></div>`+
  summaryFor(k)+
  (c.tabs?`<div class=tabs>${['All',...c.tabs].map(t=>`<button class="${(f.status||'All')==t?'on':''}" onclick="setF('${k}','status','${t=='All'?'':t}')">${t}<i>${t=='All'?D[k].length:D[k].filter(x=>x.status==t).length}</i></button>`).join('')}</div>`:'')+
  `<div class=${shell}><div class=tools><input class=search value="${esc(S.q[k])}" placeholder="Search ${c.h.toLowerCase()}…" aria-label=Search oninput="setQ('${k}',this.value)">${Object.entries(c.fl||{}).map(([a,o])=>`<select aria-label="${a}" onchange="setF('${k}','${a}',this.value)"><option value="">All ${a}</option>${o.map(v=>`<option ${f[a]==v?'selected':''}>${v}</option>`).join('')}</select>`).join('')}<span class=cnt id=cnt></span></div><div id=rows></div></div>`
}

function summaryFor(k){
  if(k=='residents'){
    const active=D.residents.filter(r=>r.status=='Active').length;
    return kpiRow([['Total residents',D.residents.length,'users'],['Active',active,'checkCircle'],['Inactive',D.residents.length-active,'user'],['Puroks represented',new Set(D.residents.map(r=>r.purok)).size,'building']])
  }
  if(k=='requests'){
    return kpiRow([['Total requests',D.requests.length,'file'],['Pending',D.requests.filter(r=>r.status=='Pending').length,'clock'],['Processing',D.requests.filter(r=>r.status=='Processing').length,'clipboard'],['Released',D.requests.filter(r=>r.status=='Released').length,'checkCircle']])
  }
  if(k=='blotters'){
    return kpiRow([['Total cases',D.blotters.length,'clipboard'],['Open',D.blotters.filter(r=>r.status=='Open').length,'alert'],['Under mediation',D.blotters.filter(r=>r.status=='Under Mediation').length,'users'],['Settled',D.blotters.filter(r=>r.status=='Settled').length,'checkCircle']])
  }
  if(k=='announcements'){
    return kpiRow([['Total announcements',D.announcements.length,'megaphone'],['Pinned',D.announcements.filter(a=>a.pinned).length,'pin'],['Emergency alerts',D.announcements.filter(a=>a.cat=='Emergency').length,'alert'],['Scheduled',D.announcements.filter(a=>a.date>=today).length,'calendarClock']])
  }
  if(k=='officials'){
    return kpiRow([['Officials',D.officials.length,'users'],['Kagawads',D.officials.filter(r=>r.position=='Kagawad').length,'building'],['Positions represented',new Set(D.officials.map(r=>r.position)).size,'clipboard'],['Contacts listed',D.officials.filter(r=>r.contact).length,'user']])
  }
  return ''
}

const setQ=(k, v) => {
  S.q[k]=v;
  S.pg[k]=1;
  drawRows(k)
}, setF=(k, a, v) => {

  (S.f[k]=S.f[k]||{})[a]=v;
  S.pg[k]=1;
  go(S.tab)
};

function sortBy(k, c){
  const s=S.sort[k];
  S.sort[k]=s&&s.k==c?{k:c, d:-s.d}:{k:c, d:1};
  drawRows(k)
}

function drawRows(k){
  const c=T[k], r=getRows(k), n=Math.ceil(r.length/10)||1, pg=S.pg[k]=Math.min(S.pg[k]||1, n), p=r.slice((pg-1)*10, pg*10), s=S.sort[k];
  $('#cnt').textContent=r.length+(r.length==1?' result':' results');
  const iconActions=x=>[['v','View','eye'],['e','Edit','pencil'],['d','Delete','trash']].map(a=>`<button class="ic action-icon" title="${a[1]}" aria-label="${a[1]}" onclick="act('${k}','${a[0]}','${x.id}')">${icon(a[2],16)}</button>`).join('');
  const primaryActions=x=>(c.x||[]).filter(a=>a.show(x)).map(a=>`<button class="btn sm" onclick="act('${k}','${a.k}','${x.id}')">${a.l}</button>`).join('');
  const ac=x=>`<div class=acts>${primaryActions(x)}${iconActions(x)}</div>`;
  let h=!p.length?`<div class=empty><span>${icon('folder',30)}</span><b>No records found</b><small>Try a different search or filter.</small></div>`:c.card?`<div class=grid>${p.map(x=>`<article class=ci>${c.card(x)}<footer class=card-footer><div class=primary-actions>${primaryActions(x)}</div><div class=acts>${iconActions(x)}</div></footer></article>`).join('')}</div>`:`<div class=tw><table><thead><tr>${c.cols.map(l=>`<th><button onclick="sortBy('${k}','${l[0]}')">${l[1]}${s&&s.k==l[0]?(s.d>0?' ▲':' ▼'):''}</button></th>`).join('')}<th>Actions</th></tr></thead><tbody>${p.map(x=>`<tr>${c.cols.map(l=>`<td>${l[2]?l[2](x):esc(x[l[0]])}</td>`).join('')}<td>${ac(x)}</td></tr>`).join('')}</tbody></table></div>`;
  h+=`<div class=pg><span class=help>Page ${pg} of ${n}</span><div>${Array.from({length:n},(_,i)=>`<button class="${i+1==pg?'on':''}" onclick="S.pg['${k}']=${i+1};drawRows('${k}')">${i+1}</button>`).join('')}</div></div>`;
  $('#rows').innerHTML=h
}

function act(k, a, id){
  const c=T[k], r=D[k].find(x => x.id==id);
  if(a=='v')showM(c.t+' details', kv(r, {id:'ID', ...Object.fromEntries(c.F.map(f => [f.k, f.l]))}));
  else if(a=='e')openForm(k, r);
  else if(a=='d')confirmD(`Delete this ${c.t.toLowerCase()}? This cannot be undone.`, () => {
    D[k]=D[k].filter(x => x!==r);
    closeM();
    toast(c.t+' deleted');
    go(S.tab)
  });
  else{
    c.x.find(z => z.k==a).fn(r);
    toast(c.t+' updated');
    go(S.tab)
  }
}

function openForm(k, r){
  const c=T[k];
  showM((r?'Edit ':'Add ')+c.t, formHTML(c.F, r||{date:today, ...c.def}), () => {
    const v=readForm(c.F);
    if(!v)return;
    if(r)Object.assign(r, v);
    else D[k].unshift({id:nid(k), ...c.def, ...v});
    closeM();
    toast(c.t+(r?' updated':' added'));
    go(S.tab)
  })
}

function chart(){
  const g=S.ch, L=g=='type'?TYPES:RS, v=L.map(l => D.requests.filter(x => x[g]==l).length), m=Math.max(1, ...v), w=400/L.length;
  return `<svg viewBox="0 0 400 165" role=img aria-label="Requests chart">${v.map((n,i)=>{const h=n/m*100;return `<rect x="${i*w+w*.2}" y="${125-h}" width="${w*.6}" height="${h}" rx="4" fill="#4f46e5"/><text x="${i*w+w/2}" y="${119-h}" text-anchor="middle" font-size="12">${n}</text><text x="${i*w+w/2}" y="145" text-anchor="middle" font-size="9" fill="#64748b">${L[i].replace('Certificate of ','Cert. ')}</text>`}).join('')}</svg>`
}

function dash(){
  const R=D.requests, n=s => R.filter(x => x.status==s).length, st=[
    ['Total Residents', D.residents.length, 'users'],
    ['Pending Requests', n('Pending'), 'clock'],
    ['Approved Today', R.filter(x => x.status=='Approved'&&x.upd==today).length, 'checkCircle'],
    ['Open Blotters', D.blotters.filter(x => x.status=='Open').length, 'clipboard']
  ];
  return `<div class=bar><h2>Dashboard</h2></div>${kpiRow(st)}<div class=g2><div class=card><div class=row><h3>Requests overview</h3><span class=sp></span><div class=tabs>${['type','status'].map(c=>`<button class="${S.ch==c?'on':''}" onclick="S.ch='${c}';go('dashboard')">By ${c}</button>`).join('')}</div></div>${chart()}</div><div class=card><h3>Recent announcements</h3>${D.announcements.slice(0,5).map(a=>`<div class=li>${badge(a.cat)}<b>${esc(a.title)}</b><small>${a.date}</small></div>`).join('')}</div></div><div class=card><div class=row><h3>Recent requests</h3><span class=sp></span><button class="btn sm" onclick="go('requests')">View all ${icon('arrowRight',14)}</button></div><div class=tw><table><tbody>${R.slice(0,6).map(r=>`<tr><td>${r.id}</td><td>${esc(r.resident)}</td><td>${r.type}</td><td>${badge(r.status)}</td></tr>`).join('')}</tbody></table></div></div>`
}

const repData=o => D[o.type].filter(x => !x.date||((!o.from||x.date>=o.from)&&(!o.to||x.date<=o.to)));
function repTbl(d){
  const g={};
  d.forEach(x => g[x.status]=(g[x.status]||0)+1);
  return `<table><thead><tr><th>Status</th><th>Count</th><th>Share</th></tr></thead><tbody>${Object.entries(g).map(([s,n])=>`<tr><td>${badge(s)}</td><td>${n}</td><td>${Math.round(n/d.length*100)}%</td></tr>`).join('')||'<tr><td colspan=3>No records found</td></tr>'}<tr><th>Total</th><th>${d.length}</th><th></th></tr></tbody></table>`
}

function rep(){
  const o=S.rp=S.rp||{type:'requests', from:'', to:''};
  const total=D.residents.length+D.requests.length+D.blotters.length;
  return `<div class=bar><h2>Reports</h2><span class=sp></span><button class="btn p" onclick=exp()>${icon('printer',16)} Export (simulated)</button></div>${kpiRow([['Records tracked',total,'chart'],['Residents',D.residents.length,'users'],['Requests',D.requests.length,'file'],['Blotter cases',D.blotters.length,'clipboard']])}<div class=card><div class=tools><label>Report type<select onchange="S.rp.type=this.value;go('reports')">${['requests','blotters','residents'].map(t=>`<option value=${t} ${o.type==t?'selected':''}>${t[0].toUpperCase()+t.slice(1)}</option>`).join('')}</select></label><label>From<input type=date value="${o.from}" onchange="S.rp.from=this.value;go('reports')"></label><label>To<input type=date value="${o.to}" onchange="S.rp.to=this.value;go('reports')"></label></div><div class=tw>${repTbl(repData(o))}</div></div>`
}

function exp(){
  toast('Export simulated: report generated');
  showM('Printable report preview', `<h3>Barangay Sample: ${S.rp.type} report</h3><p class=help>${S.rp.from||'Start'} to ${S.rp.to||'today'}</p>${repTbl(repData(S.rp))}<p><button class=btn onclick="window.print()">${icon('printer',16)} Print</button></p>`)
}

const PF=[
  {k:'name', l:'Barangay name', r:1},
  {k:'city', l:'City / Municipality', r:1},
  {k:'email', l:'Contact email', t:'email', r:1},
  {k:'phone', l:'Contact phone', r:1}
], PW=[
  {k:'cur', l:'Current password', t:'password', r:1},
  {k:'nw', l:'New password', t:'password', r:1, p:'At least 6 characters'},
  {k:'cf', l:'Confirm new password', t:'password', r:1}
];
function settings(){
  return `<div class=bar><h2>Settings</h2></div><div class=g2><div class=card><h3>Barangay profile</h3>${formHTML(PF,D.settings,'pf')}<p><button class="btn p" onclick="const v=readForm(PF,'pf');if(v){Object.assign(D.settings,v);toast('Profile saved')}">Save profile</button></p></div><div class=stack><div class=card><h3>Preferences</h3>${[['n1','Email alerts for new requests'],['n2','Auto-assign requests to staff'],['n3','Show contact numbers to residents']].map(([k,l])=>`<label class=sw><input type=checkbox ${D.settings[k]?'checked':''} onchange="D.settings.${k}=this.checked;toast('Preference updated')">${l}</label>`).join('')}</div><div class=card><h3>Change password</h3>${formHTML(PW,{},'pw')}<p><button class="btn p" onclick=savePw()>Update password</button></p></div></div></div>`
}

function savePw(){
  const v=readForm(PW, 'pw');
  if(!v)return;
  const er=n => $(`#pw [name=${n}]`).parentNode.querySelector('.err');
  if(v.nw.length<6)return er('nw').textContent='Use at least 6 characters';
  if(v.nw!=v.cf)return er('cf').textContent='Passwords do not match';
  toast('Password changed (simulated)');
  go('settings')
}

function bellUp(){
  const p=D.requests.filter(x => x.status=='Pending');
  $('#bc').textContent=p.length;
  $('#bell').innerHTML=`<b class=menu-title>Notifications</b>`+(p.slice(0, 4).map(x => `<button onclick="go('requests')">${icon('file',16)} ${x.id} pending: ${esc(x.resident)}</button>`).join('')||`<span class=empty>${icon('checkCircle',24)}<b>All caught up</b></span>`)+`<button onclick="go('blotters')">${icon('clipboard',16)} ${D.blotters.filter(x=>x.status=='Open').length} open blotter case(s)</button>`
}

function gsearch(v){
  if(!T[S.tab])S.tab='residents';
  S.q[S.tab]=v;
  S.pg[S.tab]=1;
  go(S.tab)
}

function go(t){
  S.tab=t;
  document.body.classList.remove('nav');
  document.querySelectorAll('.menu').forEach(m => m.classList.remove('show'));
  $('#side').innerHTML=`<h1><span class=brand-mark>${icon('building',20)}</span><span>Barangay Sample<br><small>Staff Panel</small></span></h1>`+NAV.map(n => `<button class="${n[0]==t?'on':''}" onclick="go('${n[0]}')"><span class=nav-icon>${icon(n[2],18)}</span><span>${n[1]}</span></button>`).join('')+`<a class=sidebar-logout href="index.html">${icon('logout',18)}<span>Log out</span></a>`;
  $('#view').innerHTML=({dashboard:dash, reports:rep, settings}[t]||(() => sec(t)))();
  if(T[t])drawRows(t);
  bellUp()
}

go('dashboard');
