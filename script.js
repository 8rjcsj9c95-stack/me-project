const CATS = ['Көне сөз','Тарих','Салт-дәстүр','Ұлттық өнер','Тіл қазынасы','Тұлғалар','Моңғолия қазақтары'];
const ICONS = ['📜','🏇','🐎','🪕','📖','🖋️','🦅'];
const KEY = 'tamyr-v1';
const make = (id, cat, title, desc, text) => ({id, cat, title, desc, text, author:'Тамыр редакциясы', date:'2026-12-13', img:'', views:0, fav:false});
const seed = [
 make(1,0,'Кебеже, абдыра, асадал: көне тұрмыстық бұйымдар','Киіз үйдегі әр жиһаздың өз орны мен қызметі болған.','Кебеже — азық-түлік сақтауға арналған сандық. Оны көбіне ою-өрнекпен, сүйекпен әшекейлеген.\n\nАбдыра — киім-кешек пен бағалы бұйымдар салынатын үлкен сандық.\n\nАсадал — ыдыс-аяқ пен тағам қоятын шағын шкаф. Бұл сөздерді білу — ата-бабаның тұрмыс мәдениетін тану.'),
 make(2,1,'Қазақ хандығы: бір шаңырақ астына жиналу','XV ғасырдың ортасында жаңа мемлекет тарих сахнасына шықты.','Керей мен Жәнібек сұлтандар Әбілхайыр ханның иелігінен бөлініп, Моғолстанның батысына қоныс аударды.\n\nХандықтың құрылуы дәстүрлі түрде 1465–1466 жылдармен байланыстырылады. Бұл оқиға қазақ мемлекеттілігінің маңызды белесі саналады.'),
 make(3,2,'«Сыбаға» дәстүрінің мәні неде?','Бір асым еттің артында үлкен құрмет тұр.','Сыбаға — сыйлы адамға арнап сақталатын немесе ұсынылатын дәм. Оны ата-әжеге, құдаға, алыстан келетін жақынға арнайды.\n\nМәні тағамның көлемінде емес: «сен есімізде болдың» деген ілтипатта.'),
 make(4,2,'Жыл қайыру дәстүрі: он екі жылдық мүшел','Халық уақытты жануар атауларымен есептеген.','Мүшел реті: тышқан, сиыр, барыс, қоян, ұлу, жылан, жылқы, қой, мешін, тауық, ит, доңыз.\n\nМұндай жыл санау Шығыс пен Орталық Азияның көптеген халқында кездеседі. Қазақта мүшел жасқа ерекше мән беріп, сақ болуға кеңес айтқан.'),
 make(5,3,'Домбыра: екі ішекке сыйған ұлт мұрасы','Күй — сөзсіз айтылатын шежіре.','Домбыра — қазақтың ең кең тараған ішекті аспабы. Оның көмегімен күй тартылып, ән мен жыр сүйемелденген.\n\n2014 жылы қазақтың дәстүрлі домбырамен күй тарту өнері ЮНЕСКО-ның материалдық емес мәдени мұра тізіміне енді.'),
 make(6,4,'Аманат сөзінің терең мағынасы','Аманат — сеніп тапсырылған жауапкершілік.','Аманат сөзі араб тілінен енген. Ол сақтауға берілген затты ғана емес, орындалуы тиіс өсиетті де білдіреді.\n\n«Аманатқа қиянат жүрмейді» деген сөз сенімді ақтаудың парыз екенін ұқтырады.'),
 make(7,5,'Ахмет Байтұрсынұлы: ұлт ұстазы','Әліпби түзіп, тіл білімінің іргесін қалаған ағартушы.','Ахмет Байтұрсынұлы (1872–1937) — ақын, ғалым, қоғам қайраткері. Ол араб графикасына негізделген қазақ жазуын реформалады, оны «төте жазу» деп атайды.\n\n«Қазақ» газетін шығаруға жетекшілік етіп, халықты білімге шақырды.'),
 make(8,6,'Баян-Өлгей қазақтарының сақталған дәстүрлері','Алтай бөктерінде тіл мен салт күнделікті өмірде жалғасып келеді.','Баян-Өлгей — Моңғолияның батысындағы, тұрғындарының басым бөлігі қазақтар болатын аймақ.\n\nМұнда киіз үй, сырмақ пен тұскиіз тігу, бүркітпен аң аулау өнері сақталған. Наурыз бен той-томалақ Қазақстан қазақтарымен ортақ рухани тамырды көрсетеді.')
];
const WORDS = [['Асар','Үлкен жұмысты ағайын-көрші болып ақысыз бітіру.'],['Сүйінші','Қуанышты хабар жеткізгенде сұралатын сый.'],['Кебеже','Азық-түлік сақтайтын сандық.'],['Ерулік','Жаңа қоныстанған көршіге берілетін қонақасы.'],['Шашу','Қуанышты сәтте шашылатын тәтті.']];
const FACTS = ['Киіз үйдің төбесіндегі дөңгелек — шаңырақ — отбасы мен әулеттің символы.','Шолпы — бұрымға тағылатын, жүргенде сыңғырлайтын әшекей.','Бесікке салу — сәбиге арналған дәстүрлі рәсім.','Қазақ зергерлері күмісті ерекше қадірлеген: халық оны тазалықпен байланыстырған.'];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let posts = seed, cat = -1, editId = null, fact = 0;
try { posts = JSON.parse(localStorage.getItem(KEY)) || seed; } catch (e) {}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(posts)); return true; }
  catch (e) { alert('Сақталмады: браузер жады толы. Кішірек сурет таңдаңыз.'); return false; }
}
const minutes = p => Math.max(1, Math.ceil(p.text.split(/\s+/).length / 150));
const pic = p => `<div class="pic" ${p.img ? `style="background-image:url(${p.img})"` : ''}>${p.img ? '' : ICONS[p.cat]}</div>`;
const meta = p => `<small>${esc(p.author)} | ${p.date} | ${minutes(p)} мин | 👁 ${p.views}${p.fav ? ' | ★' : ''}</small>`;
const card = p => `<article class="card" tabindex="0" data-id="${p.id}">${pic(p)}<div><small>${CATS[p.cat]}</small><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>${meta(p)}</div></article>`;

