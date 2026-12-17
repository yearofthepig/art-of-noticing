{
let T = [];
const SEAS = ['winter', 'spring', 'summer', 'autumn'];
const RGB = {
  winter: [[220, 232, 245], [68, 101, 143]],
  spring: [[248, 220, 218], [166, 79, 74]],
  summer: [[251, 235, 184], [133, 102, 26]],
  autumn: [[244, 217, 195], [149, 83, 46]]
};
const L = {
  en: {
    tag: 'Small invitations to look a little closer. One challenge, as much time as you like.',
    hello: 'Hello, {n}',
    surprise: 'Surprise me',
    winter: 'Winter',
    spring: 'Spring',
    summer: 'Summer',
    autumn: 'Autumn',
    months: {
      winter: 'Challenges 1–6 · roughly January to March',
      spring: 'Challenges 7–13 · roughly April to June',
      summer: 'Challenges 14–20 · roughly July to September',
      autumn: 'Challenges 21–26 · roughly October to December'
    },
    mood: {
      winter: 'The light is short, so it’s precious. Notice what glows.',
      spring: 'Everything is waking up. Notice what’s new.',
      summer: 'Long days, bright light. Notice what’s warm.',
      autumn: 'Things change colour and let go. Notice what stays.'
    },
    look: {
      winter: 'This winter I’m looking forward to …',
      spring: 'This spring I’m looking forward to …',
      summer: 'This summer I’m looking forward to …',
      autumn: 'This autumn I’m looking forward to …'
    },
    lookHint: 'Write down whatever comes to mind: a person, a smell, a plan, a tiny thing.',
    count: '{d} of {n} noticed',
    open: 'Still to discover',
    done: 'Noticed',
    allDone: 'All noticed — lovely.',
    noneDone: 'Nothing yet.',
    tChal: 'Challenges',
    tMine: 'My noticings',
    tSet: 'Settings',
    back: 'All challenges',
    how: 'How to',
    or: 'Or try',
    yours: 'Your noticing',
    addPhoto: 'Add a photo',
    addHint: 'Take one or pick from your gallery',
    change: 'Change photo',
    remove: 'Remove photo',
    note: 'What did you notice?',
    fun: 'Just for fun',
    deep: 'Going deeper',
    grat: 'Gratitude & highlights',
    fav: 'My favourite moment lately',
    on: 'Noticed on',
    by: 'by',
    saved: 'Saved on this device',
    saving: 'Saving…',
    copy: 'Copy as text',
    copied: 'Copied — paste it anywhere',
    sharePdf: 'Share PDF',
    pdf: 'Save as PDF',
    making: 'Making PDF…',
    pdfFail: 'The PDF couldn’t be made. Please try again.',
    pdfNo: 'Saving files isn’t available in this view.',
    prev: 'Previous',
    next: 'Next',
    emptyMine: 'Nothing here yet. Pick a challenge and notice something — it will appear here.',
    lang: 'Language',
    name: 'Your name',
    nameHint: 'A nickname is fine. It appears on your pages and PDFs.',
    backup: 'Back up my noticings',
    restore: 'Restore a backup',
    wipe: 'Delete everything on this device',
    wipeQ: 'Delete all your noticings, photos and your name on this device? This cannot be undone.',
    yes: 'Delete',
    no: 'Cancel',
    restored: 'Backup restored',
    bad: 'That file isn’t a backup from this app',
    noStore: 'Storage is blocked in this browser, so nothing will be kept after you close the page.',
    dataNote: 'Everything stays on this device. Nothing is uploaded. Back up now and then, especially on iPhone.',
    backupOld: 'Your last backup was more than 15 days ago. Backing up now and then keeps your entries safe.',
    backupNever: 'You haven’t backed up yet. A backup file keeps your entries and photos safe.',
    proto: 'Saved on this device — works offline',
    noDl: 'Saving files isn’t available here, so use “Copy as text” on each challenge for now.',
    about: 'About this app',
    aboutT: 'An offline companion to The Art of Noticing. Everything stays on this device with no accounts or servers.',
    welcome: 'Welcome',
    welcomeT: 'A year of small challenges to help you notice the world around you.',
    ask: 'What should we call you?',
    go: 'Let’s start',
    page: 'Page',
    newVer: 'New version available — reload',
    reload: 'Reload'
  },
  de: {
    tag: 'Kleine Einladungen, genauer hinzusehen. Eine Challenge, so viel Zeit wie du magst.',
    hello: 'Hallo, {n}',
    surprise: 'Überrasch mich',
    winter: 'Winter',
    spring: 'Frühling',
    summer: 'Sommer',
    autumn: 'Herbst',
    months: {
      winter: 'Challenges 1–6 · ungefähr Januar bis März',
      spring: 'Challenges 7–13 · ungefähr April bis Juni',
      summer: 'Challenges 14–20 · ungefähr Juli bis September',
      autumn: 'Challenges 21–26 · ungefähr Oktober bis Dezember'
    },
    mood: {
      winter: 'Das Licht ist knapp, darum kostbar. Achte auf das, was leuchtet.',
      spring: 'Alles wacht auf. Achte auf das, was neu ist.',
      summer: 'Lange Tage, helles Licht. Achte auf das, was wärmt.',
      autumn: 'Die Dinge wechseln die Farbe und lassen los. Achte auf das, was bleibt.'
    },
    look: {
      winter: 'Darauf freue ich mich in diesem Winter …',
      spring: 'Darauf freue ich mich in diesem Frühling …',
      summer: 'Darauf freue ich mich in diesem Sommer …',
      autumn: 'Darauf freue ich mich in diesem Herbst …'
    },
    lookHint: 'Schreib auf, was dir einfällt: ein Mensch, ein Duft, ein Plan, eine Kleinigkeit.',
    count: '{d} von {n} entdeckt',
    open: 'Noch zu entdecken',
    done: 'Entdeckt',
    allDone: 'Alles entdeckt – schön.',
    noneDone: 'Noch nichts.',
    tChal: 'Challenges',
    tMine: 'Meine Momente',
    tSet: 'Einstellungen',
    back: 'Alle Challenges',
    how: 'So geht’s',
    or: 'Oder so',
    yours: 'Dein Moment',
    addPhoto: 'Foto hinzufügen',
    addHint: 'Aufnehmen oder aus der Galerie wählen',
    change: 'Foto ändern',
    remove: 'Foto entfernen',
    note: 'Was ist dir aufgefallen?',
    fun: 'Einfach so',
    deep: 'Tiefer gehen',
    grat: 'Dankbarkeit & Highlights',
    fav: 'Mein schönster Moment zuletzt',
    on: 'Bemerkt am',
    by: 'von',
    saved: 'Auf diesem Gerät gespeichert',
    saving: 'Speichert…',
    copy: 'Als Text kopieren',
    copied: 'Kopiert – überall einfügbar',
    sharePdf: 'PDF teilen',
    pdf: 'Als PDF speichern',
    making: 'PDF wird erstellt…',
    pdfFail: 'Das PDF konnte nicht erstellt werden. Bitte nochmal versuchen.',
    pdfNo: 'Dateien speichern geht in dieser Ansicht nicht.',
    prev: 'Zurück',
    next: 'Weiter',
    emptyMine: 'Noch nichts da. Wähl eine Challenge und entdecke etwas – es erscheint dann hier.',
    lang: 'Sprache',
    name: 'Dein Name',
    nameHint: 'Ein Spitzname reicht. Er steht auf deinen Seiten und PDFs.',
    backup: 'Meine Momente sichern',
    restore: 'Sicherung wiederherstellen',
    wipe: 'Alles auf diesem Gerät löschen',
    wipeQ: 'Alle Momente, Fotos und deinen Namen auf diesem Gerät löschen? Das lässt sich nicht rückgängig machen.',
    yes: 'Löschen',
    no: 'Abbrechen',
    restored: 'Sicherung wiederhergestellt',
    bad: 'Diese Datei ist keine Sicherung aus dieser App',
    noStore: 'Speichern ist in diesem Browser blockiert – nach dem Schließen ist alles weg.',
    dataNote: 'Alles bleibt auf diesem Gerät. Nichts wird hochgeladen. Sichere ab und zu, besonders auf dem iPhone.',
    backupOld: 'Deine letzte Sicherung ist älter als 15 Tage. Eine gelegentliche Sicherung hält deine Einträge sicher.',
    backupNever: 'Du hast noch keine Sicherung erstellt. Eine Sicherungsdatei schützt deine Einträge und Fotos.',
    proto: 'Auf diesem Gerät gespeichert – funktioniert offline',
    noDl: 'Dateien speichern geht hier nicht – nutze vorerst „Als Text kopieren“ bei jeder Challenge.',
    about: 'Über diese App',
    aboutT: 'Ein Offline-Begleiter zu „The Art of Noticing“. Alles bleibt auf diesem Gerät, ohne Konten oder Server.',
    welcome: 'Willkommen',
    welcomeT: 'Ein Jahr kleiner Challenges, die dir helfen, die Welt um dich herum wahrzunehmen.',
    ask: 'Wie dürfen wir dich nennen?',
    go: 'Los geht’s',
    page: 'Seite',
    newVer: 'Neue Version verfügbar – neu laden',
    reload: 'Neu laden'
  }
};

const ls = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};

