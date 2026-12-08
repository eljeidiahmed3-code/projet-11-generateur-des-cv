// ===== Générateur de CV dynamique — DOM + événements =====
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const KEY = 'cv-generator-v1';
const LISTS = ['skills', 'langs', 'hobbies'];
const SCHEMA = {                       // champs des blocs dynamiques
  exps: [['poste', 'Poste'], ['societe', 'Société'], ['periode', 'Période (ex : 2022 – 2024)'], ['desc', 'Description', 1]],
  edus: [['diplome', 'Diplôme'], ['ecole', 'Établissement'], ['periode', 'Période']]
};
const RULES = {                        // validation simple
  email: v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  tel: v => !v || /^\+?[\d\s.-]{8,15}$/.test(v)
};

const empty = () => ({ nom: '', titre: '', email: '', tel: '', adresse: '', resume: '', photo: '',
  couleur: '#1e4d8c', template: 'classique', exps: [], edus: [], skills: [], langs: [], hobbies: [] });
const sample = () => ({ ...empty(), nom: 'Prénom Nom', titre: 'Développeur Web Front-End',
  email: 'prenom.nom@mail.com', tel: '+216 20 123 456', adresse: 'Sfax, Tunisie', template: 'moderne',
  resume: 'Étudiant(e) passionné(e) par le développement web, curieux et rigoureux. Je crée des interfaces claires avec HTML, CSS et JavaScript.',
  exps: [{ poste: 'Stagiaire développeur', societe: 'Entreprise XYZ', periode: 'Été 2026', desc: 'Création d’interfaces web dynamiques avec JavaScript.' }],
  edus: [{ diplome: 'Licence en Informatique', ecole: 'ESC Sfax', periode: '2024 – 2027' }],
  skills: ['HTML', 'CSS', 'JavaScript', 'Git'], langs: ['Arabe (natif)', 'Français (courant)', 'Anglais (intermédiaire)'],
  hobbies: ['Lecture', 'Football'] });

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let data = load();
function load() { try { return { ...sample(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return sample(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* stockage indisponible */ } }

// ----- blocs dynamiques (expériences / formations) -----
function addItem(type, v = {}) {
  const div = document.createElement('div');
  div.className = 'item';
  div.innerHTML = SCHEMA[type].map(([f, l, area]) =>
    `<label>${l}${area ? `<textarea rows="2" data-f="${f}">${esc(v[f])}</textarea>` : `<input data-f="${f}" value="${esc(v[f])}">`}</label>`).join('')
    + '<button type="button" class="del" title="Supprimer">✕</button>';
  div.querySelector('.del').addEventListener('click', () => { div.remove(); update(); });
  $('#' + type).appendChild(div);
}

// ----- étiquettes (compétences / langues / loisirs) -----
function renderTags() {
  LISTS.forEach(l => {
    $(`[data-tags=${l}]`).innerHTML = data[l].map((t, i) => `<span>${esc(t)}<b data-l="${l}" data-i="${i}" title="Retirer">×</b></span>`).join('');
  });
}

// ----- formulaire -> données -----
function collect() {
  $$('[data-key]').forEach(i => data[i.dataset.key] = i.value);
  for (const t in SCHEMA)
    data[t] = $$(`#${t} .item`).map(it => Object.fromEntries([...it.querySelectorAll('[data-f]')].map(i => [i.dataset.f, i.value])));
}
// ----- données -> formulaire -----
function fill() {
  $$('[data-key]').forEach(i => i.value = data[i.dataset.key] ?? '');
  for (const t in SCHEMA) { $('#' + t).innerHTML = ''; data[t].forEach(v => addItem(t, v)); }
  renderTags();
}
function validate() {
  for (const k in RULES) { const i = $(`[data-key=${k}]`); i.classList.toggle('invalid', !RULES[k](i.value.trim())); }
}

// ----- aperçu en temps réel -----
function render() {
  const d = data, cv = $('#cv');
  const ul = a => a.length ? `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  const sec = (t, h) => h ? `<h3>${t}</h3>${h}` : '';
  const tl = (a, [k1, k2]) => a.filter(x => x[k1] || x[k2]).map(x =>
    `<div class="tl"><b>${esc(x[k1])}</b><i>${esc(x[k2])}${x.periode ? ' · ' + esc(x.periode) : ''}</i>${x.desc ? `<p>${esc(x.desc)}</p>` : ''}</div>`).join('');
  const contact = [d.email && '✉ ' + d.email, d.tel && '☎ ' + d.tel, d.adresse && '⌂ ' + d.adresse].filter(Boolean);

  cv.className = 'cv ' + d.template;
  cv.style.setProperty('--c', d.couleur);
  cv.innerHTML = `
    <div class="head">${d.photo ? `<img src="${d.photo}" alt="Photo">` : ''}
      <div><h1>${esc(d.nom) || 'Votre nom'}</h1><div class="titre">${esc(d.titre)}</div></div></div>
    <div class="cols">
      <aside>${sec('Contact', ul(contact))}${sec('Compétences', ul(d.skills))}${sec('Langues', ul(d.langs))}${sec('Loisirs', ul(d.hobbies))}</aside>
      <div class="body">${sec('Profil', d.resume ? `<p>${esc(d.resume)}</p>` : '')}${sec('Expériences', tl(d.exps, ['poste', 'societe']))}${sec('Formations', tl(d.edus, ['diplome', 'ecole']))}</div>
    </div>`;
  fit();
}
// Animation d'entrée du CV (au chargement, changement de modèle, exemple).
// On anime l'élément #cv lui-même : il n'est jamais recréé, donc pas de clignotement à chaque frappe.
function playAnim() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $('#cv').animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
    { duration: 500, easing: 'ease-out' });
}
function fit() { $('#cv').style.zoom = Math.min(1, ($('.preview').clientWidth - 4) / 794); }

function update() { collect(); validate(); render(); save(); }

// ----- événements -----
$('#form').addEventListener('input', update);
$('#form').addEventListener('keydown', e => {
  const l = e.target.dataset.tagin;
  if (l && e.key === 'Enter') {
    e.preventDefault();
    const v = e.target.value.trim();
    if (v) { data[l].push(v); e.target.value = ''; renderTags(); update(); }
  }
});
$('#form').addEventListener('click', e => {
  const b = e.target.closest('b[data-l]');
  if (b) { data[b.dataset.l].splice(+b.dataset.i, 1); renderTags(); update(); }
});
$$('[data-add]').forEach(b => b.addEventListener('click', () => { addItem(b.dataset.add); update(); }));

$('#photo').addEventListener('change', e => {      // photo recadrée en carré 240px
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'), m = Math.min(img.width, img.height);
      c.width = c.height = 240;
      c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 240, 240);
      data.photo = c.toDataURL('image/jpeg', .85); update();
    };
    img.src = r.result;
  };
  r.readAsDataURL(f);
});
$('#rmPhoto').addEventListener('click', () => { data.photo = ''; $('#photo').value = ''; update(); });

$('#btnSample').addEventListener('click', () => { data = sample(); fill(); update(); playAnim(); });
$('#btnReset').addEventListener('click', () => { if (confirm('Effacer tout le CV ?')) { data = empty(); fill(); update(); } });
$('[data-key=template]').addEventListener('change', playAnim);
$('#btnPrint').addEventListener('click', () => window.print());

addEventListener('resize', fit);
addEventListener('beforeprint', () => $('#cv').style.zoom = 1);
addEventListener('afterprint', fit);

fill(); update(); playAnim();
