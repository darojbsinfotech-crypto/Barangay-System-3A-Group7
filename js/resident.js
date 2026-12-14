const me=D.residents[0], ST=['Submitted', 'Processing', 'Approved', 'Ready for Pickup'], IX={Pending:0, Processing:1, Approved:2, Released:3};
const S={tab:'home', cat:'All', mf:'', conf:null};
const NAV=[
  ['home', 'Home', 'home'],
  ['request', 'Request a Certificate', 'file'],
  ['my', 'My Requests', 'search'],
  ['ann', 'Announcements', 'megaphone'],
  ['off', 'Barangay Officials', 'building'],
  ['comp', 'Report a Complaint', 'clipboard'],
  ['prof', 'Profile', 'user']
];
const RF=[
  {k:'type', l:'Certificate type', t:'select', o:TYPES},
  {k:'purpose', l:'Purpose', r:1, p:'e.g. Employment, scholarship'},
  {k:'pickup', l:'Preferred pickup date', t:'date', r:1, min:today}
];
const CF=[
  {k:'respondent', l:'Person(s) complained about', r:1, p:'Name or description'},
  {k:'type', l:'Incident type', t:'select', o:IT},
  {k:'date', l:'Date of incident', t:'date', r:1, max:today},
  {k:'details', l:'What happened?', t:'textarea', r:1, p:'Describe the incident'}
];
const PRF=[{k:'name', l:'Full name', r:1}, {k:'contact', l:'Contact number', r:1}, {k:'address', l:'Address', r:1}];
const mine=() => D.requests.filter(x => x.resident==me.name);
const track=r => r.status=='Rejected'?`<div class="note r">${icon('alert',16)} This request was rejected. Please visit the barangay hall for details.</div>`:`<ol class=steps>${ST.map((s,i)=>{const c=IX[r.status];return `<li class="${i<c?'done':i==c?'cur':''}"><i>${i<c?icon('check',14):i+1}</i>${s}</li>`}).join('')}</ol>`;
const annCard=a => `<article class=ci><div class=card-kicker>${badge(a.cat)}${a.pinned?`<span class=pinned-label>${icon('pin',14)} Pinned</span>`:''}</div><h4>${esc(a.title)}</h4><p class=help>${esc(a.body)}</p><span class=card-meta>${icon('calendar',14)}${a.date}</span></article>`;
const empty=(i, t, b='') => `<div class="card empty"><span>${icon(i,30)}</span><b>${t}</b>${b}</div>`;
const P={
  home:() => {
    const m=mine(), n=s => m.filter(x => x.status==s).length;
    return `<div class="card hero"><div><span class=eyebrow>Resident portal</span><h2>Welcome, ${esc(me.name)}</h2><p class=help>Request certificates, track their status and read barangay news.</p></div><button class="btn p" onclick="go('request')">${icon('plus',16)} Request a certificate</button></div>${kpiRow([['My requests',m.length,'file'],['In progress',n('Pending')+n('Processing'),'clock'],['Approved',n('Approved'),'checkCircle'],['Ready for pickup',n('Released'),'package']])}<div class=g2><div class=card><h3>Latest announcements</h3>${D.announcements.slice(0,4).map(a=>`<div class=li>${badge(a.cat)}<b>${esc(a.title)}</b><small>${a.date}</small></div>`).join('')}</div><div class=card><h3>Quick actions</h3><div class=stack><button class=btn onclick="go('my')">${icon('search',16)} Track my requests</button><button class=btn onclick="go('comp')">${icon('clipboard',16)} Report a complaint</button><button class=btn onclick="go('off')">${icon('building',16)} View barangay officials</button></div></div></div>`
  },
  request:() => `<div class=bar><h2>Request a Certificate</h2></div><div class="card narrow"><p class=help>Fields marked * are required. Processing usually takes 1 to 3 working days.</p><br>${formHTML(RF,{})}<p><br><button class="btn p" onclick=submitReq()>${icon('file',16)} Submit request</button></p></div>`,
  my:() => {
    const m=mine().filter(x => !S.mf||x.status==S.mf);
    return `<div class=bar><h2>My Requests</h2><span class=sp></span><select aria-label="Filter status" onchange="S.mf=this.value;render()"><option value="">All statuses</option>${RS.map(s=>`<option ${S.mf==s?'selected':''}>${s}</option>`).join('')}</select></div>${kpiRow([['My requests',mine().length,'file'],['Pending',mine().filter(x=>x.status=='Pending').length,'clock'],['Processing',mine().filter(x=>x.status=='Processing').length,'clipboard'],['Ready for pickup',mine().filter(x=>x.status=='Released').length,'package']])}`+(m.length?m.map(r => `<div class=card><div class=row><b>${r.type}</b>${badge(r.status)}<span class=sp></span><small>${r.id} · ${r.date}</small><button class="btn sm" onclick="viewReq('${r.id}')">View</button></div>${track(r)}</div>`).join(''):empty('inbox', 'No requests found', '<button class="btn p" onclick="go(\'request\')">Request a certificate</button>'))
  },
  ann:() => {
    const l=D.announcements.filter(a => S.cat=='All'||a.cat==S.cat).sort((a, b) => b.pinned-a.pinned);
    return `<div class=bar><h2>Announcements</h2></div>${kpiRow([['Total announcements',D.announcements.length,'megaphone'],['Pinned',D.announcements.filter(a=>a.pinned).length,'pin'],['Emergency alerts',D.announcements.filter(a=>a.cat=='Emergency').length,'alert'],['Scheduled',D.announcements.filter(a=>a.date>=today).length,'calendarClock']])}<div class=tabs>${['All','Event','Health','Advisory','Emergency'].map(c=>`<button class="${S.cat==c?'on':''}" onclick="S.cat='${c}';render()">${c}</button>`).join('')}</div>`+(l.length?`<div class=grid>${l.map(annCard).join('')}</div>`:empty('inbox', 'No announcements in this category'))
  },
  off:() => `<div class=bar><h2>Barangay Officials</h2></div>${kpiRow([['Officials',D.officials.length,'users'],['Kagawads',D.officials.filter(r=>r.position=='Kagawad').length,'building'],['Positions represented',new Set(D.officials.map(r=>r.position)).size,'clipboard'],['Contacts listed',D.officials.filter(r=>r.contact).length,'user']])}<div class=grid>${D.officials.map(r=>`<article class=ci><div class="row official-card"><span class="av lg">${ini(r.name)}</span><div><h4>${esc(r.name)}</h4><small>${r.position}</small></div></div><p class=help>Term ${r.term} · ${r.contact}</p></article>`).join('')||empty('building','No officials listed')}</div>`,
  comp:() => `<div class=bar><h2>Report a Complaint</h2></div><div class="card narrow"><p class=help>Your report goes to barangay staff as a new blotter case.</p><br>${formHTML(CF,{})}<p><br><button class="btn p" onclick=submitComp()>${icon('clipboard',16)} File complaint</button></p></div>`,
  prof:() => `<div class=bar><h2>Profile</h2></div><div class="card narrow"><div class=row><span class="av lg">${ini(me.name)}</span><div><h4>${esc(me.name)}</h4><small>${me.purok} · ${me.age} yrs · ${me.gender}</small></div></div><br>${formHTML(PRF,me,'pf')}<p><br><button class="btn p" onclick="const v=readForm(PRF,'pf');if(v){Object.assign(me,v);render();toast('Profile saved')}">Save changes</button></p></div>`
};