let lang = ls.get('aon-lang') || ((navigator.language || '').startsWith('de') ? 'de' : 'en');
const t = k => L[lang][k];
const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const today = () => {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
};
const fmtDate = s => {
  if (!s) return '';
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
};
const nowSeason = () => SEAS[Math.floor(new Date().getMonth() / 3)];
const openSeasons = new Set([nowSeason()]);

/* storage: IndexedDB, falls back to memory */
let db = null, mem = new Map(), urls = new Map(), persisted = false;
const idb = () => new Promise(res => {
  try {
    const r = indexedDB.open('aon', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('entries', { keyPath: 'task_id' });
    r.onsuccess = () => res(r.result);
    r.onerror = () => res(null);
  } catch (e) {
    res(null);
  }
});
const tx = (mode, fn) => new Promise((res, rej) => {
  const x = db.transaction('entries', mode);
  const s = x.objectStore('entries');
  const r = fn(s);
  x.oncomplete = () => res(r && r.result);
  x.onerror = () => rej(x.error);
  x.onabort = () => rej(x.error || new Error('aborted'));
});

async function ensurePersist() {
  if (persisted || !navigator.storage?.persist) return;
  try { persisted = await navigator.storage.persist(); } catch (e) {}
}

async function loadAll() {
  if (!db) return;
  const all = await tx('readonly', s => s.getAll());
  mem = new Map(all.map(e => [e.task_id, e]));
}

async function put(e) {
  e.updated = Date.now();
  mem.set(e.task_id, e);
  if (db) await tx('readwrite', s => s.put(e));
  if (e.task_id !== '_profile' && !String(e.task_id).startsWith('season-')) {
    await ensurePersist();
  }
}

async function wipe() {
  mem.clear();
  urls.forEach(u => URL.revokeObjectURL(u));
  urls.clear();
  if (db) await tx('readwrite', s => s.clear());
  try {
    localStorage.removeItem('aon-name');
    localStorage.removeItem('aon-last-backup');
  } catch (e) {}
}

const myName = () => mem.get('_profile')?.name || ls.get('aon-name') || '';
async function setName(n) {
  ls.set('aon-name', n);
  try { await put({ task_id: '_profile', name: n }); } catch (e) {}
}

const photoUrl = e => {
  if (!e || !e.photo) return '';
  if (!urls.has(e.task_id)) urls.set(e.task_id, URL.createObjectURL(e.photo));
  return urls.get(e.task_id);
};

const hasContent = e => !!(e && (e.photo || e.note || e.light || e.deep || e.fav || (e.grat || []).some(Boolean)));
const entry = id => mem.get(id) || {
  task_id: id, photo: null, note: '', light: '', deep: '',
  grat: ['', '', ''], fav: '', noticedOn: today(), created: Date.now()
};

async function shrink(file) {
  const img = await createImageBitmap(file);
  const m = 1600, k = Math.min(1, m / Math.max(img.width, img.height));
  const c = document.createElement('canvas');
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return await new Promise(r => c.toBlob(r, 'image/jpeg', .85));
}

const toast = m => {
  const el = $('toast');
  el.textContent = m;
  el.classList.add('on');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => el.classList.remove('on'), 2600);
};

