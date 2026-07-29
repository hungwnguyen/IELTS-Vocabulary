'use strict';

/* =============== constants & storage =============== */
const LS_KEY = 'ieltsVocab100.v1';
const REVIEW_DAYS = [1, 3, 7, 14, 30];
const DAY_MS = 86400000;

let store = { learned: {}, quizBest: {}, typingBest: {}, theme: '' };
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) store = Object.assign(store, JSON.parse(raw));
} catch (e) {}
function saveStore() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(store)); } catch (e) {}
}

/* =============== data model =============== */
let TOPICS = [];   // {name, slug, icon, entries: [entry]}
let WORDS = [];    // flat entries: {idx, word, ipa, pos, vi, level, band, example, sourceUrl, sourceName, imageUrl, audioUrl, topicName, slug, icon}
let FORM_MAP = new Map(); // inflected form -> idx of curriculum word

function parseVocabulary(md) {
  const topics = [];
  let topic = null, entry = null;
  for (const line of md.split(/\r?\n/)) {
    let m;
    if ((m = line.match(/^## Topic:\s*(.+?)\s*$/))) {
      topic = { name: m[1], slug: '', icon: '📚', entries: [] };
      topics.push(topic); entry = null; continue;
    }
    if (topic && entry === null && (m = line.match(/^<!--\s*meta:\s*(.+?)\s*-->/))) {
      for (const part of m[1].split('|')) {
        const i = part.indexOf('=');
        if (i === -1) continue;
        const k = part.slice(0, i).trim(), v = part.slice(i + 1).trim();
        if (k === 'slug') topic.slug = v;
        else if (k === 'icon') topic.icon = v;
      }
      continue;
    }
    if (topic && (m = line.match(/^###\s*(?:\d+\.\s*)?(.+?)\s*$/))) {
      entry = { word: m[1], ipa: '', pos: '', vi: '', level: '', band: '', example: '', sourceUrl: '', sourceName: 'Dictionary' };
      topic.entries.push(entry); continue;
    }
    if (entry && (m = line.match(/^-\s*\*\*([^*]+?):?\*\*:?\s*(.+?)\s*$/))) {
      const key = m[1].trim().toLowerCase(), val = m[2].trim();
      if (key === 'ipa') entry.ipa = val;
      else if (key === 'part of speech') entry.pos = val;
      else if (key === 'vietnamese') entry.vi = val;
      else if (key === 'level') {
        const lm = val.match(/\b([ABC][12])\b/); entry.level = lm ? lm[1] : val;
        const bm = val.match(/(\d(?:\.\d)?\+)/); entry.band = bm ? bm[1] : '';
      }
      else if (key === 'example') entry.example = val;
      else if (key === 'source') {
        const sm = val.match(/\[([^\]]*)\]\(([^)]+)\)/);
        if (sm) { entry.sourceName = sm[1] || 'Dictionary'; entry.sourceUrl = sm[2]; }
        else entry.sourceUrl = val.replace(/[<>]/g, '');
      }
    }
  }
  return topics.filter(t => t.entries.length);
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function formsOf(w) {
  const out = new Set([w]);
  out.add(w + 's'); out.add(w + 'es'); out.add(w + 'd'); out.add(w + 'ed'); out.add(w + 'ing'); out.add(w + 'ly');
  if (w.endsWith('e')) out.add(w.slice(0, -1) + 'ing');
  if (w.endsWith('y')) { out.add(w.slice(0, -1) + 'ies'); out.add(w.slice(0, -1) + 'ied'); out.add(w.slice(0, -1) + 'ily'); }
  return out;
}

function buildModel(topics) {
  TOPICS = topics;
  WORDS = [];
  FORM_MAP = new Map();
  for (const t of topics) {
    if (!t.slug) t.slug = slugify(t.name);
    for (const e of t.entries) {
      e.idx = WORDS.length;
      e.topicName = t.name; e.slug = t.slug; e.icon = t.icon;
      e.imageUrl = e.imageUrl || '';
      e.imageAlt = e.imageAlt || (e.word + ' illustration');
      e.audioUrl = e.audioUrl || '';
      WORDS.push(e);
    }
  }
  for (const e of WORDS) {
    const w = e.word.toLowerCase();
    if (/[^a-z']/.test(w.replace(/-/g, ''))) {
      if (!FORM_MAP.has(w)) FORM_MAP.set(w, e.idx);
      continue;
    }
    for (const f of formsOf(w)) if (!FORM_MAP.has(f)) FORM_MAP.set(f, e.idx);
  }
}

/* =============== helpers =============== */
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function keyOf(e) { return e.word.toLowerCase(); }
function isLearned(e) { return !!store.learned[keyOf(e)]; }
function learnedRec(e) { return store.learned[keyOf(e)]; }
function setLearned(e, on) {
  const k = keyOf(e);
  if (on) store.learned[k] = { ts: Date.now(), last: Date.now(), n: 0 };
  else delete store.learned[k];
  saveStore(); refreshGlobalProgress();
}
function dueAt(rec) { return rec.last + REVIEW_DAYS[Math.min(rec.n, REVIEW_DAYS.length - 1)] * DAY_MS; }
function isDue(e) { const r = learnedRec(e); return !!r && dueAt(r) <= Date.now(); }
function dueWords() { return WORDS.filter(isDue); }
function learnedCount() { return WORDS.filter(isLearned).length; }
function shuffleArr(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
function fmtDate(ts) {
  return new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

/* Render an example sentence: bold the headword, highlight reused earlier words. */
function renderExample(e) {
  return e.example.split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/).map(part => {
    const hit = FORM_MAP.get(part.toLowerCase());
    if (hit === undefined) return esc(part);
    if (hit === e.idx) return '<strong class="headword">' + esc(part) + '</strong>';
    if (hit < e.idx) {
      const w = WORDS[hit];
      return '<span class="reuse" role="button" tabindex="0" data-idx="' + hit + '" title="Reused word · Từ đã học: ' +
        esc(w.word) + ' — ' + esc(w.vi) + '">' + esc(part) + '</span>';
    }
    return esc(part);
  }).join('');
}

function badgesHtml(e) {
  return '<span class="badges">' +
    '<span class="badge">' + esc(e.pos) + '</span>' +
    '<span class="badge lv">' + esc(e.level) + (e.band ? ' · ' + esc(e.band) : '') + '</span>' +
    '</span>';
}


/* =============== media =============== */
function mediaHtml(e, mode) {
  const cls = mode ? ' ' + mode : '';
  let img = e.imageUrl ?
    '<a class="media-image-link" data-nofl href="' + esc(e.imageUrl) + '" target="_blank" rel="noopener" title="Open image · Mở ảnh">' +
    '<img class="word-image" loading="lazy" src="' + esc(e.imageUrl) + '" alt="' + esc(e.imageAlt || e.word) + '">' +
    '</a>' : '';
  if (img && mode !== 'word-list-media') {
    img = '<span class="media-image-link">' +
      '<img class="word-image" loading="lazy" decoding="async" draggable="false" src="' + esc(e.imageUrl) + '" alt="' + esc(e.imageAlt || e.word) + '">' +
      '</span>';
  }
  const nativeAudio = e.audioUrl ? '<audio class="audio-player" data-nofl controls preload="none" src="' + esc(e.audioUrl) + '"></audio>' : '';
  return '<div class="word-media' + cls + '">' + img +
    '<div class="audio-tools">' +
    '<button class="btn small audio-btn" type="button" data-nofl data-speak="' + e.idx + '" title="Hear pronunciation · Nghe phát âm">🔊 Hear</button>' +
    nativeAudio + '</div></div>';
}

function speakWord(e) {
  if (!e || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(e.word);
  utterance.lang = 'en-GB';
  utterance.rate = 0.82;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

document.addEventListener('click', ev => {
  const btn = ev.target.closest('[data-speak]');
  if (!btn) return;
  ev.preventDefault();
  ev.stopPropagation();
  speakWord(WORDS[+btn.dataset.speak]);
});

/* =============== global progress =============== */
function refreshGlobalProgress() {
  const total = WORDS.length, n = learnedCount(), due = dueWords().length;
  document.getElementById('hdr-count').textContent = n + ' / ' + total + ' learned';
  document.getElementById('hdr-bar-fill').style.width = (total ? n / total * 100 : 0) + '%';
  const pill = document.getElementById('due-pill');
  pill.hidden = due === 0;
  pill.textContent = due;
  const active = document.querySelector('.view.active');
  if (active && active.id === 'view-home') renderHome();
  if (active && active.id === 'view-review') renderReview();
}

/* =============== router =============== */
function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
  document.querySelectorAll('#nav .tab').forEach(t => t.classList.toggle('active', t.dataset.view === name));
  if (name === 'home') renderHome();
  else if (name === 'words') renderWordList();
  else if (name === 'cards') { if (!cardSession.list.length) startCardsFromControls(); else renderCard(); }
  else if (name === 'typing') { if (!typingSession) renderTypingSetup(); else renderTypingQuestion(); }
  else if (name === 'quiz') { if (!quiz) renderQuizSetup(); }
  else if (name === 'review') renderReview();
  window.scrollTo({ top: 0 });
}
document.getElementById('nav').addEventListener('click', ev => {
  const t = ev.target.closest('.tab');
  if (t) showView(t.dataset.view);
});

/* =============== HOME =============== */
function renderHome() {
  const total = WORDS.length, n = learnedCount(), due = dueWords().length;
  const pct = total ? Math.round(n / total * 100) : 0;
  const C = 2 * Math.PI * 54;
  const ring = document.getElementById('ring-fg');
  ring.setAttribute('stroke-dasharray', C.toFixed(1));
  ring.setAttribute('stroke-dashoffset', (C * (1 - (total ? n / total : 0))).toFixed(1));
  document.getElementById('ring-pct').textContent = pct + '%';
  document.getElementById('st-learned').textContent = n;
  document.getElementById('st-due').textContent = due;
  document.getElementById('st-due-tile').classList.toggle('due-hot', due > 0);
  document.getElementById('st-topics').textContent =
    TOPICS.filter(t => t.entries.every(isLearned)).length + ' / ' + TOPICS.length;
  const rvBtn = document.getElementById('btn-review-now');
  rvBtn.hidden = due === 0;
  rvBtn.textContent = '🔁 Review ' + due + ' due word' + (due > 1 ? 's' : '');

  const grid = document.getElementById('topic-grid');
  grid.innerHTML = TOPICS.map(t => {
    const done = t.entries.filter(isLearned).length;
    const best = store.quizBest[t.slug];
    return '<div class="card topic-card">' +
      '<div class="topic-head"><span class="topic-ico">' + esc(t.icon) + '</span>' +
      '<div><div class="topic-name">' + esc(t.name) + '</div>' +
      '<div class="topic-meta">' + done + '/' + t.entries.length + ' learned' +
      (best !== undefined ? ' · best quiz ' + best + '%' : '') + '</div></div></div>' +
      '<div class="topic-bar"><i style="width:' + (done / t.entries.length * 100) + '%"></i></div>' +
      '<div class="topic-foot">' +
      '<button class="btn small primary grow" data-learn="' + esc(t.slug) + '">🃏 Learn</button>' +
      '<button class="btn small grow" data-quiz="' + esc(t.slug) + '">✏️ Quiz</button>' +
      '</div></div>';
  }).join('');
}
document.getElementById('topic-grid').addEventListener('click', ev => {
  const learn = ev.target.closest('[data-learn]');
  const qz = ev.target.closest('[data-quiz]');
  if (learn) {
    document.getElementById('fc-topic').value = learn.dataset.learn;
    document.getElementById('fc-scope').value = 'all';
    startCardsFromControls();
    showView('cards');
  } else if (qz) {
    startQuiz(qz.dataset.quiz);
    showView('quiz');
  }
});
document.getElementById('btn-continue').addEventListener('click', () => {
  const next = WORDS.find(e => !isLearned(e));
  const slug = next ? next.slug : (TOPICS[0] && TOPICS[0].slug);
  document.getElementById('fc-topic').value = slug || 'all';
  document.getElementById('fc-scope').value = next ? 'unlearned' : 'all';
  startCardsFromControls();
  showView('cards');
});
document.getElementById('btn-review-now').addEventListener('click', startReviewSession);

/* =============== WORDS list =============== */
function currentFilter() {
  const q = document.getElementById('f-search').value.trim().toLowerCase();
  const topic = document.getElementById('f-topic').value;
  const level = document.getElementById('f-level').value;
  const status = document.getElementById('f-status').value;
  return WORDS.filter(e => {
    if (topic !== 'all' && e.slug !== topic) return false;
    if (level !== 'all' && e.level !== level) return false;
    if (status === 'learned' && !isLearned(e)) return false;
    if (status === 'unlearned' && isLearned(e)) return false;
    if (q) {
      const hay = (e.word + ' ' + e.vi + ' ' + e.example + ' ' + e.topicName + ' ' + e.ipa).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
function renderWordList() {
  const list = currentFilter();
  document.getElementById('f-count').textContent = list.length + ' / ' + WORDS.length + ' words · từ';
  const el = document.getElementById('word-list');
  if (!list.length) {
    el.innerHTML = '<div class="empty"><span class="big">🔍</span>No words match. / Không tìm thấy từ nào.</div>';
    return;
  }
  el.innerHTML = list.map(e => {
    const learned = isLearned(e);
    return '<div class="card word-card" data-word-idx="' + e.idx + '">' +
      '<div class="w-top"><span class="w-word">' + esc(e.word) + '</span>' +
      (learned ? '<span class="w-learned-dot" title="Learned">✔</span>' : '') +
      '<span class="ipa">' + esc(e.ipa) + '</span>' + badgesHtml(e) +
      '<span class="spacer"></span><span class="badge">' + esc(e.icon) + ' ' + esc(e.topicName) + '</span></div>' +
      '<p class="w-vi">' + esc(e.vi) + '</p>' +
      '<p class="w-ex">' + renderExample(e) + '</p>' +
      mediaHtml(e, 'word-list-media') +
      '<div class="w-foot">' +
      '<a class="src-link" href="' + esc(e.sourceUrl) + '" target="_blank" rel="noopener">↗ ' + esc(e.sourceName) + '</a>' +
      '<span class="spacer"></span>' +
      '<button class="btn small ' + (learned ? 'good' : '') + '" data-toggle="' + e.idx + '">' +
      (learned ? '✓ Learned · Đã thuộc' : '+ Mark learned · Đánh dấu') + '</button>' +
      '</div></div>';
  }).join('');
}
['f-search', 'f-topic', 'f-level', 'f-status'].forEach(id =>
  document.getElementById(id).addEventListener('input', renderWordList));
document.getElementById('word-list').addEventListener('click', ev => {
  const btn = ev.target.closest('[data-toggle]');
  if (btn) {
    const e = WORDS[+btn.dataset.toggle];
    setLearned(e, !isLearned(e));
    renderWordList();
  }
});

/* jump to a reused word from any example */
document.addEventListener('click', ev => {
  const chip = ev.target.closest('.reuse');
  if (!chip) return;
  goToWord(+chip.dataset.idx);
});
function goToWord(idx) {
  const e = WORDS[idx];
  document.getElementById('f-search').value = e.word;
  document.getElementById('f-topic').value = 'all';
  document.getElementById('f-level').value = 'all';
  document.getElementById('f-status').value = 'all';
  showView('words');
  renderWordList();
  const card = document.querySelector('[data-word-idx="' + idx + '"]');
  if (card) {
    card.classList.add('flash');
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => card.classList.remove('flash'), 1600);
  }
}

/* =============== FLASHCARDS =============== */
let cardSession = { list: [], i: 0, flipped: false, review: false, done: false };
let shuffleOn = false;

function startCardsFromControls() {
  const topic = document.getElementById('fc-topic').value;
  const scope = document.getElementById('fc-scope').value;
  let list = WORDS.filter(e => {
    if (topic !== 'all' && e.slug !== topic) return false;
    if (scope === 'learned' && !isLearned(e)) return false;
    if (scope === 'unlearned' && isLearned(e)) return false;
    return true;
  }).map(e => e.idx);
  if (shuffleOn) list = shuffleArr(list);
  cardSession = { list, i: 0, flipped: false, review: false, done: false };
  renderCard();
}
function startReviewSession() {
  const due = dueWords().map(e => e.idx);
  if (!due.length) return;
  cardSession = { list: due, i: 0, flipped: false, review: true, done: false };
  showView('cards');
  renderCard();
}

function renderCard() {
  const stage = document.getElementById('fc-stage');
  const s = cardSession;
  document.getElementById('fc-toolbar').style.display = s.review ? 'none' : '';
  if (!s.list.length) {
    stage.innerHTML = '<div class="empty"><span class="big">🃏</span>No cards in this selection. / Không có thẻ nào trong lựa chọn này.</div>';
    return;
  }
  if (s.done) {
    stage.innerHTML = '<div class="card fc-done"><div class="big">🎉</div>' +
      '<h3>' + (s.review ? 'Review session complete! · Hoàn thành ôn tập!' : 'End of deck! · Hết bộ thẻ!') + '</h3>' +
      '<p class="v-sub">' + s.list.length + ' cards seen.</p>' +
      '<div class="q-actions">' +
      '<button class="btn primary" id="fc-again">↻ Start over</button>' +
      (s.review ? '<button class="btn" id="fc-to-review">← Back to Review</button>' : '') +
      '</div></div>';
    document.getElementById('fc-again').addEventListener('click', () => { s.i = 0; s.done = false; s.flipped = false; renderCard(); });
    const back = document.getElementById('fc-to-review');
    if (back) back.addEventListener('click', () => { cardSession = { list: [], i: 0, flipped: false, review: false, done: false }; showView('review'); });
    return;
  }
  const e = WORDS[s.list[s.i]];
  const learned = isLearned(e);
  stage.innerHTML =
    '<div class="fc-counter"><div class="hdr-bar"><i style="width:' + ((s.i + 1) / s.list.length * 100) + '%"></i></div>' +
    '<span>' + (s.i + 1) + ' / ' + s.list.length + (s.review ? ' · review' : '') + '</span></div>' +
    '<div class="fc-card' + (s.flipped ? ' flipped' : '') + '" id="fc-card">' +
    '<div class="fc-inner">' +
    '<div class="fc-face fc-front">' +
    '<div class="fc-topic">' + esc(e.icon) + ' ' + esc(e.topicName) + '</div>' +
    '<div class="fc-word">' + esc(e.word) + '</div>' +
    '<div class="fc-ipa ipa">' + esc(e.ipa) + '</div>' +
    '<div style="margin-top:10px">' + badgesHtml(e) + '</div>' +
    mediaHtml(e, 'card-media') +
    '<div class="fc-hint">👆 tap to flip · chạm để lật</div>' +
    '</div>' +
    '<div class="fc-face fc-back">' +
    '<div class="fc-topic">' + esc(e.word) + ' <span class="ipa">' + esc(e.ipa) + '</span></div>' +
    '<div class="fc-vi">🇻🇳 ' + esc(e.vi) + '</div>' +
    '<div style="margin:4px 0">' + badgesHtml(e) + '</div>' +
    '<p class="fc-ex">' + renderExample(e) + '</p>' +
    mediaHtml(e, 'card-media') +
    '<a class="src-link" data-nofl href="' + esc(e.sourceUrl) + '" target="_blank" rel="noopener">↗ ' + esc(e.sourceName) + '</a>' +
    '</div></div></div>' +
    (s.review && s.flipped ?
      '<div class="fc-review-btns">' +
      '<button class="btn danger grow" id="fc-forgot">✗ Again · Chưa nhớ</button>' +
      '<button class="btn good grow" id="fc-got">✓ Got it · Đã nhớ</button>' +
      '</div>'
      : '') +
    '<div class="fc-controls">' +
    '<button class="btn" id="fc-prev"' + (s.i === 0 ? ' disabled' : '') + '>← Prev</button>' +
    '<button class="btn grow ' + (learned ? 'good' : '') + '" id="fc-learn">' + (learned ? '✓ Learned' : '+ Mark learned') + '</button>' +
    '<button class="btn primary" id="fc-next">Next →</button>' +
    '</div>';

  const cardEl = document.getElementById('fc-card');
  cardEl.addEventListener('click', ev => {
    if (ev.target.closest('[data-nofl], .reuse')) return;
    s.flipped = !s.flipped;
    if (s.review) { renderCard(); } else { cardEl.classList.toggle('flipped', s.flipped); }
  });
  /* touch swipe */
  let tx = null;
  cardEl.addEventListener('touchstart', ev => { tx = ev.changedTouches[0].clientX; }, { passive: true });
  cardEl.addEventListener('touchend', ev => {
    if (tx === null) return;
    const dx = ev.changedTouches[0].clientX - tx; tx = null;
    if (dx < -55) nextCard(); else if (dx > 55) prevCard();
  }, { passive: true });

  document.getElementById('fc-prev').addEventListener('click', prevCard);
  document.getElementById('fc-next').addEventListener('click', nextCard);
  document.getElementById('fc-learn').addEventListener('click', () => { setLearned(e, !isLearned(e)); renderCard(); });
  if (s.review && s.flipped) {
    document.getElementById('fc-got').addEventListener('click', () => reviewMark(e, true));
    document.getElementById('fc-forgot').addEventListener('click', () => reviewMark(e, false));
  }
}
function reviewMark(e, remembered) {
  const r = learnedRec(e);
  if (r) {
    if (remembered) r.n = Math.min(r.n + 1, REVIEW_DAYS.length - 1); else r.n = 0;
    r.last = Date.now();
    saveStore();
  }
  refreshGlobalProgress();
  nextCard();
}
function nextCard() {
  const s = cardSession;
  if (!s.list.length || s.done) return;
  if (s.i >= s.list.length - 1) { s.done = true; }
  else { s.i++; }
  s.flipped = false;
  renderCard();
}
function prevCard() {
  const s = cardSession;
  if (!s.list.length || s.i === 0) return;
  s.i--; s.flipped = false; s.done = false;
  renderCard();
}
['fc-topic', 'fc-scope'].forEach(id =>
  document.getElementById(id).addEventListener('input', startCardsFromControls));
document.getElementById('fc-shuffle').addEventListener('click', () => {
  shuffleOn = !shuffleOn;
  document.getElementById('fc-shuffle').classList.toggle('primary', shuffleOn);
  startCardsFromControls();
});

/* keyboard */
document.addEventListener('keydown', ev => {
  const active = document.querySelector('.view.active');
  if (!active || active.id !== 'view-cards') return;
  if (document.activeElement.closest('input, select, textarea, button, a, audio, [data-nofl]')) return;
  if (ev.key === 'ArrowRight') { nextCard(); }
  else if (ev.key === 'ArrowLeft') { prevCard(); }
  else if (ev.key === ' ' || ev.key === 'Enter') {
    ev.preventDefault();
    const s = cardSession;
    if (s.list.length && !s.done) { s.flipped = !s.flipped; renderCard(); }
  } else if (ev.key.toLowerCase() === 'l') {
    const s = cardSession;
    if (s.list.length && !s.done) { const e = WORDS[s.list[s.i]]; setLearned(e, !isLearned(e)); renderCard(); }
  }
});


/* =============== TYPING =============== */
let typingSession = null;

function renderTypingSetup() {
  typingSession = null;
  const wrap = document.getElementById('typing-wrap');
  wrap.innerHTML = '<div class="card q-card typing-card">' +
    '<h3 style="margin:0 0 4px">Choose practice mode · Chọn chế độ</h3>' +
    '<p class="v-sub">One-letter mode asks for the missing character. Full-word mode asks for the whole word.</p>' +
    '<div class="toolbar typing-toolbar" style="margin-bottom:12px">' +
    '<select id="tp-topic"><option value="all">🌐 All topics</option>' +
    TOPICS.map(t => '<option value="' + esc(t.slug) + '">' + esc(t.icon) + ' ' + esc(t.name) + '</option>').join('') +
    '</select>' +
    '<select id="tp-mode">' +
    '<option value="random">🎲 Random</option>' +
    '<option value="one">_ One missing letter</option>' +
    '<option value="full">⌨️ Whole word</option>' +
    '</select></div>' +
    '<button class="btn primary" id="tp-start" style="width:100%">▶ Start typing · Bắt đầu luyện gõ</button>' +
    '</div>';
  document.getElementById('tp-start').addEventListener('click', () =>
    startTyping(document.getElementById('tp-topic').value, document.getElementById('tp-mode').value));
}

function startTyping(slug, mode) {
  const pool = slug === 'all' ? WORDS : WORDS.filter(e => e.slug === slug);
  if (!pool.length) { renderTypingSetup(); return; }
  const n = Math.min(slug === 'all' ? 15 : 10, pool.length);
  typingSession = {
    qs: shuffleArr(pool).slice(0, n).map(e => makeTypingQuestion(e, mode)),
    i: 0,
    score: 0,
    wrong: [],
    slug,
    mode,
    answered: false
  };
  renderTypingQuestion();
}

function makeTypingQuestion(e, mode) {
  const actual = mode === 'random' ? (Math.random() < 0.5 ? 'one' : 'full') : mode;
  const letters = [];
  for (let i = 0; i < e.word.length; i++) if (/[A-Za-z]/.test(e.word[i])) letters.push(i);
  const hiddenIndex = letters.length ? letters[Math.floor(Math.random() * letters.length)] : 0;
  const masked = actual === 'one'
    ? e.word.split('').map((ch, i) => i === hiddenIndex ? '_' : ch).join('')
    : e.word.split('').map(ch => /[A-Za-z]/.test(ch) ? '_' : ch).join('');
  return { e, mode: actual, masked, hiddenIndex, answerChar: e.word[hiddenIndex] || '' };
}

function normalizeTyping(s) {
  return String(s).trim().toLowerCase().replace(/[\u2019\u00b4]/g, "'").replace(/\s+/g, ' ');
}

function renderTypingQuestion() {
  const wrap = document.getElementById('typing-wrap');
  const s = typingSession;
  if (!s || !s.qs.length) { renderTypingSetup(); return; }
  const q = s.qs[s.i];
  wrap.innerHTML = '<div class="card q-card typing-card">' +
    '<div class="q-progress">Typing ' + (s.i + 1) + ' / ' + s.qs.length + ' · Score ' + s.score + '</div>' +
    '<div class="typing-meaning">🇻🇳 ' + esc(q.e.vi) + '</div>' +
    '<div class="typing-mask" aria-label="Typing prompt">' + esc(q.masked) + '</div>' +
    '<div class="typing-hint"><span class="ipa">' + esc(q.e.ipa) + '</span> · ' + esc(q.e.topicName) + '</div>' +
    mediaHtml(q.e, 'typing-media') +
    '<label class="typing-label" for="tp-answer">' + (q.mode === 'one' ? 'Missing character · Ký tự còn thiếu' : 'Whole word · Gõ toàn bộ từ') + '</label>' +
    '<div class="typing-row"><input id="tp-answer" class="typing-answer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text">' +
    '<button class="btn primary" id="tp-submit">Check</button></div>' +
    '<div class="typing-feedback" id="tp-feedback"></div>' +
    '</div>';
  const input = document.getElementById('tp-answer');
  input.focus();
  document.getElementById('tp-submit').addEventListener('click', submitTypingAnswer);
  input.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') { ev.preventDefault(); submitTypingAnswer(); }
  });
}

function submitTypingAnswer() {
  const s = typingSession;
  if (!s || s.answered) return;
  const q = s.qs[s.i];
  const input = document.getElementById('tp-answer');
  const given = normalizeTyping(input.value);
  if (!given) { input.focus(); return; }
  const word = normalizeTyping(q.e.word);
  const missing = normalizeTyping(q.answerChar);
  const correct = q.mode === 'one' ? (given === missing || given === word) : given === word;
  s.answered = true;
  if (correct) s.score++;
  else s.wrong.push(q);
  input.classList.toggle('correct', correct);
  input.classList.toggle('wrong', !correct);
  input.disabled = true;
  document.getElementById('tp-submit').disabled = true;
  const feedback = document.getElementById('tp-feedback');
  feedback.innerHTML = '<div class="typing-result ' + (correct ? 'good' : 'bad') + '">' +
    (correct ? 'Correct · Chính xác' : 'Answer: <b>' + esc(q.e.word) + '</b>' + (q.mode === 'one' ? ' · missing: <b>' + esc(q.answerChar) + '</b>' : '')) +
    '</div><button class="btn primary" id="tp-next">' + (s.i === s.qs.length - 1 ? 'See results' : 'Next →') + '</button>';
  document.getElementById('tp-next').addEventListener('click', () => {
    s.i++; s.answered = false;
    if (s.i >= s.qs.length) renderTypingResults();
    else renderTypingQuestion();
  });
  document.getElementById('tp-next').focus();
}

function renderTypingResults() {
  const s = typingSession;
  const pct = Math.round(s.score / s.qs.length * 100);
  const key = s.slug + ':' + s.mode;
  const prev = store.typingBest[key];
  if (prev === undefined || pct > prev) { store.typingBest[key] = pct; saveStore(); }
  const wrap = document.getElementById('typing-wrap');
  wrap.innerHTML = '<div class="card q-result">' +
    '<div class="q-score ' + (pct >= 70 ? 'good' : 'mid') + '">' + pct + '%</div>' +
    '<div class="q-verdict">' + s.score + ' / ' + s.qs.length + ' correct' +
    '<br><small>Best typing score · Điểm gõ tốt nhất: ' + store.typingBest[key] + '%</small></div>' +
    (s.wrong.length ? '<div class="q-missed"><h4>Words to type again · Từ nên gõ lại:</h4><ul>' +
      s.wrong.map(q => '<li><b>' + esc(q.e.word) + '</b> <span class="ipa">' + esc(q.e.ipa) + '</span> — ' + esc(q.e.vi) + '</li>').join('') +
      '</ul></div>' : '') +
    '<div class="q-actions"><button class="btn primary" id="tp-retry">↻ Try again</button>' +
    '<button class="btn" id="tp-back">Choose mode</button></div></div>';
  document.getElementById('tp-retry').addEventListener('click', () => startTyping(s.slug, s.mode));
  document.getElementById('tp-back').addEventListener('click', renderTypingSetup);
}

/* =============== QUIZ =============== */
let quiz = null;

function renderQuizSetup() {
  quiz = null;
  const wrap = document.getElementById('quiz-wrap');
  wrap.innerHTML = '<div class="card q-card">' +
    '<h3 style="margin:0 0 4px">Choose a topic · Chọn chủ đề</h3>' +
    '<p class="v-sub">10 questions per topic quiz, 15 for all topics. Your best score is saved.</p>' +
    '<div class="toolbar" style="margin-bottom:12px">' +
    '<select id="qz-topic"><option value="all">🌐 All topics (15 questions)</option>' +
    TOPICS.map(t => '<option value="' + esc(t.slug) + '">' + esc(t.icon) + ' ' + esc(t.name) +
      (store.quizBest[t.slug] !== undefined ? ' — best ' + store.quizBest[t.slug] + '%' : '') + '</option>').join('') +
    '</select></div>' +
    '<button class="btn primary" id="qz-start" style="width:100%">▶ Start quiz · Bắt đầu</button>' +
    '</div>';
  document.getElementById('qz-start').addEventListener('click', () => startQuiz(document.getElementById('qz-topic').value));
}

function buildQuestion(e, pool) {
  const others = pool.filter(o => o.idx !== e.idx);
  const types = ['w2m', 'm2w'];
  const canCloze = e.example.split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/).some(p => FORM_MAP.get(p.toLowerCase()) === e.idx);
  if (canCloze) types.push('cloze', 'cloze');
  const type = types[Math.floor(Math.random() * types.length)];
  /* distractors: prefer same part of speech; option texts must be unique (answer matching is by text) */
  const cand = shuffleArr(others.filter(o => o.pos === e.pos)).concat(shuffleArr(others.filter(o => o.pos !== e.pos)));
  const field = type === 'w2m' ? 'vi' : 'word';
  const seen = new Set([e[field]]);
  const opts = [];
  for (const o of cand) {
    if (!seen.has(o[field])) { seen.add(o[field]); opts.push(o[field]); }
    if (opts.length === 3) break;
  }
  const q = { type, e, answer: e[field], options: shuffleArr([e[field]].concat(opts)) };
  if (type === 'w2m') {
    q.prompt = e.word; q.promptSub = e.ipa;
    q.instruction = 'What does this word mean? · Từ này nghĩa là gì?';
  } else if (type === 'm2w') {
    q.prompt = '🇻🇳 ' + e.vi;
    q.instruction = 'Which word matches this meaning? · Từ nào khớp với nghĩa này?';
  } else {
    q.prompt = e.example.split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/)
      .map(p => FORM_MAP.get(p.toLowerCase()) === e.idx ? '_____' : p).join('');
    q.instruction = 'Fill in the blank · Điền vào chỗ trống';
  }
  return q;
}

function startQuiz(slug) {
  const pool = slug === 'all' ? WORDS : WORDS.filter(e => e.slug === slug);
  if (pool.length < 4) { renderQuizSetup(); return; }
  const n = slug === 'all' ? Math.min(15, pool.length) : Math.min(10, pool.length);
  const qs = shuffleArr(pool).slice(0, n).map(e => buildQuestion(e, pool));
  quiz = { qs, i: 0, score: 0, wrong: [], slug, answered: false };
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const wrap = document.getElementById('quiz-wrap');
  const q = quiz.qs[quiz.i];
  wrap.innerHTML = '<div class="card q-card">' +
    '<div class="q-progress">Question ' + (quiz.i + 1) + ' / ' + quiz.qs.length +
    ' · Score ' + quiz.score + '</div>' +
    '<div class="q-prompt">' + esc(q.prompt) +
    (q.promptSub ? ' <span class="ipa">' + esc(q.promptSub) + '</span>' : '') + '</div>' +
    '<div class="q-sub">' + q.instruction + '</div>' +
    '<div class="q-opts">' + q.options.map(o =>
      '<button class="q-opt" data-opt="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>' +
    '<div class="q-next" id="q-next-row"></div>' +
    '</div>';
  wrap.querySelectorAll('.q-opt').forEach(btn => btn.addEventListener('click', () => answerQuiz(btn)));
}
function answerQuiz(btn) {
  const q = quiz.qs[quiz.i];
  if (quiz.answered) return;
  quiz.answered = true;
  const chosen = btn.dataset.opt;
  const correct = chosen === q.answer;
  if (correct) quiz.score++;
  else quiz.wrong.push(q);
  document.querySelectorAll('.q-opt').forEach(b => {
    b.disabled = true;
    if (b.dataset.opt === q.answer) b.classList.add('correct');
    else if (b === btn) b.classList.add('wrong');
  });
  const row = document.getElementById('q-next-row');
  row.innerHTML = '<button class="btn primary" id="q-next">' +
    (quiz.i === quiz.qs.length - 1 ? 'See results · Xem kết quả' : 'Next · Tiếp →') + '</button>';
  document.getElementById('q-next').addEventListener('click', () => {
    quiz.i++; quiz.answered = false;
    if (quiz.i >= quiz.qs.length) renderQuizResults();
    else renderQuizQuestion();
  });
  document.getElementById('q-next').focus();
}
function renderQuizResults() {
  const pct = Math.round(quiz.score / quiz.qs.length * 100);
  const prev = store.quizBest[quiz.slug];
  if (prev === undefined || pct > prev) { store.quizBest[quiz.slug] = pct; saveStore(); }
  const wrap = document.getElementById('quiz-wrap');
  const verdict = pct >= 90 ? 'Excellent! · Xuất sắc! 🏆' : pct >= 70 ? 'Good work! · Làm tốt lắm! 💪' : pct >= 50 ? 'Keep practising · Tiếp tục luyện tập 📖' : 'Review this topic again · Hãy ôn lại chủ đề này 🔁';
  wrap.innerHTML = '<div class="card q-result">' +
    '<div class="q-score ' + (pct >= 70 ? 'good' : 'mid') + '">' + pct + '%</div>' +
    '<div class="q-verdict">' + quiz.score + ' / ' + quiz.qs.length + ' correct — ' + verdict +
    (store.quizBest[quiz.slug] !== undefined ? '<br><small>Best score · Điểm cao nhất: ' + store.quizBest[quiz.slug] + '%</small>' : '') + '</div>' +
    (quiz.wrong.length ?
      '<div class="q-missed"><h4>Words to revisit · Từ cần xem lại:</h4><ul>' +
      quiz.wrong.map(q => '<li><b>' + esc(q.e.word) + '</b> <span class="ipa">' + esc(q.e.ipa) + '</span> — ' + esc(q.e.vi) + '</li>').join('') +
      '</ul></div>' : '') +
    '<div class="q-actions">' +
    '<button class="btn primary" id="q-retry">↻ Try again</button>' +
    '<button class="btn" id="q-back">Choose another topic</button>' +
    '</div></div>';
  document.getElementById('q-retry').addEventListener('click', () => startQuiz(quiz.slug));
  document.getElementById('q-back').addEventListener('click', renderQuizSetup);
}

/* =============== REVIEW =============== */
function renderReview() {
  const wrap = document.getElementById('review-wrap');
  const learned = WORDS.filter(isLearned);
  const due = learned.filter(isDue);
  if (!learned.length) {
    wrap.innerHTML = '<div class="empty"><span class="big">🌱</span>' +
      'No learned words yet. Mark words as learned in Flashcards or the word list, and they will appear here for spaced review.<br>' +
      'Chưa có từ nào được đánh dấu đã thuộc.</div>';
    return;
  }
  const upcoming = learned.filter(e => !isDue(e))
    .sort((a, b) => dueAt(learnedRec(a)) - dueAt(learnedRec(b)));
  const soonest = upcoming.length ? fmtDate(dueAt(learnedRec(upcoming[0]))) : '—';
  wrap.innerHTML =
    '<div class="rv-tiles">' +
    '<div class="card stat" style="background:var(--surface)"><b>' + learned.length + '</b><span>Learned · Đã thuộc</span></div>' +
    '<div class="card stat ' + (due.length ? 'due-hot' : '') + '" style="background:var(--surface)"><b>' + due.length + '</b><span>Due now · Cần ôn ngay</span></div>' +
    '<div class="card stat" style="background:var(--surface)"><b>' + soonest + '</b><span>Next review · Lần ôn tiếp theo</span></div>' +
    '</div>' +
    '<button class="btn primary" id="rv-start" style="width:100%;margin-bottom:16px"' + (due.length ? '' : ' disabled') + '>' +
    (due.length ? '🔁 Review ' + due.length + ' due word' + (due.length > 1 ? 's' : '') + ' now' : '✅ Nothing due right now · Chưa có từ cần ôn') +
    '</button>' +
    '<div class="rv-list">' +
    due.concat(upcoming).map(e => {
      const r = learnedRec(e);
      const d = isDue(e);
      return '<div class="card rv-item">' +
        '<span>' + esc(e.icon) + '</span><span class="w">' + esc(e.word) + '</span>' +
        '<span class="vi">' + esc(e.vi) + '</span>' +
        '<span class="due-badge ' + (d ? 'now' : 'later') + '">' + (d ? 'DUE NOW' : 'due ' + fmtDate(dueAt(r))) + '</span>' +
        '<button class="btn small" data-view-word="' + e.idx + '">👁</button>' +
        '</div>';
    }).join('') + '</div>';
  const start = document.getElementById('rv-start');
  if (start) start.addEventListener('click', startReviewSession);
  wrap.querySelectorAll('[data-view-word]').forEach(b =>
    b.addEventListener('click', () => goToWord(+b.dataset.viewWord)));
}

/* =============== theme =============== */
function applyTheme() {
  let t = store.theme;
  if (!t) t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
  document.getElementById('theme-btn').textContent = t === 'dark' ? '☀️' : '🌙';
}
document.getElementById('theme-btn').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  store.theme = cur === 'dark' ? 'light' : 'dark';
  saveStore(); applyTheme();
});

/* =============== boot =============== */
function loadVocabularyData() {
  return Array.isArray(window.VOCABULARY_DATA) ? window.VOCABULARY_DATA : [];
}

(function init() {
  applyTheme();
  const topics = loadVocabularyData();
  if (!topics.length) {
    document.querySelector('main').innerHTML =
      '<div class="empty"><span class="big">⚠️</span>Could not load vocabulary data. Make sure <code>data/vocabulary.js</code> is in the same folder as this page.</div>';
    return;
  }
  buildModel(topics);
  /* populate topic selects */
  const opts = TOPICS.map(t => '<option value="' + esc(t.slug) + '">' + esc(t.icon) + ' ' + esc(t.name) + '</option>').join('');
  document.getElementById('f-topic').insertAdjacentHTML('beforeend', opts);
  document.getElementById('fc-topic').insertAdjacentHTML('beforeend', opts);
  refreshGlobalProgress();
  renderHome();
})();
