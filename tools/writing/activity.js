/* =====================================================================
   WRITING ACTIVITY (the same in every lesson; edit tools/writing/activity.js, then run build.py)
   The slide before ਸ਼ਾਬਾਸ਼: what to make, what you need, the steps, and the words to copy
   on handwriting lines. Tap a word to see it written one letter at a time, like a
   handwriting book: each new letter (or vowel sign) appears in orange in its place.
   ===================================================================== */
// handwriting lines, in font units (1000 = letter size), baseline at 0, y goes down
const WL = {top:-1000, head:-552, mid:-276, base:0, bot:330, gap:300};
// names of the letters and vowel signs, said as each one is written: [Punjabi, Hindi letters]
const WNAMES = {
  'ੳ':['ਊੜਾ','ऊड़ा'], 'ਅ':['ਐੜਾ','ऐड़ा'], 'ੲ':['ਈੜੀ','ईड़ी'], 'ਸ':['ਸੱਸਾ','सस्सा'], 'ਹ':['ਹਾਹਾ','हाहा'],
  'ਕ':['ਕੱਕਾ','कक्का'], 'ਖ':['ਖੱਖਾ','खख्खा'], 'ਗ':['ਗੱਗਾ','गग्गा'], 'ਘ':['ਘੱਗਾ','घग्गा'], 'ਙ':['ਙੰਙਾ','ङंङा'],
  'ਚ':['ਚੱਚਾ','चच्चा'], 'ਛ':['ਛੱਛਾ','छच्छा'], 'ਜ':['ਜੱਜਾ','जज्जा'], 'ਝ':['ਝੱਜਾ','झज्जा'], 'ਞ':['ਞੰਞਾ','ञंञा'],
  'ਟ':['ਟੈਂਕਾ','टैंका'], 'ਠ':['ਠੱਠਾ','ठट्ठा'], 'ਡ':['ਡੱਡਾ','डड्डा'], 'ਢ':['ਢੱਡਾ','ढड्डा'], 'ਣ':['ਣਾਣਾ','णाणा'],
  'ਤ':['ਤੱਤਾ','तत्ता'], 'ਥ':['ਥੱਥਾ','थत्था'], 'ਦ':['ਦੱਦਾ','दद्दा'], 'ਧ':['ਧੱਦਾ','धद्दा'], 'ਨ':['ਨੰਨਾ','नन्ना'],
  'ਪ':['ਪੱਪਾ','पप्पा'], 'ਫ':['ਫੱਫਾ','फफ्फा'], 'ਬ':['ਬੱਬਾ','बब्बा'], 'ਭ':['ਭੱਬਾ','भब्बा'], 'ਮ':['ਮੱਮਾ','मम्मा'],
  'ਯ':['ਯੱਯਾ','यय्या'], 'ਰ':['ਰਾਰਾ','रारा'], 'ਲ':['ਲੱਲਾ','लल्ला'], 'ਵ':['ਵਾਵਾ','वावा'], 'ੜ':['ੜਾੜਾ','ड़ाड़ा'],
  'ਸ਼':['ਸ਼ੱਸ਼ਾ','शश्शा'], 'ਖ਼':['ਖ਼ੱਖ਼ਾ','ख़ख़्ख़ा'], 'ਗ਼':['ਗ਼ੱਗ਼ਾ','ग़ग़्ग़ा'], 'ਜ਼':['ਜ਼ੱਜ਼ਾ','ज़ज़्ज़ा'], 'ਫ਼':['ਫ਼ੱਫ਼ਾ','फ़फ़्फ़ा'], 'ਲ਼':['ਲ਼ੱਲ਼ਾ','ळळ्ळा'],
  'ਾ':['ਕੰਨਾ','कन्ना'], 'ਿ':['ਸਿਹਾਰੀ','सिहारी'], 'ੀ':['ਬਿਹਾਰੀ','बिहारी'], 'ੁ':['ਔਂਕੜ','औंकड़'], 'ੂ':['ਦੁਲੈਂਕੜ','दुलैंकड़'],
  'ੇ':['ਲਾਂ','लां'], 'ੈ':['ਦੁਲਾਵਾਂ','दुलावां'], 'ੋ':['ਹੋੜਾ','होड़ा'], 'ੌ':['ਕਨੌੜਾ','कनौड़ा'],
  'ੰ':['ਟਿੱਪੀ','टिप्पी'], 'ਂ':['ਬਿੰਦੀ','बिंदी'], 'ੱ':['ਅੱਧਕ','अद्धक'], '਼':['ਪੈਰ ਬਿੰਦੀ','पैर बिंदी'],
  'ਆ':['ਐੜਾ ਕੰਨਾ','ऐड़ा कन्ना'], 'ਇ':['ਈੜੀ ਸਿਹਾਰੀ','ईड़ी सिहारी'], 'ਈ':['ਈੜੀ ਬਿਹਾਰੀ','ईड़ी बिहारी'], 'ਏ':['ਈੜੀ ਲਾਂ','ईड़ी लां'],
  'ਐ':['ਐੜਾ ਦੁਲਾਵਾਂ','ऐड़ा दुलावां'], 'ਉ':['ਊੜਾ ਔਂਕੜ','ऊड़ा औंकड़'], 'ਊ':['ਊੜਾ ਦੁਲੈਂਕੜ','ऊड़ा दुलैंकड़'], 'ਓ':['ਊੜਾ ਹੋੜਾ','ऊड़ा होड़ा'], 'ਔ':['ਐੜਾ ਕਨੌੜਾ','ऐड़ा कनौड़ा'],
  '੦':['ਸਿਫ਼ਰ','सिफ़र'], '੧':['ਇੱਕ','इक्क'], '੨':['ਦੋ','दो'], '੩':['ਤਿੰਨ','तिन्न'], '੪':['ਚਾਰ','चार'],
  '੫':['ਪੰਜ','पंज'], '੬':['ਛੇ','छे'], '੭':['ਸੱਤ','सत्त'], '੮':['ਅੱਠ','अट्ठ'], '੯':['ਨੌਂ','नौं']
};
'0123456789'.split('').forEach((d, i) => { WNAMES[d] = WNAMES['੦੧੨੩੪੫੬੭੮੯'[i]]; });
const WMARK = /^[ਁ-ਃ਼-੍ੰੱ]$/;
// what to do, said when a step is tapped
const ACT_VERBS = {
  cut:    {key:'act-cut',    pa:'ਕੱਟੋ',         hi:'कट्टो'},
  colour: {key:'act-colour', pa:'ਰੰਗ ਭਰੋ',       hi:'रंग भरो'},
  write:  {key:'act-write',  pa:'ਲਿਖੋ',          hi:'लिखो'},
  glue:   {key:'act-glue',   pa:'ਚਿਪਕਾਓ',        hi:'चिपकाओ'},
  draw:   {key:'act-draw',   pa:'ਤਸਵੀਰ ਬਣਾਓ',    hi:'तसवीर बणाओ'},
  fold:   {key:'act-fold',   pa:'ਮੋੜੋ',          hi:'मोड़ो'},
  tell:   {key:'act-tell',   pa:'ਦੱਸੋ',          hi:'दस्सो'},
  give:   {key:'act-give',   pa:'ਦਿਓ',           hi:'दिओ'}
};
// the things on the table
const ACT_TOOLS = {
  paper:   {key:'tool-paper',    pa:'ਕਾਗ਼ਜ਼',  hi:'काग़ज़', en:'Paper',
            svg:'<path d="M14 6h26l12 12v40H14z" fill="#fff" stroke="#C9C4E8" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 6v12h12" fill="#E7E3FA" stroke="#C9C4E8" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 28h26M20 36h26M20 44h26M20 52h16" stroke="#8CC4FF" stroke-width="2.6" stroke-linecap="round"/><path d="M18 28v26" stroke="#FF8A8A" stroke-width="2"/>'},
  pencil:  {key:'tool-pencil',   pa:'ਪੈਨਸਿਲ', hi:'पैनसिल', en:'Pencil',
            svg:'<g transform="rotate(-45 32 32)"><rect x="12" y="25" width="34" height="14" fill="#FFC83D"/><rect x="12" y="25" width="34" height="5" fill="#FFE08A"/><path d="M46 25l13 7-13 7z" fill="#F3D2A2"/><path d="M54.5 29.6l4.5 2.4-4.5 2.4z" fill="#3B3355"/><rect x="4" y="25" width="8" height="14" rx="3" fill="#FF7AB6"/><rect x="10" y="25" width="4" height="14" fill="#B9B3E0"/></g>'},
  colours: {key:'tool-colours',  pa:'ਰੰਗ',    hi:'रंग',    en:'Colours',
            svg:['#FF5A5A', '#FFC83D', '#3FC06A', '#4D8DFF'].map((col, i) => `<g transform="rotate(${-27 + i * 18} 32 62)"><rect x="28" y="16" width="8" height="38" fill="${col}"/><path d="M28 16l4-10 4 10z" fill="#F3D2A2"/><path d="M30.4 10l1.6-4 1.6 4z" fill="${col}"/></g>`).join('')},
  scissors:{key:'tool-scissors', pa:'ਕੈਂਚੀ',  hi:'कैंची',  en:'Scissors',
            svg:'<path d="M26 40L46 6M38 40L18 6" stroke="#9AA3C7" stroke-width="5.5" stroke-linecap="round"/><g fill="none" stroke="#FF6B5B" stroke-width="5.5"><circle cx="21" cy="48" r="9"/><circle cx="43" cy="48" r="9"/></g><circle cx="32" cy="23" r="3" fill="#5C5785"/>'},
  glue:    {key:'tool-glue',     pa:'ਗੂੰਦ',   hi:'गूंद',   en:'Glue',
            svg:'<rect x="23" y="8" width="18" height="12" rx="4" fill="#FFF6C8" stroke="#E6D9A0" stroke-width="2"/><rect x="20" y="18" width="24" height="40" rx="5" fill="#4DA6FF"/><rect x="20" y="18" width="24" height="9" fill="#2F7FD6"/><rect x="25" y="33" width="14" height="16" rx="3" fill="#fff" opacity=".85"/>'}
};