const ask = (q, yes) => new Promise(r => {
  $('dlgText').textContent = q;
  $('dlgYes').textContent = yes;
  $('dlgNo').textContent = t('no');
  $('dlg').classList.add('on');
  $('dlgYes').focus();
  const done = v => {
    $('dlg').classList.remove('on');
    $('dlgYes').onclick = $('dlgNo').onclick = null;
    r(v);
  };
  $('dlgYes').onclick = () => done(true);
  $('dlgNo').onclick = () => done(false);
});

const icons = {
  c: '<path d="M4 7h3l2-2h6l2 2h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
  m: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 15l4-4 5 5 3-3 4 4"/>',
  s: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  v: '<path d="M6 9l6 6 6-6"/>',
  k: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff"/>'
};
const svg = (p, c = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${c}">${p}</svg>`;

function tabs(cur) {
  $('tabs').innerHTML = cur
    ? [['home', 'c', 'tChal'], ['mine', 'm', 'tMine'], ['settings', 's', 'tSet']]
        .map(([h, i, k]) => `<a href="#${h}" ${cur === h ? 'aria-current="page"' : ''}>${svg(icons[i])}${t(k)}</a>`)
        .join('')
    : '';
}

function welcome() {
  tabs('');
  $('view').innerHTML = `<section class="welcome"><h1>The Art of Noticing</h1><p>${t('welcomeT')}</p>
  <form id="wf" style="display:flex;flex-direction:column;gap:12px;margin-top:12px"><label class="lab" for="nm" style="font-size:18px">${t('ask')}</label><input type="text" id="nm" autocomplete="nickname" maxlength="40"><span style="font-size:14px;color:var(--soft)">${t('nameHint')}</span>
  <div class="chips">${[['en', 'English'], ['de', 'Deutsch']].map(([k, n]) => `<button type="button" class="chip" data-l="${k}" aria-pressed="${lang === k}">${n}</button>`).join('')}</div>
  <button class="btn" id="wgo" disabled>${t('go')}</button></form></section>`;
  const nm = $('nm');
  nm.oninput = () => { $('wgo').disabled = !nm.value.trim(); };
  $('view').querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
    lang = b.dataset.l;
    ls.set('aon-lang', lang);
    const v = nm.value;
    welcome();
    $('nm').value = v;
    $('nm').oninput();
  });
  $('wf').onsubmit = async ev => {
    ev.preventDefault();
    const n = nm.value.trim();
    if (!n) return;
    await setName(n);
    location.hash = 'home';
    render();
  };
  nm.focus();
}

function tile(x) {
  const c = x[lang], e = mem.get(x.task_id), u = photoUrl(e), d = hasContent(e);
  return `<button class="tile${u ? ' p' : ''}" data-go="${x.task_id}" style="background:var(--${x.season});color:var(--${x.season}d)"><small>${pad(x.number)}</small><h3>${esc(c.title)}</h3><span>${esc(c.task)}</span>${u ? `<img src="${u}" alt="">` : ''}${d ? svg(icons.k, 'tick') : ''}</button>`;
}

