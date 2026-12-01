// Mobile navigation
    const menuButton = document.getElementById('menu');
    const nav = document.getElementById('navlinks');
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('show');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('show');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    }));

    // Accessible accordion: one answer open at a time
    document.querySelectorAll('.faq button').forEach(button => {
      button.addEventListener('click', () => {
        const item = button.closest('.faq');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq').forEach(faq => {
          faq.classList.remove('open');
          faq.querySelector('button').setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          button.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // Demo contact flow: opens a pre-addressed email draft once the real address is configured.
    // Replace the placeholder below before publishing.
    const FOUNDATION_EMAIL = 'andrealohorton@gmail.com';
    document.getElementById('contactForm').addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      if (FOUNDATION_EMAIL.startsWith('REPLACE-')) {
        const message = document.getElementById('formMessage');
        message.textContent = 'The form is ready, but the foundation email address has not been configured yet. Add your real contact email in the script before publishing.';
        message.style.display = 'block';
        return;
      }
      const data = new FormData(form);
      const subject = encodeURIComponent('Website enquiry: ' + data.get('interest'));
      const body = encodeURIComponent(
        'Name: ' + data.get('name') + '\\nEmail: ' + data.get('email') +
        '\\nInterest: ' + data.get('interest') + '\\n\\nMessage:\\n' + data.get('message')
      );
      window.location.href = 'mailto:' + FOUNDATION_EMAIL + '?subject=' + subject + '&body=' + body;
      document.getElementById('formMessage').style.display = 'block';
    });
    document.getElementById('year').textContent = new Date().getFullYear();

/* Foundation portal functionality */
(() => {
    const portal = document.getElementById('foundationPortal');
    if (!portal) return;
    const seedDogs = [
      {name:'Mabel',age:'11 years',breed:'Spaniel mix',status:'Getting ready',notes:'Gentle routine; profile awaiting assessment.'},
      {name:'Charlie',age:'9 years',breed:'Terrier mix',status:'Assessment',notes:'Enjoys quiet company and short walks.'},
      {name:'Rosie',age:'12 years',breed:'Small mixed breed',status:'Matching',notes:'Needs a calm home and predictable routine.'}
    ];
    const seedApps = [
      ['Jordan & Sam','Calm adult home','Initial review','pending'],['Morgan Lee','Quiet home, no stairs','Home conversation','review'],
      ['Taylor Family','Experienced dog family','Documents received','pending'],['Avery Chen','Companion home','Initial review','pending']
    ];
    const seedDonors = [['Community Friend','$100','Monthly supporter'],['Local Pet Store','$250','Business gift'],['Anonymous Supporter','$50','One-time gift'],['Neighbourhood Group','$400','Fundraising event']];
    const seedPartners = [['Valley Veterinary Clinic','Veterinary','Discussion stage'],['Gentle Paws Grooming','Grooming','Introductory contact'],['Mobile Vet Services','Veterinary','To be confirmed'],['Community Pet Pantry','Community','Potential partner']];
    const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch(e) { return fallback; } };
    let dogs = load('ncf_demo_dogs', seedDogs);
    const save = () => { try { localStorage.setItem('ncf_demo_dogs', JSON.stringify(dogs)); } catch(e) {} };
    const safe = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const dogRows = (items) => items.length ? `<table class="portal-table"><thead><tr><th>Name</th><th>Age</th><th>Breed</th><th>Status</th></tr></thead><tbody>${items.map(d=>`<tr><td><strong>${safe(d.name)}</strong></td><td>${safe(d.age)}</td><td>${safe(d.breed||'—')}</td><td><span class="portal-pill">${safe(d.status)}</span></td></tr>`).join('')}</tbody></table>` : '<div class="portal-empty">No profiles yet. Add your first dog profile to get started.</div>';
    const appRows = `<table class="portal-table"><thead><tr><th>Applicant</th><th>Home snapshot</th><th>Stage</th></tr></thead><tbody>${seedApps.map(a=>`<tr><td><strong>${a[0]}</strong></td><td>${a[1]}</td><td><span class="portal-pill ${a[3]}">${a[2]}</span></td></tr>`).join('')}</tbody></table>`;
    const partnerRows = `<table class="portal-table"><thead><tr><th>Organization</th><th>Type</th><th>Relationship</th></tr></thead><tbody>${seedPartners.map(a=>`<tr><td><strong>${a[0]}</strong></td><td>${a[1]}</td><td><span class="portal-pill pending">${a[2]}</span></td></tr>`).join('')}</tbody></table>`;
    const render = () => {
      document.getElementById('statDogs').textContent = dogs.length;
      document.getElementById('statApps').textContent = '6';
      document.getElementById('statPartners').textContent = '4';
      document.getElementById('statDonors').textContent = '12';
      document.getElementById('overviewDogs').innerHTML = dogRows(dogs.slice(0,4));
      document.getElementById('dogTable').innerHTML = dogRows(dogs.filter(d => (d.name+' '+d.breed+' '+d.status).toLowerCase().includes((document.getElementById('dogSearch').value||'').toLowerCase())));
      document.getElementById('applicationTable').innerHTML = appRows;
      document.getElementById('partnerTable').innerHTML = partnerRows;
      document.getElementById('donorList').innerHTML = seedDonors.map(d=>`<div class="portal-list-item"><div><strong>${d[0]}</strong><small>${d[2]}</small></div><strong>${d[1]}</strong></div>`).join('');
    };
    const titles = {overview:['Good afternoon.','Here’s a snapshot of your foundation activity.'],dogs:['Dog profiles','Every story, care consideration and match in one place.'],applications:['Family applications','A thoughtful review process, one step at a time.'],donors:['Donors & gifts','A clear view of the community behind your mission.'],partners:['Care partners','Build trusted relationships around senior-dog care.'],adddog:['Create a dog profile','Start with the details that help a dog feel understood.']};
    function view(name) {
      document.querySelectorAll('.portal-view').forEach(v=>v.classList.toggle('active',v.id==='view-'+name));
      document.querySelectorAll('#portalNav button').forEach(b=>b.classList.toggle('active',b.dataset.view===name));
      document.getElementById('portalTitle').textContent=titles[name][0];
      document.getElementById('portalSubtitle').textContent=titles[name][1];
      document.getElementById('quickAdd').style.display=name==='adddog'?'none':'inline-block';
      if(name==='dogs') render();
    }
    function open(){portal.classList.add('active');document.body.style.overflow='hidden';view('overview');render();}
    function close(){portal.classList.remove('active');document.body.style.overflow='';}
    document.getElementById('openPortal').addEventListener('click',open);
    document.getElementById('closePortal').addEventListener('click',close);
    document.getElementById('portalNav').addEventListener('click',e=>{const b=e.target.closest('button[data-view]');if(b)view(b.dataset.view);});
    document.getElementById('quickAdd').addEventListener('click',()=>view('adddog'));
    document.getElementById('addDog').addEventListener('click',()=>view('adddog'));
    document.getElementById('cancelDog').addEventListener('click',()=>view('dogs'));
    document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>view(b.dataset.goto)));
    document.getElementById('dogSearch').addEventListener('input',render);
    document.getElementById('dogForm').addEventListener('submit',e=>{
      e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget).entries());
      dogs.unshift(d);save();e.currentTarget.reset();render();view('dogs');
      alert('Draft profile saved in this browser. It has not been sent to a live foundation database.');
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&portal.classList.contains('active'))close();});
    render();
  })();