let wDefs = null;
function wEnsureDefs(){
  if (wDefs) return;
  wDefs = {};
  let s = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
  Object.keys(WGLYPHS.glyph).forEach((n, i) => { wDefs[n] = 'wg' + i; s += `<path id="wg${i}" d="${WGLYPHS.glyph[n][0]}"/>`; });
  document.body.insertAdjacentHTML('beforeend', s + '</defs></svg>');
}
// Lay a word (or a few words) out on the lines. Words built by build.py use the stored letter
// shapes; numbers are put together from their digits; anything else falls back to the font.
function wInfo(text){
  wEnsureDefs();
  const toks = String(text).normalize('NFC').replace(/[!?,.।"“”]/g, '').trim().split(/\s+/).filter(Boolean);
  const g = [], steps = [], box = [];
  let x = 0;
  toks.forEach((tk, ti) => {
    if (ti) x += WL.gap;
    let parts = WGLYPHS.word[tk] ? [WGLYPHS.word[tk]] : /^[੦-੯0-9]+$/.test(tk) ? [...tk].map(d => WGLYPHS.word[d]) : null;
    if (!parts || parts.some(p => !p)){
      const w = Math.max(600, [...tk].reduce((t, ch) => t + ('ਾਿੀ'.includes(ch) ? 300 : WMARK.test(ch) ? 0 : 680), 0));   // a guess: not built, so drawn in the browser's font
      g.push({text: tk, x, w, s: steps.length}); box.push([x, WL.head - 40, x + w, WL.base + 20]); steps.push(tk); x += w;
      return;
    }
    parts.forEach(p => {
      const base = steps.length;
      p.s.forEach(() => box.push(null));
      p.s.forEach(l => steps.push(l));
      p.g.forEach(([n, gx, gy, si]) => {
        const b = WGLYPHS.glyph[n][1], k = base + si, r = [x + gx + b[0], gy + b[1], x + gx + b[2], gy + b[3]];
        g.push({n, x: x + gx, y: gy, s: k});
        box[k] = box[k] ? [Math.min(box[k][0], r[0]), Math.min(box[k][1], r[1]), Math.max(box[k][2], r[2]), Math.max(box[k][3], r[3])] : r;
      });
      x += p.w;
    });
  });
  steps.forEach((l, i) => { if (!box[i]) box[i] = [0, 0, 0, 0]; });
  return {text, g, steps, box, w: Math.max(x, 1)};
}
// the paper: red frame, blue headline and base lines, dotted middle line (like a handwriting book)
function wPaper(x0, x1, k){
  return `<rect x="${x0}" y="${WL.top}" width="${x1 - x0}" height="${WL.bot - WL.top}" fill="#FFFEF8"/>
    <path d="M${x0} ${WL.head}H${x1}M${x0} ${WL.base}H${x1}" stroke="#6FB3F5" stroke-width="${2.6 * k}"/>
    <path d="M${x0} ${WL.mid}H${x1}" stroke="#A9D2FA" stroke-width="${2.2 * k}" stroke-dasharray="${7 * k} ${7 * k}"/>
    <rect x="${x0}" y="${WL.top}" width="${x1 - x0}" height="${WL.bot - WL.top}" fill="none" stroke="#E5484D" stroke-width="${3.2 * k}"/>`;
}
function wGlyph(q){
  if (q.text != null) return `<text x="${q.x}" y="0" font-size="1000" font-family="${WFONT}">${q.text}</text>`;
  return `<use href="#${wDefs[q.n]}" x="${q.x}" y="${q.y}"/>`;
}
const WFONT = "'Baloo Paaji 2','Noto Sans Gurmukhi','Raavi',sans-serif";
// One SVG of a word on its paper. o.px = height in px. o.only = draw just that step (for the step boxes).
function wSVG(w, o = {}){
  const pad = o.pad != null ? o.pad : 260;
  let x0 = -pad, x1 = w.w + pad, list = w.g;
  if (o.only != null){
    const b = w.box[o.only], cx = (b[0] + b[2]) / 2, half = Math.max(330, (b[2] - b[0]) / 2 + 170);
    x0 = cx - half; x1 = cx + half; list = w.g.filter(q => q.s === o.only);
  }
  const vh = WL.bot - WL.top, vw = x1 - x0;
  let hpx = o.px || 100, wpx = hpx * vw / vh;
  if (o.maxW && wpx > o.maxW){ wpx = o.maxW; hpx = wpx * vh / vw; }
  const k = vh / hpx;
  let body;
  if (o.steps){
    const hl = w.box.map((b, i) => `<rect class="wh" data-s="${i}" x="${b[0] - 70}" y="${b[1] - 70}" width="${b[2] - b[0] + 140}" height="${b[3] - b[1] + 140}" rx="90"/>`).join('');
    body = hl + w.steps.map((l, i) => `<g class="ws" data-s="${i}">${list.filter(q => q.s === i).map(wGlyph).join('')}</g>`).join('');
  } else body = `<g class="wink">${list.map(wGlyph).join('')}</g>`;
  return `<svg class="wsvg" viewBox="${x0} ${WL.top} ${vw} ${vh}" width="${Math.round(wpx)}" height="${Math.round(hpx)}" aria-hidden="true">${wPaper(x0, x1, k)}${body}</svg>`;
}
const WICON = {
  left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
  pencil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 20l1.2-4.8L16 4.4a2 2 0 0 1 2.8 0l.8.8a2 2 0 0 1 0 2.8L8.8 18.8z" fill="currentColor" fill-opacity=".25"/><path d="M14 6.5l3.5 3.5"/></svg>'
};
const wName = l => { const n = WNAMES[l]; return n ? {key:'L-' + l, pa:n[0], hi:n[1]} : null; };

// The activity slide. A = {title:{key,pa,hi,en}, need:[tool ids], steps:[{v:verb id, en}], tip,
// boards:[{pa, en, items:[{t: text to write, en, say:{key,pa,hi}, pic: html}]}]}
function writingActivity(root, c, A){
  const boards = A.boards.filter(b => b.items.length);
  let bi = 0, open = null;
  root.innerHTML = `
    <div class="act-top"><div class="act-trow"><span class="act-chip pop-in">ਆਓ ਬਣਾਈਏ! <span class="en">Activity time</span></span>
      <button class="act-title drop-in" style="--d:.1s">${A.title.pa}</button></div><div class="act-sub en pop-in" style="--d:.2s">${A.title.en}</div></div>
    <div class="act-left pop-in" style="--d:.25s">
      <div class="act-h">ਸਾਨੂੰ ਚਾਹੀਦਾ ਹੈ <span class="en">You need</span></div>
      <div class="act-tools">${A.need.map(id => { const t = ACT_TOOLS[id]; return `<button class="act-tool" data-t="${id}"><svg viewBox="0 0 64 64">${t.svg}</svg><b>${t.pa}</b><span class="en">${t.en}</span></button>`; }).join('')}</div>
      <ol class="act-steps">${A.steps.map((s, i) => `<li><button class="act-step" data-i="${i}"><span class="act-n">${gn(i + 1)}</span><span class="act-st"><b>${ACT_VERBS[s.v].pa}</b><span class="en">${s.en}</span></span></button></li>`).join('')}</ol>
      ${A.tip ? `<div class="act-tip en"><b>Teacher tip:</b> ${A.tip}</div>` : ''}
    </div>
    <div class="act-board pop-in" style="--d:.35s">
      <div class="act-bhead">${boards.length > 1
        ? `<div class="act-tabs">${boards.map((b, i) => `<button class="act-tab" data-b="${i}">${b.pa} <span class="en">${b.en}</span></button>`).join('')}</div>`
        : `<div class="act-h">${boards[0].pa || 'ਲਿਖੋ'} <span class="en">${boards[0].en || 'Words to copy'}</span></div>`}
        <span class="act-hint en">Tap a word to see how to write it</span></div>
      <div class="act-cards"></div>
    </div>
    <div class="wview" hidden></div>`;
  const cards = $('.act-cards', root), wv = $('.wview', root);
  $('.act-title', root).addEventListener('click', e => { replay(e.currentTarget, 'boing'); SFX.pop(); Voice.say(A.title); });
  $$('.act-tool', root).forEach(b => b.addEventListener('click', () => { replay(b, 'boing'); SFX.pop(); Voice.say(ACT_TOOLS[b.dataset.t]); }));
  $$('.act-step', root).forEach(b => b.addEventListener('click', () => { replay($('.act-n', b), 'boing'); SFX.pop(); Voice.say(ACT_VERBS[A.steps[+b.dataset.i].v]); }));
  $$('.act-tab', root).forEach(b => b.addEventListener('click', () => { SFX.pop(); showBoard(+b.dataset.b); }));

  function showBoard(i){
    bi = i;
    $$('.act-tab', root).forEach(t => t.classList.toggle('on', +t.dataset.b === i));
    const items = boards[i].items, infos = items.map(it => wInfo(it.t));
    // biggest letters that still fit every card on the board
    for (let px = 104; px >= 54; px -= 6){
      cards.innerHTML = items.map((it, j) => `<button class="wcard pop-in" style="--d:${(j * .05).toFixed(2)}s" data-j="${j}">${it.pic ? `<span class="wpic">${it.pic}</span>` : ''}<span class="wtxt">${wSVG(infos[j], {px, maxW: 760})}${it.en ? `<span class="en">${it.en}</span>` : ''}</span></button>`).join('');
      if (cards.scrollHeight <= cards.clientHeight + 2) break;
    }
    $$('.wcard', cards).forEach(b => b.addEventListener('click', () => { SFX.pop(); showWord(items[+b.dataset.j]); }));
  }

  // ---- the writing view: one word, written step by step ----
  function showWord(it){
    const w = wInfo(it.t), n = w.steps.length;
    let k = 0, run = 0;
    open = {next, prev, close};
    wv.hidden = false; root.classList.add('wv-open');
    wv.innerHTML = `
      <div class="wv-top"><button class="pill" id="wv-back">${WICON.left}ਸਾਰੇ ਸ਼ਬਦ <span class="en">All words</span></button>
        <div class="wv-word">${it.pic ? `<span class="wpic">${it.pic}</span>` : ''}${it.en ? `<span class="en">${it.en}</span>` : ''}</div>
        <button class="pill" id="wv-say">${ICON.speaker}ਸੁਣੋ <span class="en">Listen</span></button></div>
      <div class="wv-paper">${wSVG(w, {px: 340, maxW: 1440, steps: true, pad: 300})}</div>
      <div class="wv-chips">${w.steps.map((l, i) => { const nm = wName(l); return `<button class="wpiece" data-i="${i}"><span class="wc-n">${gn(i + 1)}</span>${wSVG(w, {px: 92, only: i})}<span class="wc-l">${nm ? nm.pa : l}</span></button>`; }).join('')}</div>
      <div class="wv-acts">
        <button class="pill" id="wv-prev" aria-label="Back one letter">${WICON.left}</button>
        <button class="pill gold" id="wv-play">${WICON.pencil}ਲਿਖੋ <span class="en">Write it</span></button>
        <button class="pill" id="wv-next">ਅਗਲਾ <span class="en">Next</span>${WICON.right}</button>
      </div>`;
    const svg = $('.wv-paper svg', wv);
    function set(nk, speak){
      k = Math.max(0, Math.min(n, nk));
      $$('.ws', svg).forEach(g => { const s = +g.dataset.s; g.setAttribute('class', 'ws ' + (s < k - 1 ? 'done' : s === k - 1 ? 'cur' : 'todo')); });
      $$('.wh', svg).forEach(r => r.classList.toggle('on', +r.dataset.s === k - 1));
      $$('.wpiece', wv).forEach(b => { const i = +b.dataset.i; b.classList.toggle('on', i === k - 1); b.classList.toggle('done', i < k - 1); });
      $('#wv-prev', wv).disabled = k === 0;
      svg.classList.remove('all');
      if (speak && k > 0){ SFX.pop(); const nm = wName(w.steps[k - 1]); if (nm) return Voice.say(nm); }
      return Promise.resolve();
    }
    function finished(){
      $$('.ws', svg).forEach(g => g.setAttribute('class', 'ws done'));
      $$('.wh', svg).forEach(r => r.classList.remove('on'));
      svg.classList.add('all'); replay(svg, 'shine');
      SFX.ding(); burstAt(svg, 50);
      if (!c.praised) c.praised = new Set();
      if (!c.praised.has('w:' + it.t)){ c.praised.add('w:' + it.t); award(svg, 1); }
      c.later(() => Voice.say(it.say), 350);
    }
    async function play(){
      const my = ++run;
      set(0); await c.wait(450);
      for (let i = 1; i <= n; i++){
        if (my !== run || !c.alive) return;
        await Promise.all([set(i, true), c.wait(1000)]);
      }
      if (my === run && c.alive) finished();
    }
    function next(){ run++; if (k >= n){ close(); return; } set(k + 1, true); if (k === n) c.later(finished, 700); }
    function prev(){ run++; if (k <= 0){ close(); return; } set(k - 1); }
    function close(){ run++; Voice.stop(); open = null; wv.hidden = true; wv.innerHTML = ''; root.classList.remove('wv-open'); }
    $('#wv-back', wv).addEventListener('click', () => { SFX.pop(); close(); });
    $('#wv-say', wv).addEventListener('click', () => { replay(svg, 'shine'); Voice.say(it.say); });
    $('#wv-play', wv).addEventListener('click', play);
    $('#wv-next', wv).addEventListener('click', next);
    $('#wv-prev', wv).addEventListener('click', prev);
    $$('.wpiece', wv).forEach(b => b.addEventListener('click', () => { run++; set(+b.dataset.i + 1, true); if (k === n) c.later(finished, 700); }));
    set(0);
    Voice.say(it.say);
    c.later(() => { if (open && open.next === next && run === 0) play(); }, 1300);   // writes itself once, unless the teacher has already started
  }
  // the clicker / arrow keys step through the letters while a word is open
  c.onNext = () => { if (open){ open.next(); return true; } return false; };
  c.onPrev = () => { if (open){ open.prev(); return true; } return false; };
  showBoard(0);
  c.later(() => Voice.say(A.title), 700);
}