function home() {
  const n = myName();
  const anyEntry = T.some(x => hasContent(mem.get(x.task_id)));
  const nudge = anyEntry ? backupReminderText() : '';
  $('view').innerHTML = `<header class="top"><h1>${n ? esc(fill(t('hello'), { n })) : 'The Art of Noticing'}</h1><p>${t('tag')}</p><div class="row" style="margin-top:16px"><button class="btn" id="surp">${t('surprise')}</button></div></header>
  ${nudge ? `<a class="nudge" href="#settings">${esc(nudge)}</a>` : ''}
  ${SEAS.map(s => {
    const xs = T.filter(x => x.season === s);
    const done = xs.filter(x => hasContent(mem.get(x.task_id)));
    const todo = xs.filter(x => !hasContent(mem.get(x.task_id)));
    const lk = mem.get('season-' + s)?.text || '';
    return `<details class="season" data-s="${s}" style="background:var(--${s});color:var(--${s}d)" ${openSeasons.has(s) ? 'open' : ''}>
  <summary><h2>${t(s)}</h2><span class="count">${fill(t('count'), { d: done.length, n: xs.length })}</span>${svg(icons.v, 'chev')}</summary>
  <div class="dots" aria-hidden="true">${xs.map(x => `<i class="${hasContent(mem.get(x.task_id)) ? 'on' : ''}"></i>`).join('')}</div>
  <div class="inner" style="color:var(--ink)"><p class="mood">${t('months')[s]}<br>${t('mood')[s]}</p>
   <div class="look" style="background:var(--${s})"><label for="lk-${s}" style="color:var(--${s}d)">${t('look')[s]}</label><span>${t('lookHint')}</span><textarea id="lk-${s}" data-look="${s}">${esc(lk)}</textarea></div>
   <p class="grp">${t('open')}</p>${todo.length ? `<div class="grid">${todo.map(tile).join('')}</div>` : `<p class="none">${t('allDone')}</p>`}
   <p class="grp">${t('done')}</p>${done.length ? `<div class="grid">${done.map(tile).join('')}</div>` : `<p class="none">${t('noneDone')}</p>`}
  </div></details>`;
  }).join('')}`;
  $('view').querySelectorAll('details.season').forEach(d => d.ontoggle = () => {
    d.open ? openSeasons.add(d.dataset.s) : openSeasons.delete(d.dataset.s);
  });
  $('view').querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  $('view').querySelectorAll('[data-look]').forEach(a => {
    let h;
    a.oninput = () => {
      clearTimeout(h);
      h = setTimeout(() => put({ task_id: 'season-' + a.dataset.look, text: a.value }).catch(() => {}), 400);
    };
  });
  $('surp').onclick = () => {
    const o = T.filter(x => !hasContent(mem.get(x.task_id)));
    const p = o.length ? o : T;
    go(p[Math.floor(Math.random() * p.length)].task_id);
  };
}

const go = id => { location.hash = 'c-' + id.slice(4); };

/* PDF */
const getJsPdf = () => window.jspdf?.jsPDF || null;
const blobToData = b => new Promise(r => {
  const f = new FileReader();
  f.onload = () => r(f.result);
  f.readAsDataURL(b);
});
const imgSize = u => new Promise(r => {
  const i = new Image();
  i.onload = () => r([i.naturalWidth, i.naturalHeight]);
  i.onerror = () => r([4, 3]);
  i.src = u;
});