function render() {
  const q = $('#search').value.trim().toLowerCase();
  const found = posts.filter(p => (cat === -1 || (cat === -2 ? p.fav : p.cat === cat)) && `${p.title} ${p.desc} ${p.text}`.toLowerCase().includes(q))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  $('#nav').innerHTML = [[-1,'Басты бет'], ...CATS.map((c, i) => [i, c]), [-2,'★ Таңдаулы']]
    .map(([i, c]) => `<button class="${i === cat ? 'on' : ''}" data-cat="${i}">${c}</button>`).join('');
  const top = cat === -1 && !q && found[0];
  $('#hero').innerHTML = top ? `<article tabindex="0" data-id="${top.id}">${pic(top)}<div><h1>${esc(top.title)}</h1><p>${esc(top.desc)}</p>${meta(top)}</div></article>` : '';
  $('#heading').textContent = q ? 'Іздеу нәтижесі' : cat === -1 ? 'Соңғы мақалалар' : cat === -2 ? 'Таңдаулы мақалалар' : CATS[cat];
  $('#list').innerHTML = found.map(card).join('') || '<p>Мақала табылмады. Басқа сөз жазып көріңіз немесе жаңа мақала қосыңыз.</p>';
  $('#popular').innerHTML = [...posts].sort((a, b) => b.views - a.views).slice(0, 4)
    .map(p => `<li tabindex="0" data-id="${p.id}">${esc(p.title)} — ${p.views} оқылым</li>`).join('');
  $('#stats').textContent = `Мақала саны: ${posts.length}. Жалпы оқылым: ${posts.reduce((s, p) => s + p.views, 0)}.`;
}

