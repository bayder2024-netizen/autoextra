document.getElementById('year').textContent = new Date().getFullYear();

function scrollToId(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

const sampleStores = [
  {name:'FastLane Auto — Downtown', addr:'123 Main St, Anytown', phone:'(555) 111-2222', hours:'Mon–Sat 8am–6pm'},
  {name:'FastLane Auto — North', addr:'45 North Ave', phone:'(555) 333-4444', hours:'Mon–Fri 8am–5pm'}
];

const results = document.getElementById('storeResults');
function showStores(list){
  results.innerHTML = list.map(s=>`
    <div class="store">
      <div>
        <strong>${s.name}</strong><div>${s.addr}</div><small>${s.hours}</small>
      </div>
      <div>
        <a href="tel:${s.phone.replace(/[^\d+]/g,'')}" class="btn">Call</a>
      </div>
    </div>
  `).join('');
}
showStores(sampleStores);

document.getElementById('searchBtn').addEventListener('click',()=>{
  const q = document.getElementById('searchInput').value.trim();
  // Demo: filter client-side sample list
  const filtered = sampleStores.filter(s=>!q || s.name.toLowerCase().includes(q.toLowerCase()) || s.addr.toLowerCase().includes(q.toLowerCase()));
  showStores(filtered.length?filtered:sampleStores);
});

document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  alert('Thanks — contact request received (demo).');
});