function conf(){
  const q=S.conf.kind=='req';
  return `<div class="card narrow center"><div class=ok>${icon('check',24)}</div><h2>${q?'Request submitted':'Complaint filed'}</h2><p>Your ${q?'reference':'case'} number</p><div class=ref>${S.conf.id}</div><p class=help>${q?'Track progress under My Requests. Staff will review it shortly.':'Barangay staff will review it and schedule mediation if needed.'}</p><div class=row><button class="btn p" onclick="go('${q?'my':'home'}')">${q?'Track my request':'Back to home'}</button><button class=btn onclick="go('home')">Home</button></div></div>`
}

function submitReq(){
  const v=readForm(RF);
  if(!v)return;
  const r={id:nid('requests'), resident:me.name, ...v, date:today, status:'Pending', upd:today};
  D.requests.unshift(r);
  S.conf={kind:'req', id:r.id};
  toast('Request submitted');
  render()
}

function submitComp(){
  const v=readForm(CF);
  if(!v)return;
  const r={id:nid('blotters'), complainant:me.name, ...v, status:'Open'};
  D.blotters.unshift(r);
  S.conf={kind:'comp', id:r.id};
  toast('Complaint filed');
  render()
}

function viewReq(id){
  const r=D.requests.find(x => x.id==id);
  showM('Request details', kv(r, {id:'Reference', upd:'Last update', pickup:'Pickup date'})+track(r))
}

function render(){
  $('#side').innerHTML=`<h1><span class=brand-mark>${icon('building',20)}</span><span>Barangay Sample<br><small>Resident Portal</small></span></h1>`+NAV.map(n => `<button class="${n[0]==S.tab?'on':''}" onclick="go('${n[0]}')"><span class=nav-icon>${icon(n[2],18)}</span><span>${n[1]}</span></button>`).join('')+`<a class=sidebar-logout href="index.html">${icon('logout',18)}<span>Log out</span></a>`;
  $('#view').innerHTML=S.conf?conf():P[S.tab]()
}

function go(t){
  S.tab=t;
  S.conf=null;
  document.body.classList.remove('nav');
  document.querySelectorAll('.menu').forEach(m => m.classList.remove('show'));
  render()
}

render();
