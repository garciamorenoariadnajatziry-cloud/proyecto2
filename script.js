// Project script: render boutique items, handle forms and music player
// footer year
const y = new Date().getFullYear(); document.getElementById('year') && (document.getElementById('year').textContent = y);


// Survey form
const surveyForm = document.getElementById('surveyForm');
surveyForm && surveyForm.addEventListener('submit', e => {
e.preventDefault();
const data = Object.fromEntries(new FormData(surveyForm));
// save to localStorage as demo (in production, send to server)
let surveys = JSON.parse(localStorage.getItem('surveys')||'[]');
surveys.push({...data, dateSaved: new Date().toISOString()});
localStorage.setItem('surveys', JSON.stringify(surveys));
document.getElementById('surveyThanks').classList.remove('hidden');
surveyForm.reset();
});
const clearBtn = document.getElementById('clearSurvey'); clearBtn && clearBtn.addEventListener('click', ()=>surveyForm.reset());


// Event form
const eventForm = document.getElementById('eventForm');
eventForm && eventForm.addEventListener('submit', e=>{e.preventDefault();alert('Registro guardado localmente. Nos comunicaremos pronto.'); eventForm.reset();});
const contactForm = document.getElementById('contactForm'); contactForm && contactForm.addEventListener('submit', e=>{e.preventDefault();alert('Solicitud de cita enviada.'); contactForm.reset();});


// Boutique dynamic rendering
const boutiqueData = {
dresses: Array.from({length:20}).map((_,i)=>({id:`d${i+1}`,name:`Vestido ${i+1}`,price:`$${(1200+50*i).toLocaleString()}`,img:'assets/img-placeholder.jpg'})),
suits: Array.from({length:20}).map((_,i)=>({id:`s${i+1}`,name:`Traje ${i+1}`,price:`$${(900+45*i).toLocaleString()}`,img:'assets/img-placeholder.jpg'})),
rings: Array.from({length:20}).map((_,i)=>({id:`r${i+1}`,name:`Anillo ${i+1}`,price:`$${(300+20*i).toLocaleString()}`,img:'assets/img-placeholder.jpg'})),
centers: Array.from({length:8}).map((_,i)=>({id:`c${i+1}`,name:`Centro ${i+1}`,desc:'Centro de mesa elegante',img:'assets/img-placeholder.jpg'})),
menu: [
{name:'Entrada: Ensalada primavera'},{name:'Plato fuerte: Filete al vino'},{name:'Vegetariano: Lasagna de verduras'},{name:'Postre: Tarta de frutos rojos'}
],
music: Array.from({length:15}).map((_,i)=>({id:`m${i+1}`,title:`Canción ${i+1}`,artist:'Artista Ejemplo',src:`assets/audio/song${i+1}.mp3`}))
};


function renderCategory(cat){
const container = document.getElementById('tab-content'); if(!container) return;
container.innerHTML = '';
if(cat==='dresses' || cat==='suits' || cat==='rings'){
const grid = document.createElement('div'); grid.className='product-grid';
boutiqueData[cat].forEach(p=>{
const card = document.createElement('div'); card.className='product';
card.innerHTML = `<img src="${p.img}" alt="${p.name}"><h4>${p.name}</h4><p class="muted">${p.price||''}</p><button class='btn' onclick="alert('Solicitar prueba para ${p.name}');">Solicitar prueba</button>`;
grid.appendChild(card);
});
container.appendChild(grid);
} else if(cat==='centers'){
const grid = document.createElement('div'); grid.className='product-grid';
boutiqueData.centers.forEach(p=>{const card=document.createElement('div');card.className='product';card.innerHTML=`<img src='${p.img}' alt='${p.name}'><h4>${p.name}</h4><p>${p.desc}</p>`;grid.appendChild(card)});
container.appendChild(grid);
} else if(cat==='menu'){
const ul = document.createElement('ul'); boutiqueData.menu.forEach(item=>{const li=document.createElement('li');li.textContent=item.name;ul.appendChild(li)}); container.appendChild(ul);
} else if(cat==='music'){
const box = document.createElement('div'); box.innerHTML = '<h3>Playlist curada</h3><p class="lead">Haz clic en una canción para reproducirla o pulsa "Agregar a selección" para elegirla para tu evento.</p>';
const list = document.createElement('div'); list.className='product-grid';
boutiqueData.music.forEach(track=>{
const card = document.createElement('div'); card.className='product';
card.innerHTML = `<h4>${track.title}</h4><p class='muted'>${track.artist}</p><audio controls src='${track.src}'></audio><p><button class='btn' onclick="alert('Se agregó ${track.title} a tu selección (demo)')">Agregar a selección</button></p>`;
list.appendChild(card);
});
box.appendChild(list); container.appendChild(box);
}
}


// Tab handling
document.querySelectorAll('.tab-btn').forEach(btn=>btn.addEventListener('click',e=>{document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active')); e.currentTarget.classList.add('active'); renderCategory(e.currentTarget.dataset.tab);}));
// initial render
renderCategory('dresses');

// small compatibility for inline onclick alerts used in dynamically generated markup
function alert(msg){window.alert(msg);}