async function makePdf(x, e) {
  const jsPDF = getJsPdf();
  if (!jsPDF) throw new Error('jsPDF unavailable');
  const c = x[lang], s = x.season, [bg, fg] = RGB[s], name = myName();
  const tint = bg.map(v => Math.round(v + (255 - v) * .45));
  let photo = null;
  if (e.photo) {
    const u = await blobToData(e.photo);
    photo = { u, sz: await imgSize(u) };
  }
  const W = 297, H = 210, HALF = 148.5, PW = 118.5, LX = 13, RX = HALF + 17, TOP = 14, FOOT = H - 9, BOT = H - 20;
  const has = v => v && String(v).trim();
  function run(doc, k, draw) {
    const f = (st, sz, col, fam = 'helvetica') => {
      doc.setFont(fam, st);
      doc.setFontSize(sz * k);
      doc.setTextColor(...col);
    };
    const INK = [47, 42, 54], SOFT = [94, 87, 104], LINE = [201, 193, 210];
    const lh = sz => sz * k * .3528 * 1.42;
    const block = (txt, x0, y, w, st, sz, col, fam) => {
      f(st, sz, col, fam);
      const ls = doc.splitTextToSize(String(txt), w), h = lh(sz);
      if (draw) ls.forEach((l, i) => doc.text(l, x0, y + h * .78 + i * h));
      return y + ls.length * h;
    };
    const rules = (x0, y, w, h, gap = 8) => {
      if (!draw) return;
      doc.setDrawColor(...LINE);
      doc.setLineWidth(.25);
      for (let yy = y + gap; yy <= y + h + .1; yy += gap) doc.line(x0, yy, x0 + w, yy);
    };
    let ok = true;
    /* left page */
    let y = TOP;
    f('bold', 8.5, fg);
    if (draw) {
      doc.setFillColor(...bg);
      doc.circle(LX + 1.6, y + 1.4, 1.6, 'F');
      doc.text(`${t(s).toUpperCase()} · ${pad(x.number)}`, LX + 5, y + 2.6);
    }
    y += 6;
    y = block(c.title, LX, y, PW, 'bold', 22, fg, 'times') + 2;
    y = block(c.task, LX, y, PW, 'bold', 12, INK) + 2.5;
    y = block(t('how'), LX, y, PW, 'bold', 9.5, fg);
    y = block(c.how_to, LX, y, PW, 'normal', 9.5, SOFT) + 1.5;
    y = block(t('or'), LX, y, PW, 'bold', 9.5, fg);
    y = block(c.or_try, LX, y, PW, 'normal', 9.5, SOFT);
    y += 4;
    f('normal', 10.5, INK);
    const noteLs = has(e.note) ? doc.splitTextToSize(e.note, PW) : [];
    const noteH = noteLs.length * lh(10.5) + (noteLs.length ? 3 : 0);
    const byY = BOT - 2;
    const frameBot = byY - 6 - noteH;
    const frameH = frameBot - y;
    if (frameH < 45) ok = false;
    if (draw) {
      if (photo) {
        let [iw, ih] = photo.sz;
        let w = PW, h = w * ih / iw;
        if (h > frameH) { h = frameH; w = h * iw / ih; }
        doc.addImage(photo.u, 'JPEG', LX + (PW - w) / 2, y + (frameH - h) / 2, w, h);
      } else {
        doc.setFillColor(...tint);
        doc.setDrawColor(...fg);
        doc.setLineWidth(.5);
        doc.setLineDashPattern([2, 1.5], 0);
        doc.roundedRect(LX, y, PW, frameH, 4, 4, 'FD');
        doc.setLineDashPattern([], 0);
        f('bold', 9.5, fg);
        doc.text(lang === 'de' ? 'Foto, Zeichnung, Comic, Collage – wie du magst.' : 'Photo, drawing, comic, collage — your way.', LX + PW / 2, y + frameH - 6, { align: 'center' });
      }
      f('normal', 10.5, INK);
      noteLs.forEach((l, i) => doc.text(l, LX, frameBot + 3 + lh(10.5) * .78 + i * lh(10.5)));
      f('normal', 9, SOFT);
      const d = fmtDate(e.noticedOn);
      doc.text(t('on'), LX, byY);
      let xx = LX + doc.getTextWidth(t('on') + ' ');
      if (d) {
        f('bold', 9, INK);
        doc.text(d, xx, byY);
        xx += doc.getTextWidth(d + '  ');
      } else {
        doc.setDrawColor(...LINE);
        doc.line(xx, byY + .5, xx + 40, byY + .5);
        xx += 43;
      }
      f('normal', 9, SOFT);
      doc.text(t('by'), xx, byY);
      xx += doc.getTextWidth(t('by') + ' ');
      if (name) {
        f('bold', 9, INK);
        doc.text(name, xx, byY);
      } else {
        doc.setDrawColor(...LINE);
        doc.line(xx, byY + .5, LX + PW, byY + .5);
      }
    }
    /* right page */
    y = TOP;
    y = block(t('fun').toUpperCase(), RX, y, PW, 'bold', 8.5, fg) + .8;
    y = block(c.light_question, RX, y, PW, 'normal', 10.5, INK) + 1.5;
    if (has(e.light)) y = block(e.light, RX, y, PW, 'italic', 10.5, INK) + 3;
    else { rules(RX, y, PW, 16); y += 19; }
    if (draw) {
      doc.setDrawColor(...bg);
      doc.setLineWidth(.7);
      doc.line(RX, y, RX + PW, y);
    }
    y += 4;
    y = block(t('deep').toUpperCase(), RX, y, PW, 'bold', 8.5, fg) + .8;
    y = block(c.deep_question, RX, y, PW, 'normal', 10.5, INK) + 1.5;
    /* gratitude box measured from the bottom */
    const rows = [...c.gratitude.map((g, i) => [g, e.grat[i]]), [t('fav') + ':', e.fav]];
    let bh = 9;
    f('bold', 9.5, INK);
    const rowH = rows.map(([g, a]) => {
      const gl = doc.splitTextToSize(g, PW - 8).length * lh(9.5);
      f('italic', 9.5, INK);
      const al = has(a) ? doc.splitTextToSize(a, PW - 8).length * lh(9.5) : 6.5;
      f('bold', 9.5, INK);
      return gl + al + 2;
    });
    bh += rowH.reduce((p, q) => p + q, 0) + 2;
    const by = BOT - bh;
    const deepH = by - 4 - y;
    if (has(e.deep)) {
      f('italic', 10.5, INK);
      const dh = doc.splitTextToSize(e.deep, PW).length * lh(10.5);
      if (dh > deepH) ok = false;
      if (draw) block(e.deep, RX, y, PW, 'italic', 10.5, INK);
    } else {
      if (deepH < 16) ok = false;
      rules(RX, y, PW, deepH);
    }
    if (deepH < 0) ok = false;
    if (draw) {
      doc.setFillColor(...tint);
      doc.roundedRect(RX, by, PW, bh, 3, 3, 'F');
      f('bold', 9.5, fg);
      doc.text(t('grat'), RX + 4, by + 6);
      let yy = by + 9;
      rows.forEach(([g, a]) => {
        yy = block(g, RX + 4, yy, PW - 8, 'bold', 9.5, INK);
        if (has(a)) yy = block(a, RX + 4, yy, PW - 8, 'italic', 9.5, INK);
        else {
          doc.setDrawColor(...LINE);
          doc.setLineWidth(.25);
          doc.line(RX + 4, yy + 5.5, RX + PW - 4, yy + 5.5);
          yy += 6.5;
        }
        yy += 2;
      });
    }
    /* fold and footers */
    if (draw) {
      doc.setDrawColor(225, 220, 232);
      doc.setLineWidth(.2);
      doc.setLineDashPattern([1.5, 2], 0);
      doc.line(HALF, 6, HALF, H - 6);
      doc.setLineDashPattern([], 0);
      f('normal', 8, SOFT);
      doc.text('The Art of Noticing' + (name ? ' · ' + name : ''), LX, FOOT);
      doc.text('The Art of Noticing', RX + PW, FOOT, { align: 'right' });
    }
    return ok;
  }
  let k = 1;
  const probe = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' });
  while (k > .62 && !run(probe, k, false)) k -= .04;
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' });
  doc.setProperties({ title: c.title, author: name || '', subject: 'The Art of Noticing' });
  run(doc, k, true);
  const safe = s => s.normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  return {
    blob: doc.output('blob'),
    filename: `Noticing-${pad(x.number)}-${safe(c.title)}${name ? '-' + safe(name) : ''}.pdf`
  };
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 1500);
}

