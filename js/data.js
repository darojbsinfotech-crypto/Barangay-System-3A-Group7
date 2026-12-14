// Fictional sample data only. Edit freely.
const TYPES=['Barangay Clearance', 'Certificate of Indigency', 'Certificate of Residency', 'Business Clearance'], PU=['Purok 1', 'Purok 2', 'Purok 3', 'Purok 4', 'Purok 5'], today=new Date().toISOString().slice(0, 10);
const FN=['Ana', 'Ben', 'Cora', 'Dino', 'Elsa', 'Fred', 'Gina', 'Hugo', 'Ines', 'Jun', 'Kara', 'Leo', 'Mia'], LN=['Sample', 'Demo', 'Mock', 'Test', 'Fake'];
const nm=i => FN[i%13]+' '+LN[i%5], pad=(n, l=2) => String(n).padStart(l, '0');
const RS=['Pending', 'Processing', 'Approved', 'Rejected', 'Released'], BS=['Open', 'Under Mediation', 'Settled', 'Escalated'], IT=['Noise complaint', 'Property dispute', 'Theft', 'Harassment', 'Other'];
const SEED={
  residents:Array.from({length:26}, (_, i) => ({
    id:i+1,
    name:nm(i),
    age:18+i*7%55,
    gender:i%2?'Female':'Male',
    purok:PU[i%5],
    contact:'0900-000-'+(1000+i),
    address:`Block ${i+1}, ${PU[i%5]}, Barangay Sample, Sample City`,
    status:i%9==8?'Inactive':'Active'
  })),
  requests:Array.from({length:16}, (_, i) => ({
    id:'REQ-'+(1001+i),
    resident:nm(i<3?0:i),
    type:TYPES[i%4],
    purpose:['Employment', 'Scholarship', 'Travel', 'Business permit'][i%4],
    date:`2026-12-${pad(1+i%11)}`,
    pickup:'2026-12-20',
    status:RS[i*7%5],
    upd:i%3?'2026-12-05':today
  })),
  blotters:Array.from({length:10}, (_, i) => ({
    id:'BL-2026-'+pad(i+1, 3),
    complainant:nm(i+2),
    respondent:nm(i+7),
    type:IT[i%5],
    date:`2026-11-${pad(5+i*2)}`,
    status:BS[i%4],
    details:'Sample incident narrative for prototype use only.'
  })),
  announcements:[
    'Barangay Fun Run|Event',
    'Free Medical Mission|Health',
    'Road Closure Advisory|Advisory',
    'Typhoon Preparedness Alert|Emergency',
    'Clean-Up Drive|Event',
    'Vaccination Schedule|Health'
  ].map((s, i) => ({
    id:i+1,
    title:s.split('|')[0],
    cat:s.split('|')[1],
    body:'Sample announcement text for the prototype. All details are fictional.',
    date:`2026-12-${pad(2+i)}`,
    pinned:i==3
  })),
  officials:[
    'Punong Barangay',
    'Kagawad',
    'Kagawad',
    'Kagawad',
    'Kagawad',
    'SK Chairperson',
    'Barangay Secretary',
    'Barangay Treasurer'
  ].map((p, i) => ({id:i+1, name:'Hon. '+nm(i+20), position:p, term:'2023-2026', contact:'0911-000-'+(2000+i)})),
  settings:{
    name:'Barangay Sample',
    city:'Sample City',
    email:'brgy@sample.test',
    phone:'0911-000-0000',
    n1:true,
    n2:false,
    n3:true
  }
};
