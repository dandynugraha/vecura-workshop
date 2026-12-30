/* No-Code Docking with AI — scroll-free deck engine.
   Slides are built from content.js + steps.json. Fragments reveal on click / arrow. */
(async function () {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const md = s => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/==(.+?)==/g, '<span class="b">$1</span>');

  const STEPS = await (await fetch('steps.json')).json();
  const FEATS = await (await fetch('feats.json')).json();
  const deck = $('#deck');
  const slides = [];

  const add = (cls, html) => {
    const s = el('section', 'slide ' + (cls || ''), html);
    deck.appendChild(s); slides.push(s); return s;
  };

  /* ---------------- content slides ---------------- */
  CONTENT.forEach(c => {
    if (c.type === 'steps') { STEPS.forEach((st, i) => add('', stepHTML(st, i, STEPS, 'LANGKAH'))); return; }
    if (c.type === 'feats') { FEATS.forEach((st, i) => add('', stepHTML(st, i, FEATS, 'FITUR'))); return; }
    const sl = add(c.cls || '', c.html);
    if (c.dock) sl.dataset.dockAt = 'end';
    if (c.stages) sl.dataset.stages = '1';
  });

  function stepHTML(st, i, LIST, word) {
    const n = i + 1, total = LIST.length;
    const dots = LIST.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('');
    let stage;
    if (st.kind === 'qr') {
      stage = `<div class="qrbox f pop">
          <img src="assets/qr.svg" alt="QR code to app.vecura.com/signup">
          <div class="center"><b class="tl">app.vecura.com/signup</b></div>
        </div>`;
    } else {
      const tg = st.targets || [];
      const zi = st.zoomIndex != null ? st.zoomIndex : 0;
      const z = tg[zi];
      const ox = z ? (z.box[0] + z.box[2]) / 2 : 50, oy = z ? (z.box[1] + z.box[3]) / 2 : 50;
      const bw = z ? Math.max(6, z.box[2] - z.box[0]) : 40, bh = z ? Math.max(4, z.box[3] - z.box[1]) : 20;
      // Zoomnya cuma sejauh yang masih memperlihatkan kotaknya utuh. Dulu ada
      // batas bawah 1,45 yang memaksa kotak lebar jadi melebihi layar, sehingga
      // yang kelihatan tinggal dua garis mendatar, bukan kotak.
      const scale = z ? Math.max(1.05, Math.min(3.0, 86 / bw, 62 / bh)) : 1.8;
      const lim = (scale - 1) / (2 * scale) * 100;
      const cl = v => Math.max(-lim, Math.min(lim, v));
      const inner = `<div class="shotwrap">
          <div class="zoomlayer" style="--z:${scale.toFixed(2)};--dx:${cl(50 - ox).toFixed(2)}%;--dy:${cl(50 - oy).toFixed(2)}%">
            <img class="shot" src="assets/${st.img}" alt="${st.title}">
            ${tg.map((t, k) => hl(t, k === zi)).join('')}
          </div>
          ${tg.map(t => tag(t)).join('')}
          <div class="zt f" data-fr></div>
        </div>`;
      stage = st.kind === 'desk' || st.kind === 'feat'
        ? `<div class="browser"><div class="bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i></div>${inner}</div>`
        : `<div class="phone"><div class="notch"></div>${inner}</div>`;
    }
    return `<div class="wrap step${word === 'FITUR' ? ' wide' : ''}">
      <div class="stepL">
        <span class="pill">${word} ${n} / ${total}</span>
        <h1>${md(st.title)}</h1>
        <p class="lead">${md(st.text)}</p>
        <div class="tip"><b>TIP</b><p class="small" style="color:var(--ink)">${md(st.tip)}</p></div>
        <div class="dots">${dots}</div>
      </div>
      <div class="stage">${stage}</div>
    </div>`;
  }

  /* Kotak sorotnya dilebarkan sedikit dulu. Kalau digambar pas di batas
     targetnya, garis hijaunya jatuh persis di atas huruf di dalam screenshot,
     apalagi setelah di-zoom. Dilebarkan begini garisnya duduk di sela kosong.
     Lebarnya beda antara mendatar dan tegak karena gambarnya lebih lebar
     daripada tinggi, jadi 1% mendatar tidak sama tebalnya dengan 1% tegak. */
  function pad(box) {
    const px = 0.95, py = 2.3;
    return [Math.max(0, box[0] - px), Math.max(0, box[1] - py),
            Math.min(100, box[2] + px), Math.min(100, box[3] + py)];
  }
  function hl(t, isZoom) {
    const [x1, y1, x2, y2] = pad(t.box);
    return `<div class="hl f${isZoom ? ' zoomtarget' : ''}" data-fr style="left:${x1}%;top:${y1}%;width:${x2 - x1}%;height:${y2 - y1}%"></div>`;
  }
  function tag(t) {
    const [x1, y1, x2, y2] = pad(t.box);
    const above = y1 > 14;
    const vert = above ? `bottom:${100 - y1 + 1.5}%` : `top:${y2 + 1.5}%`;
    const horiz = x1 < 50 ? `left:${Math.max(1, x1)}%` : `right:${Math.max(1, 100 - x2)}%`;
    const mono = /^[A-Z0-9-]{10,}$/.test(t.label) ? ' mono' : '';
    return `<div class="tag${mono} f" data-fr style="${vert};${horiz}">${t.label}</div>`;
  }

  /* ---------------- engine ---------------- */
  let i = 0, f = 0;
  const frags = s => [...s.querySelectorAll('.f')];
  const bar = $('#bar i'), num = $('#num');

  function show(n, dir) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (n === i && slides[i].classList.contains('live')) return;
    const prev = slides[i];
    if (prev) { prev.classList.remove('live'); prev.classList.add('out'); setTimeout(() => prev.classList.remove('out'), 320); }
    i = n; const s = slides[i];
    s.classList.add('live');
    frags(s).forEach(x => x.classList.remove('on'));
    for (let k = 1; k <= 9; k++) s.classList.remove('s' + k);
    f = 0;
    if (dir === -1) { frags(s).forEach(x => x.classList.add('on')); f = frags(s).length; stage(s); }
    const dock = s.querySelector('.lk'); if (dock) { dock.classList.remove('docked'); }
    bar.style.width = ((i + 1) / slides.length * 100) + '%';
    num.textContent = (i + 1) + ' / ' + slides.length;
    location.hash = i + 1;
  }
  function next() {
    const s = slides[i], fr = frags(s);
    if (f < fr.length) { fr[f].classList.add('on'); f++; stage(s); if (s.dataset.dockAt && +s.dataset.dockAt === f) s.querySelector('.lk').classList.add('docked'); return; }
    if (s.dataset.dockAt === 'end' && !s.querySelector('.lk').classList.contains('docked')) { s.querySelector('.lk').classList.add('docked'); return; }
    show(i + 1, 1);
  }
  function stage(s) { if (s.dataset.stages) { for (let k = 1; k <= 9; k++) s.classList.toggle('s' + k, k <= f); } }

  function back() {
    const s = slides[i], fr = frags(s);
    if (f > 0) { f--; fr[f].classList.remove('on'); stage(s); return; }
    show(i - 1, -1);
  }

  addEventListener('keydown', e => {
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); back(); }
    else if (e.key === 'Home') show(0, 1);
    else if (e.key === 'End') show(slides.length - 1, 1);
    else if (e.key === 'f' || e.key === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  });
  $('#nx').onclick = next; $('#pv').onclick = back;
  let sx = 0, sy = 0;
  addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : back();
  }, { passive: true });
  deck.addEventListener('click', e => { if (!e.target.closest('a,button')) next(); });

  const start = Math.max(1, parseInt(location.hash.slice(1)) || 1) - 1;
  show(start, 1);
  setTimeout(() => { const s = slides[i]; if (frags(s).length && !frags(s)[0].classList.contains('on')) next(); }, 450);
})();