async function shareOrSaveFile(blob, filename, title) {
  const file = new File([blob], filename, { type: blob.type || 'application/octet-stream' });
  if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
    try {
      await navigator.share({ files: [file], title });
      return 'shared';
    } catch (err) {
      if (err && (err.name === 'AbortError' || /abort|cancel|declin/i.test(String(err.message || err)))) {
        return 'cancelled';
      }
    }
  }
  downloadBlob(blob, filename);
  return 'downloaded';
}

function challenge(n) {
  const x = T.find(y => y.number === n);
  if (!x) { location.hash = 'home'; return; }
  const c = x[lang], e = entry(x.task_id), s = x.season, u = photoUrl(e), name = myName();
  const prev = T.find(y => y.number === n - 1), next = T.find(y => y.number === n + 1);
  $('view').innerHTML = `<header class="band" style="background:var(--${s});color:var(--${s}d)">
  <button class="back" id="bk" style="color:inherit">‹ ${t('back')}</button>
  <small>${t(s)} · ${pad(n)}</small><h1>${esc(c.title)}</h1><p class="task" style="color:var(--ink)">${esc(c.task)}</p></header>
  <section class="sec"><span class="lab" style="color:var(--${s}d)">${t('how')}</span><p style="color:var(--soft)">${esc(c.how_to)}</p><p style="margin:10px 0 0"><b style="color:var(--${s}d)">${t('or')}:</b> ${esc(c.or_try)}</p></section>
  <section class="sec"><h2>${t('yours')}</h2>
   <label class="photo" id="ph" style="border-color:var(--${s}d)">${u ? `<img src="${u}" alt="${esc(c.title)}">` : `${svg(icons.c).replace('<svg', '<svg width="34" height="34"')}<span style="color:var(--${s}d)">${t('addPhoto')}</span><span style="font-weight:400;font-size:14px">${t('addHint')}</span>`}<input type="file" accept="image/*" id="file"></label>
   ${u ? `<div class="row" style="margin-top:10px"><button class="btn quiet" id="chg">${t('change')}</button><button class="btn quiet" id="rm">${t('remove')}</button></div>` : ''}
   <div class="field"><label class="lab" for="note">${t('note')}</label><textarea id="note">${esc(e.note)}</textarea></div>
   <div class="field"><label class="lab" for="on">${t('on')}</label><input type="date" id="on" value="${esc(e.noticedOn)}"></div>
   ${name ? `<p class="by">${t('by')} <b>${esc(name)}</b></p>` : ''}</section>
  <section class="sec"><span class="lab" style="color:var(--${s}d)">${t('fun')}</span><p>${esc(c.light_question)}</p><textarea id="light" aria-label="${t('fun')}">${esc(e.light)}</textarea></section>
  <section class="sec"><span class="lab" style="color:var(--${s}d)">${t('deep')}</span><p>${esc(c.deep_question)}</p><textarea id="deep" style="min-height:140px" aria-label="${t('deep')}">${esc(e.deep)}</textarea></section>
  <section class="sec" style="background:var(--${s})"><span class="lab" style="color:var(--${s}d)">${t('grat')}</span>
   ${c.gratitude.map((g, i) => `<div class="field"><label class="lab" for="g${i}" style="font-weight:600">${esc(g)}</label><input type="text" id="g${i}" value="${esc(e.grat[i])}"></div>`).join('')}
   <div class="field"><label class="lab" for="fav" style="font-weight:600">${t('fav')}:</label><input type="text" id="fav" value="${esc(e.fav)}"></div></section>
  <div class="saved" id="sv">${hasContent(e) ? t('saved') : ''}</div>
  <div class="row" style="justify-content:center;margin-top:8px"><button class="btn" id="pdf">${t('pdf')}</button><button class="btn ghost" id="cp">${t('copy')}</button></div>
  <div class="pn">${prev ? `<button class="btn quiet" id="pv">‹ ${t('prev')}</button>` : '<span></span>'}${next ? `<button class="btn quiet" id="nx">${t('next')} ›</button>` : ''}</div>`;
  scrollTo(0, 0);
  $('bk').onclick = () => { openSeasons.add(s); location.hash = 'home'; };
  if (prev) $('pv').onclick = () => go(prev.task_id);
  if (next) $('nx').onclick = () => go(next.task_id);
  const grab = () => {
    e.note = $('note').value;
    e.noticedOn = $('on').value;
    e.light = $('light').value;
    e.deep = $('deep').value;
    e.grat = [0, 1, 2].map(i => $('g' + i).value);
    e.fav = $('fav').value;
  };
  let h;
  const save = () => {
    $('sv').textContent = t('saving');
    clearTimeout(h);
    h = setTimeout(async () => {
      grab();
      try {
        await put(e);
        $('sv').textContent = t('saved');
      } catch (err) {
        $('sv').textContent = t('noStore');
      }
    }, 400);
  };
  ['note', 'on', 'light', 'deep', 'g0', 'g1', 'g2', 'fav'].forEach(i => $(i).addEventListener('input', save));
  $('file').onchange = async ev => {
    const f = ev.target.files[0];
    if (!f) return;
    $('sv').textContent = t('saving');
    grab();
    try { e.photo = await shrink(f); } catch (err) { e.photo = f; }
    if (urls.has(e.task_id)) { URL.revokeObjectURL(urls.get(e.task_id)); urls.delete(e.task_id); }
    try { await put(e); } catch (err) { toast(t('noStore')); }
    challenge(n);
  };
  if (u) {
    $('chg').onclick = () => $('file').click();
    $('rm').onclick = async () => {
      grab();
      e.photo = null;
      if (urls.has(e.task_id)) URL.revokeObjectURL(urls.get(e.task_id));
      urls.delete(e.task_id);
      try { await put(e); } catch (err) { toast(t('noStore')); }
      challenge(n);
    };
  }
  $('pdf').onclick = async () => {
    const b = $('pdf');
    b.disabled = true;
    b.textContent = t('making');
    grab();
    try {
      const r = await makePdf(x, e);
      await shareOrSaveFile(r.blob, r.filename, c.title);
    } catch (err) {
      if (err !== undefined && !/declin|cancel|abort/i.test(String(err && (err.code || err.message || err)))) {
        toast(t('pdfFail'));
      }
    } finally {
      b.disabled = false;
      b.textContent = t('pdf');
    }
  };
  $('cp').onclick = async () => {
    grab();
    const lines = [
      `${c.title} — ${fmtDate(e.noticedOn)}${name ? ' · ' + name : ''}`,
      c.task, e.note, '',
      t('fun') + ': ' + c.light_question, e.light, '',
      t('deep') + ': ' + c.deep_question, e.deep, '',
      t('grat'),
      ...c.gratitude.map((g, i) => g + ' ' + e.grat[i]),
      t('fav') + ': ' + e.fav, '',
      '— The Art of Noticing'
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      toast(t('copied'));
    } catch (err) {
      toast('Copy blocked');
    }
  };
}