function show(p) {
  const link = encodeURIComponent(location.href), t = encodeURIComponent(p.title + ' — ' + p.desc);
  $('#reader').innerHTML = `<button class="link" data-act="close">Жабу ✕</button><h2>${esc(p.title)}</h2><p>${esc(p.desc)}</p>${meta(p)}${pic(p)}<div class="text">${esc(p.text)}</div>
  <button class="link" data-act="fav">${p.fav ? '★ Таңдаулыдан алу' : '☆ Таңдаулыға қосу'}</button><button class="link" data-act="edit">Өңдеу</button><button class="link" data-act="del">Өшіру</button>
  <p>Бөлісу: <a target="_blank" href="https://t.me/share/url?url=${link}&text=${t}">Telegram</a><a target="_blank" href="https://wa.me/?text=${t}%20${link}">WhatsApp</a></p>`;
  $('#reader').dataset.id = p.id;
  if (!$('#reader').open) $('#reader').showModal();
}

function openForm(p) {
  const f = $('#form');
  f.reset();
  editId = p ? p.id : null;
  $('#formTitle').textContent = p ? 'Мақаланы өңдеу' : 'Жаңа мақала';
  if (p) ['title','desc','text','cat','author'].forEach(k => f.elements[k].value = p[k]);
  $('#editor').showModal();
}

// Суретті кішірейтіп, LocalStorage-қа сыятын етеді
const shrink = file => new Promise((ok, fail) => {
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 900 / img.width), c = document.createElement('canvas');
    c.width = img.width * k; c.height = img.height * k;
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(img.src);
    ok(c.toDataURL('image/jpeg', .7));
  };
  img.onerror = fail;
  img.src = URL.createObjectURL(file);
});

$('#form').onsubmit = async e => {
  e.preventDefault();
  const f = e.target.elements;
  const old = posts.find(p => p.id === editId);
  let img = old ? old.img : '';
  if (f.file.files[0]) {
    try { img = await shrink(f.file.files[0]); }
    catch (err) { return alert('Суретті ашу мүмкін болмады. JPG немесе PNG таңдаңыз.'); }
  }
  const data = {title:f.title.value.trim(), desc:f.desc.value.trim(), text:f.text.value.trim(), author:f.author.value.trim(), cat:+f.cat.value, img};
  if (!data.title || !data.desc || !data.text || !data.author) return alert('Барлық өрісті толтырыңыз.');
  const d = new Date(), today = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const backup = posts;
  posts = old ? posts.map(p => p === old ? {...p, ...data} : p) : [{id:Date.now(), date:today, views:0, fav:false, ...data}, ...posts];
  if (!save()) { posts = backup; return; }
  $('#editor').close();
  cat = -1; $('#search').value = '';
  render();
};

document.addEventListener('click', e => {
  const nav = e.target.closest('[data-cat]');
  if (nav) { cat = +nav.dataset.cat; return render(); }
  const item = e.target.closest('main [data-id]');
  if (item) {
    const p = posts.find(p => p.id === +item.dataset.id);
    p.views++; save(); render(); return show(p);
  }
  const act = e.target.dataset.act;
  if (!act) return;
  const p = posts.find(p => p.id === +$('#reader').dataset.id);
  if (act === 'close') $('#reader').close();
  if (act === 'fav') { p.fav = !p.fav; save(); render(); show(p); }
  if (act === 'edit') { $('#reader').close(); openForm(p); }
  if (act === 'del' && confirm('Мақала өшірілсін бе?')) {
    posts = posts.filter(x => x !== p); save(); $('#reader').close(); render();
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('[data-id]')) e.target.click(); });
$('#search').oninput = render;
$('#add').onclick = () => openForm();
$('#cancel').onclick = () => $('#editor').close();
$('#next').onclick = () => $('#fact').textContent = FACTS[++fact % FACTS.length];
$('#form').elements.cat.innerHTML = CATS.map((c, i) => `<option value="${i}">${c}</option>`).join('');
const w = WORDS[Math.floor(Date.now() / 864e5) % WORDS.length];
$('#word').innerHTML = `<h2>${w[0]}</h2><p>${w[1]}</p>`;
$('#fact').textContent = FACTS[0];
render();
