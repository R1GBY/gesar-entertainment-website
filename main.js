(() => {
  'use strict';

  const REALMS = [
    ['Ebedi Nizam', '#5E5680', '#fff', ['Elf Empire', 'Elves made near-immortal by an ancient ritual. They once ruled the whole continent and now hold a dwindling empire behind the Great Mountains.'], ['Elf İmparatorluğu', 'Kadim bir ritüelle neredeyse ölümsüzleşmiş elfler. Bir zamanlar tüm kıtaya hükmettiler; şimdi Yüce Dağlar\'ın ardında giderek eriyen bir imparatorluğu ellerinde tutuyorlar.']],
    ['Kızıl Misak', '#A0503A', '#fff', ['Dwarven Realm', 'The Crimson Pact: dwarves of the iron mountains, zealots of the Crimson Fungus, who claim every iron vein and wall their conquests with the Walls of Barzar.'], ['Cüce Devleti', 'Demir dağlarının cüceleri; Kızıl Fungus\'u kutsal sayar, her demir damarında hak iddia eder ve fetihlerini Barzar Surları\'yla çevirirler.']],
    ['Durem Kawir', '#8F5F68', '#fff', ['Kelruna Kingdom', 'The giant insect kingdom of the Kelruna in the east, bound to its Queen\'s pheromones. It colonises rather than conquers and grows its buildings as living flesh.'], ['Kelruna Krallığı', 'Kelrunaların, kraliçelerinin feromonlarına bağlı doğudaki dev böcek krallığı. Fethetmek yerine kolonileştirir, binalarını canlı et olarak büyütür.']],
    ['Dalgakıran Sendikası', '#C9A548', '#141210', ['Amphibian Republic', 'The Breakwater Syndicate: an oligarchic republic of the coastal marshes that wants to own the continent\'s shipping. Your rank is the number of galleons you can launch.'], ['Amfibi Cumhuriyeti', 'Kıtanın deniz ticaretini tekeline almak isteyen kıyı bataklıklarının oligarşik cumhuriyeti. Toplumdaki yerinizi denize indirebildiğiniz kalyon sayısı belirler.']],
    ['Henâru', '#9DA661', '#141210', ['Henâru Realm', 'The four-armed Henâtirû of the northern plateau. They shun conquest, read fate in the stars from obsidian ziggurats and host the continent\'s great pilgrimage.'], ['Henâru Diyarı', 'Kuzey platosunun dört kollu Henâtirû\'su. Fetihten kaçınır, obsidyen zigguratlarından yıldızlarda kaderi okur ve kıtanın büyük haccına ev sahipliği yaparlar.']],
    ['Dergâh-ı Vâhid', '#4E6B50', '#fff', ['Human Empire · Rule', 'The imperial seat of the humans. It holds political power over four quarrelling kingdoms bound by a shared, ever-growing pantheon.'], ['İnsan İmparatorluğu · Yönetim', 'İnsanların imparatorluk merkezi. Ortak ve sürekli büyüyen bir panteonla birbirine bağlı, kavgacı dört krallığın siyasi yönetimini elinde tutar.']],
    ['Bedregân', '#5F5F8A', '#fff', ['Human Kingdom · Trade', 'The empire\'s merchant kingdom. It favours peace and trade with loyal brethren abroad, and pulls against its warlike neighbours.'], ['İnsan Krallığı · Ticaret', 'İmparatorluğun tüccar krallığı. Barışı ve sınır ötesindeki vefalı kardeşlerle ticareti savunur, savaşçı komşularına direnir.']],
    ['Kavm-i Hezâr-Mâbud', '#B4CBA8', '#141210', ['Human Kingdom · Military', 'The people of a thousand gods and the empire\'s sword-arm. It takes in the gods of every land it reaches and wants many more.'], ['İnsan Krallığı · Askeriye', 'Bin tanrının kavmi, imparatorluğun kılıç kolu. Ulaştığı her diyarın tanrılarını panteona katar ve daha fazlasını ister.']],
    ['Seng-i Bîdâr', '#8DB8B0', '#141210', ['Human Kingdom · Labour', 'The labouring backbone of the human empire, whose hands raise its cities and work its lands.'], ['İnsan Krallığı · Emek', 'İnsan imparatorluğunun emekçi omurgası; şehirlerini onun elleri yükseltir, topraklarını onun elleri işler.']],
  ];
  // Set `photo` to an image path (e.g. 'assets/team/oguz.jpg') to replace the placeholder.
  const TEAM = [
    { name: 'Oğuz Ağırbaş', role: { en: 'Creative Writer', tr: 'Kreatif Yazar' }, photo: null },
    { name: 'Sarper Dündar', role: { en: '3D Artist', tr: '3D Sanatçı' }, photo: null },
    { name: 'Umut Arda Kapan', role: { en: 'Software Developer', tr: 'Yazılım Geliştirici' }, photo: null },
    { name: 'Ziya Kutay Katlandur', role: { en: 'UI Designer', tr: 'Arayüz Tasarımcısı' }, photo: null },
  ];
  const STR = {
    en: { emailPh: 'your@email.com', subscribe: 'Subscribe', subscribed: 'Subscribed. Thank you.', topic: 'Topic', name: 'Name', email: 'Email', message: 'Message', send: 'Send', sentLabel: 'Thank you', sentMsg: 'Message sent. We will reply by email.', sending: 'Sending…', subscribeError: 'Something went wrong. Please try again.', sendError: 'Something went wrong. Please try again, or write to gesarentertainment@gmail.com.', portrait: 'Portrait', openFull: 'Open full size',
      heroContinent: 'In-game view: the whole continent of Aldenmere from high above, its realms in their colours', realmsMap: 'In-game screenshot: the whole continent in the political map mode, with realm names and army counts' },
    tr: { emailPh: 'eposta@adresiniz.com', subscribe: 'Abone ol', subscribed: 'Abone oldunuz. Teşekkürler.', topic: 'Konu', name: 'Ad', email: 'E-posta', message: 'Mesaj', send: 'Gönder', sentLabel: 'Teşekkürler', sentMsg: 'Mesajınız gönderildi. E-postayla yanıt vereceğiz.', sending: 'Gönderiliyor…', subscribeError: 'Bir sorun oluştu. Lütfen tekrar deneyin.', sendError: 'Bir sorun oluştu. Lütfen tekrar deneyin ya da gesarentertainment@gmail.com adresine yazın.', portrait: 'Portre', openFull: 'Tam boyutta aç',
      heroContinent: 'Oyun içi görünüm: yukarıdan Aldenmere kıtasının tamamı; ülkeler kendi renkleriyle', realmsMap: 'Oyun içi ekran görüntüsü: siyasi harita modunda kıtanın tamamı; ülke adları ve ordu sayılarıyla' },
  };
  // In-game screenshots from the current build: assets/<file>-960.webp and -1920.webp. The first one is shown large.
  const SHOTS = [
    { file: 'shot-town', en: 'A walled town beside a river, seen up close, with the game interface around it', tr: 'Nehir kıyısında surlarla çevrili bir kasabanın yakından görünümü ve oyun arayüzü' },
    { file: 'shot-mid', en: 'The province window open over the map', tr: 'Haritanın üzerinde açık eyalet penceresi' },
    { file: 'shot-fantasy', en: 'A settlement of white spires below snowy mountains', tr: 'Karlı dağların eteğinde beyaz kuleli bir yerleşim' },
    { file: 'shot-hives', en: 'A settlement in a dense forest, lit with orange lights', tr: 'Sık bir ormanın içinde turuncu ışıklarla aydınlanan bir yerleşim' },
  ];
  // Concept art (not in-game): assets/<file>-960.webp.
  const CONCEPT = [
    { file: 'harbor-quay', en: 'A crowded pilgrim harbour with a towering galleon', tr: 'Dev bir kalyonun yanaştığı kalabalık bir hacı limanı' },
    { file: 'ink-red-forest', en: 'Ink-wash river valley under crimson forests', tr: 'Kızıl ormanların altında mürekkep yıkama tekniğiyle bir nehir vadisi' },
    { file: 'beast-march', en: 'A rider on a great shaggy beast crossing dry plains', tr: 'Kurak ovaları geçen, iri ve tüylü bir hayvanın sırtındaki binici' },
  ];
  const FACTS = {
    en: [['Genre', 'Grand strategy'], ['Mode', 'Real-time with pause'], ['Setting', 'High fantasy'], ['Languages', 'English · Turkish'], ['Status', 'Pre-alpha']],
    tr: [['Tür', 'Büyük strateji'], ['Mod', 'Duraklatılabilir gerçek zamanlı'], ['Dünya', 'Fantastik'], ['Diller', 'İngilizce · Türkçe'], ['Durum', 'Pre-alpha']],
  };
  const TOPICS = { en: ['Press', 'Business', 'Jobs', 'Community'], tr: ['Basın', 'İş birliği', 'Kariyer', 'Topluluk'] };
  const channels = lang => [
    { k: lang === 'en' ? 'Email' : 'E-posta', lang, v: 'gesarentertainment@gmail.com', href: 'mailto:gesarentertainment@gmail.com' },
    { k: 'Discord', lang: 'en', v: '[ Discord invite ]', href: '#' },
    { k: 'X', lang: 'en', v: '@bellumomnium_', href: 'https://x.com/bellumomnium_' },
    { k: 'Reddit', lang: 'en', v: 'r/BellumOmnium_TR', href: 'https://www.reddit.com/r/BellumOmnium_TR/' },
    { k: 'Steam', lang: 'en', v: lang === 'en' ? 'Store page coming soon' : 'Mağaza sayfası yakında', href: null },
    { k: 'LinkedIn', lang: 'en', v: 'gesar-entertainment', href: 'https://www.linkedin.com/company/gesar-entertainment' },
  ];

  const VIEWS = ['game', 'team', 'contact'];
  const state = { view: 'game', lang: 'en', realm: 0, topic: 0 };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  try {
    const saved = localStorage.getItem('gesar-lang');
    if (saved === 'en' || saved === 'tr') state.lang = saved;
  } catch (e) {}

  /* ---------- Renderers ---------- */
  function renderFacts() {
    const el = $('#facts');
    el.classList.add('cells');
    el.innerHTML = FACTS[state.lang].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  }

  function renderRealms() {
    const i = state.lang === 'en' ? 3 : 4;
    $('#realm-list').innerHTML = REALMS.map((r, n) => `
      <li><button type="button" data-realm="${n}" style="--realm:${r[1]};--realm-fg:${r[2]}">
        <span class="r-name" lang="tr">${esc(r[0])}</span>
        <span class="r-type">${esc(r[i][0])}</span>
      </button></li>`).join('');
    $('#realm-desc').innerHTML = REALMS.map(r => `<p>${esc(r[i][1])}</p>`).join('');
    updateRealm();
  }

  function updateRealm() {
    const i = state.lang === 'en' ? 3 : 4;
    const r = REALMS[state.realm];
    $$('#realm-list button').forEach((b, n) => {
      const active = n === state.realm;
      b.setAttribute('aria-pressed', String(active));
    });
    const banner = $('#realm-banner');
    banner.style.setProperty('--realm', r[1]);
    banner.style.setProperty('--realm-fg', r[2]);
    $('#realm-type').textContent = r[i][0];
    const nameEl = $('#realm-name');
    nameEl.textContent = r[0];
    // The realm names are Turkish, so uppercasing follows Turkish rules (EBEDİ NİZAM).
    nameEl.lang = 'tr';
    $$('#realm-desc > p').forEach((p, n) => p.classList.toggle('on', n === state.realm));
  }

  function renderShots() {
    const t = STR[state.lang];
    // With an odd count the first shot spans both columns, so the grid has no gap.
    const wide = n => n === 0 && SHOTS.length % 2 === 1;
    $('#shots').innerHTML = SHOTS.map((s, n) => `
      <a class="frame shot${wide(n) ? ' shot-wide' : ''}" href="assets/${s.file}-1920.webp" target="_blank" rel="noopener" title="${esc(t.openFull)}">
        <img src="assets/${s.file}-960.webp" srcset="assets/${s.file}-960.webp 960w, assets/${s.file}-1920.webp 1920w" sizes="${wide(n) ? '(max-width: 1300px) 94vw, 1200px' : '(max-width: 760px) 94vw, (max-width: 1300px) 46vw, 590px'}" width="1920" height="1080" alt="${esc(s[state.lang])}"${n === 0 ? '' : ' loading="lazy"'}>
      </a>`).join('');
    $('#concept-art').innerHTML = CONCEPT.map(c => `
      <div class="frame"><img src="assets/${c.file}-960.webp" width="960" height="538" alt="${esc(c[state.lang])}" loading="lazy"></div>`).join('');
  }

  function renderTeam() {
    const el = $('#team-grid');
    el.classList.add('cells');
    el.innerHTML = TEAM.map(m => `
      <article class="member" data-reveal>
        <div class="portrait">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy">` : esc(STR[state.lang].portrait)}</div>
        <div class="member-info">
          <span lang="tr" class="member-name">${esc(m.name)}</span>
          <span class="member-role">${esc(m.role[state.lang])}</span>
        </div>
      </article>`).join('');
  }

  function renderChannels() {
    $('#channels').innerHTML = channels(state.lang).map(c => `
      <li>${c.href ? `<a href="${esc(c.href)}"${/^https?:/.test(c.href) ? ' target="_blank" rel="noopener"' : ''}>` : '<div class="ch-soon">'}
        <span lang="${c.lang}" class="ch-k">${esc(c.k)}</span>
        <span class="ch-v">${esc(c.v)}</span>
        <span aria-hidden="true" class="ch-arrow"${c.href ? '' : ' style="visibility:hidden"'}>↗</span>
      ${c.href ? '</a>' : '</div>'}</li>`).join('');
  }

  function renderTopics() {
    $('#topics').innerHTML = TOPICS[state.lang].map((label, n) =>
      `<button type="button" data-topic="${n}" aria-pressed="${n === state.topic}">${esc(label)}</button>`).join('');
  }

  function renderStrings() {
    const t = STR[state.lang];
    $$('[data-t]').forEach(el => { el.textContent = t[el.dataset.t]; });
    $$('[data-t-ph]').forEach(el => { el.placeholder = t[el.dataset.tPh]; });
    $$('[data-t-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.tAria]); });
    $$('[data-alt]').forEach(el => { el.alt = t[el.dataset.alt]; });
  }

  function renderAll() {
    renderStrings();
    renderFacts();
    renderRealms();
    renderShots();
    renderTeam();
    renderChannels();
    renderTopics();
    setupReveal();
  }

  /* ---------- Language ---------- */
  function setLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    $$('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    try { localStorage.setItem('gesar-lang', lang); } catch (e) {}
    renderAll();
  }

  /* ---------- Routing ---------- */
  function showView(view, scroll) {
    if (!VIEWS.includes(view)) view = 'game';
    state.view = view;
    $$('main[data-view]').forEach(m => { m.hidden = m.dataset.view !== view; });
    $$('.primary-nav a').forEach(a => {
      if (a.dataset.go === view) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (scroll) window.scrollTo(0, 0);
    setupReveal();
  }

  function go(view) {
    try { history.pushState(null, '', view === 'game' ? location.pathname + location.search : '#' + view); } catch (e) {}
    showView(view, true);
  }

  /* ---------- Motion ---------- */
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = !reduced && 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 }) : null;
  if (io) document.documentElement.classList.add('motion');

  function setupReveal() {
    if (!io) return;
    $$('[data-reveal]:not([data-rv])').forEach(el => { el.setAttribute('data-rv', ''); io.observe(el); });
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', e => {
    const goEl = e.target.closest('[data-go]');
    if (goEl) { e.preventDefault(); go(goEl.dataset.go); return; }
    // In-page links scroll without touching the hash, which belongs to the view router.
    const scrollEl = e.target.closest('[data-scroll]');
    if (scrollEl) {
      e.preventDefault();
      const target = document.getElementById(scrollEl.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    const langEl = e.target.closest('[data-set-lang]');
    if (langEl) { setLang(langEl.dataset.setLang); return; }
    const realmEl = e.target.closest('[data-realm]');
    if (realmEl) { state.realm = +realmEl.dataset.realm; updateRealm(); return; }
    const topicEl = e.target.closest('[data-topic]');
    if (topicEl) {
      state.topic = +topicEl.dataset.topic;
      $$('#topics button').forEach((b, n) => b.setAttribute('aria-pressed', String(n === state.topic)));
    }
  });

  const realmList = $('#realm-list');
  const pickRealm = e => {
    const b = e.target.closest('[data-realm]');
    if (b && +b.dataset.realm !== state.realm) { state.realm = +b.dataset.realm; updateRealm(); }
  };
  realmList.addEventListener('mouseover', pickRealm);
  realmList.addEventListener('focusin', pickRealm);

  // Form submissions are emailed to gesarentertainment@gmail.com via Web3Forms.
  // The access key is public by design (it only allows sending to the registered address).
  const WEB3FORMS_KEY = 'e936a78e-01ae-4d6f-85fd-e691e0b77c64';
  async function sendToWeb3Forms(fields) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, from_name: 'Gesar Entertainment website', language: state.lang.toUpperCase(), ...fields }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) throw new Error(json.message || res.status);
  }

  // Newsletter signups land in the inbox until a mailing-list service is chosen.
  $('#newsletter-form').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const btn = $('#newsletter-submit');
    const err = $('#newsletter-error');
    if (btn.disabled) return;
    const data = new FormData(form);
    const email = String(data.get('email') || '').trim();
    btn.disabled = true;
    err.hidden = true;
    btn.textContent = STR[state.lang].sending;
    try {
      await sendToWeb3Forms({
        subject: `New newsletter signup: ${email}`,
        email,
        signup: 'Newsletter (Dispatches)',
        // Proof of opt-in consent: the exact wording the visitor ticked, and when.
        consent: 'Yes',
        consent_text: document.querySelector(`#nl-consent-text .${state.lang}`).textContent.trim(),
        consented_at: new Date().toISOString(),
        botcheck: data.get('botcheck') ? true : '',
      });
      form.hidden = true;
      $('#newsletter-done').hidden = false;
    } catch (ex) {
      err.hidden = false;
    } finally {
      btn.disabled = false;
      btn.textContent = STR[state.lang].subscribe;
    }
  });

  $('#contact-form').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const btn = $('#contact-submit');
    const label = $('#contact-submit-label');
    const err = $('#contact-error');
    if (btn.disabled) return;
    const data = new FormData(form);
    const topic = TOPICS.en[state.topic];
    const name = String(data.get('name') || '').trim();
    btn.disabled = true;
    err.hidden = true;
    label.textContent = STR[state.lang].sending;
    try {
      await sendToWeb3Forms({
        subject: `[${topic}] Website message from ${name}`,
        topic,
        name,
        email: data.get('email'),
        message: data.get('message'),
        botcheck: data.get('botcheck') ? true : '',
      });
      form.hidden = true;
      $('#contact-sent').hidden = false;
    } catch (ex) {
      err.hidden = false;
    } finally {
      btn.disabled = false;
      label.textContent = STR[state.lang].send;
    }
  });

  window.addEventListener('popstate', () => showView(location.hash.slice(1), false));

  setLang(state.lang);
  showView(location.hash.slice(1), false);
})();