function mine() {
  const items = [...mem.values()]
    .filter(e => hasContent(e) && T.some(y => y.task_id === e.task_id))
    .sort((a, b) => (b.noticedOn || '').localeCompare(a.noticedOn || '') || (b.updated || 0) - (a.updated || 0));
  $('view').innerHTML = `<header class="top"><h1>${t('tMine')}</h1></header>${items.length ? `<div class="list">${items.map(e => {
    const x = T.find(y => y.task_id === e.task_id), c = x[lang], u = photoUrl(e);
    return `<button class="entry" data-go="${x.task_id}">${u ? `<img src="${u}" alt="">` : `<i class="ph" style="background:var(--${x.season})"></i>`}<div><b>${esc(c.title)}</b><span>${fmtDate(e.noticedOn)} · ${t(x.season)}</span><span>${esc((e.note || e.deep || e.light || '').slice(0, 80))}</span></div></button>`;
  }).join('')}</div>` : `<p class="empty">${t('emptyMine')}</p>`}`;
  $('view').querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
}

const d2b = u => {
  const [h, b] = u.split(',');
  const bin = atob(b);
  const a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return new Blob([a], { type: h.slice(5).split(';')[0] });
};

function backupReminderText() {
  const last = ls.get('aon-last-backup');
  if (!last) return t('backupNever');
  const [y, m, d] = last.split('-').map(Number);
  if (!y || !m || !d) return t('backupNever');
  const elapsedDays = (Date.now() - new Date(y, m - 1, d).getTime()) / 86400000;
  return elapsedDays > 15 ? t('backupOld') : '';
}

async function settings() {
  const reminder = backupReminderText();
  $('view').innerHTML = `<header class="top"><h1>${t('tSet')}</h1></header>
  <section class="sec"><label class="lab" for="nm">${t('name')}</label><input type="text" id="nm" maxlength="40" value="${esc(myName())}"><p style="font-size:14px;color:var(--soft);margin:6px 0 0">${t('nameHint')}</p></section>
  <section class="sec"><span class="lab">${t('lang')}</span><div class="chips">${[['en', 'English'], ['de', 'Deutsch']].map(([k, n]) => `<button class="chip" data-l="${k}" aria-pressed="${lang === k}">${n}</button>`).join('')}</div></section>
  <section class="sec"><p style="color:var(--soft)">${t('dataNote')}</p>${reminder ? `<p style="font-size:14px;color:var(--autumnd);font-weight:700;margin:8px 0 0">${esc(reminder)}</p>` : ''}<div class="row" style="margin-top:12px"><button class="btn" id="bu">${t('backup')}</button><label class="btn ghost" style="display:inline-flex;align-items:center">${t('restore')}<input type="file" id="rs" accept="application/json,.json" class="hide"></label></div></section>
  <section class="sec"><button class="btn quiet" id="wp" style="color:var(--springd)">${t('wipe')}</button></section>
  <section class="sec"><h2>${t('about')}</h2><p style="margin:0;color:var(--soft)">${t('aboutT')}</p></section>`;
  let h;
  $('nm').oninput = () => {
    clearTimeout(h);
    h = setTimeout(() => {
      const v = $('nm').value.trim();
      if (v) setName(v).catch(() => {});
    }, 400);
  };
  $('view').querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
    lang = b.dataset.l;
    ls.set('aon-lang', lang);
    render();
  });
  $('wp').onclick = async () => {
    if (await ask(t('wipeQ'), t('yes'))) {
      await wipe();
      location.hash = 'home';
      render();
    }
  };
  $('rs').onchange = async ev => {
    const f = ev.target.files[0];
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (d.app !== 'the-art-of-noticing' || !Array.isArray(d.entries)) throw new Error('bad backup');
      for (const e of d.entries) {
        const copy = { ...e };
        if (copy.photo) copy.photo = d2b(copy.photo);
        if (String(copy.task_id).startsWith('aon-')) {
          const g = Array.isArray(copy.grat) ? copy.grat : [];
          copy.grat = [0, 1, 2].map(i => String(g[i] ?? ''));
        }
        await put(copy);
      }
      urls.forEach(u => URL.revokeObjectURL(u));
      urls.clear();
      toast(t('restored'));
      render();
    } catch (err) {
      toast(t('bad'));
    }
  };
  $('bu').onclick = async () => {
    const entries = [];
    for (const e of mem.values()) {
      entries.push({ ...e, photo: e.photo ? await blobToData(e.photo) : null });
    }
    const stamp = today();
    const filename = `art-of-noticing-backup-${stamp}.json`;
    const data = JSON.stringify({ app: 'the-art-of-noticing', version: 1, saved: stamp, entries });
    const blob = new Blob([data], { type: 'application/json' });
    const res = await shareOrSaveFile(blob, filename, filename);
    if (res !== 'cancelled') {
      ls.set('aon-last-backup', stamp);
      render();
    }
  };
}

function render() {
  document.documentElement.lang = lang;
  $('protoNote').textContent = db ? t('proto') : t('noStore');
  if (!myName()) { welcome(); return; }
  const h = location.hash.slice(1) || 'home';
  const m = h.match(/^c-(\d+)$/);
  if (m) { tabs('home'); challenge(Number(m[1])); }
  else if (h === 'mine') { tabs('mine'); mine(); }
  else if (h === 'settings') { tabs('settings'); settings(); }
  else { tabs('home'); home(); }
}

function initServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('./sw.js').then(reg => {
    const promptUpdate = () => {
      if (!navigator.serviceWorker.controller) return;
      $('updateText').textContent = t('newVer');
      $('updateBtn').textContent = t('reload');
      $('updateBar').hidden = false;
      $('updateBtn').onclick = () => {
        if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        location.reload();
      };
    };
    if (reg.waiting) promptUpdate();
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      if (!nw) return;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed') promptUpdate();
      });
    });
  }).catch(() => {});
  let reloading = false;
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading || !hadController) return;
    reloading = true;
    location.reload();
  });
}

async function loadTasks() {
  const res = await fetch('./tasks.json');
  if (!res.ok) throw new Error('tasks load failed');
  const json = await res.json();
  T = Array.isArray(json.tasks) ? json.tasks : [];
}

addEventListener('hashchange', render);
(async () => {
  try { await loadTasks(); } catch (e) { T = []; }
  db = await idb();
  try { await loadAll(); } catch (e) { db = null; }
  initServiceWorker();
  render();
})();
}