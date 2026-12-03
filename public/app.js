/* app.js – Kolkretsen. Kolatomens egenskaper och kretslopp i naturen, samhället
   och människokroppen (Lgr22 KE.7-9.1.5). Allt ritas i kod, ingen bildfil,
   ingen talsyntes – bara förinspelade mp3-filer. */
(function () {
'use strict';
const D = window.KK;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0,
  klar: false, ljud: true, pos: 0, bana: []
};
let ACC = [];
let duckTimer = null;

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten ----------
   Åk 7–9: no Kotten figure in the app. Skolappar's own Kotten button in the
   top-left corner is the only one. kotten() stays so the callers need no change. */
function kotten() {
  return '';
}

/* ---------- canvas ---------- */
const farg = (namn, fallback) => getComputedStyle(document.documentElement)
  .getPropertyValue(namn).trim() || fallback;

let duk, ctx, scen;

function layout() {
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

/* ---------- kretsloppet: fem stationer runt en ring ---------- */
function noder(w, h) {
  const n = niva();
  const cx = w / 2, cy = h * 0.47;
  const rx = Math.min(w * 0.36, h * 0.78);
  const ry = Math.min(h * 0.34, w * 0.30);
  return n.stationer.map(function (namn, i) {
    const a = -Math.PI / 2 + (i / n.stationer.length) * Math.PI * 2;
    return { namn: namn, i: i, x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry, a: a };
  });
}

function ritaKrets(w, h) {
  const n = niva();
  const N = noder(w, h);
  const accent = farg('--accent', '#2F6E62');
  const kant = farg('--kant', '#E3D9C7');
  const guld = farg('--guld', '#E8B94A');
  const damp = farg('--damp', '#6E6758');

  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);

  /* ringen */
  ctx.strokeStyle = kant;
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 8]);
  ctx.beginPath();
  ctx.ellipse(w / 2, h * 0.47, Math.min(w * 0.36, h * 0.78), Math.min(h * 0.34, w * 0.30), 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  /* den väg kolet har gått */
  if (S.bana.length > 1) {
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = Math.max(8, Math.min(w, h) * 0.022);
    ctx.lineCap = 'round';
    ctx.beginPath();
    S.bana.forEach(function (idx, k) {
      const p = N[idx];
      if (k === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  const r = Math.max(16, Math.min(w, h) * 0.052);
  const fs = Math.max(13, Math.min(20, Math.min(w, h) * 0.048));

  N.forEach(function (p) {
    const besokt = S.bana.indexOf(p.i) !== -1;
    const nu = p.i === S.pos;

    if (nu) {
      ctx.strokeStyle = guld;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(p.x, p.y, r + 7, 0, Math.PI * 2); ctx.stroke();
    }

    ctx.fillStyle = besokt ? accent : '#fff';
    ctx.strokeStyle = besokt ? accent : kant;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    /* kolatomen: mörk kärna med ett C */
    if (nu) {
      ctx.fillStyle = '#2C2A26';
      ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '700 ' + Math.round(r * 0.8) + 'px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('C', p.x, p.y + 1);
    } else if (besokt) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(p.x - r * 0.4, p.y);
      ctx.lineTo(p.x - r * 0.08, p.y + r * 0.32);
      ctx.lineTo(p.x + r * 0.42, p.y - r * 0.3);
      ctx.stroke();
    }

    /* etikett utanför ringen */
    const lr = r + fs * 0.9 + 8;
    let lx = p.x + Math.cos(p.a) * lr;
    let ly = p.y + Math.sin(p.a) * lr;
    ctx.fillStyle = nu ? accent : damp;
    ctx.font = (nu ? '700 ' : '600 ') + fs + 'px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    lx = Math.max(fs * 2.6, Math.min(w - fs * 2.6, lx));
    ly = Math.max(fs * 0.8, Math.min(h - fs * 0.8, ly));
    ctx.fillText(p.namn, lx, ly);
  });

  /* nivåns namn uppe till vänster om det får plats */
  ctx.fillStyle = damp;
  ctx.font = '600 ' + Math.round(fs * 0.85) + 'px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(n.namn, 10, 8);
}

function rita(w, h) {
  ritaKrets(w, h);
}

/* ---------- uppgiftsflöde ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function blanda(alts) {
  const a = alts.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  const first = alts.findIndex(function (x) { return x.ratt; });
  if (a[0] && a[0].ratt && first === 0 && a[1] && !a[1].ratt) a.push(a.shift());
  return a;
}

function visaPrickar() {
  const p = $('#prickar');
  p.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    if (k === S.i) i.className = 'nu';
    p.appendChild(i);
  });
}

function byggSvar() {
  const wrap = $('#svar');
  wrap.innerHTML = '';
  ACC = blanda(D.alternativ(uppgift()));
  ACC.forEach(function (alt, idx) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svarKnapp';
    b.style.borderTopColor = alt.farg;
    b.textContent = alt.t;
    b.setAttribute('aria-label', 'Svar ' + alt.t);
    b.dataset.idx = String(idx);
    b.addEventListener('click', function () { svara(idx); });
    wrap.appendChild(b);
  });
}

function startaBild(tyst) {
  S.klar = false;
  S.fel = 0;
  clearTimeout(duckTimer);
  duckTimer = null;
  const u = uppgift();
  $('#fragText').textContent = D.fraga(u);
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker'); kk.className = 'hopp';
  setTimeout(function () { kk.className = ''; }, 300);
  visaPrickar();
  byggSvar();
  layout();
  if (!tyst) tala(D.fraga(u));
}

function startaNiva(nr, tyst) {
  S.niva = nr;
  S.i = 0;
  S.pos = niva().start;
  S.bana = [S.pos];
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function svara(idx) {
  if (S.klar) return;
  const alt = ACC[idx];
  const btn = $('#svar').children[idx];
  if (alt.ratt) {
    S.klar = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    S.pos = uppgift().till;
    S.bana.push(S.pos);
    layout();
    const txt = D.bra(uppgift());
    $('#svarText').textContent = txt;
    $('#svarText').className = 'ratt';
    btn.classList.add('ratt');
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(txt);
    skicka('round_done', Math.round(((S.niva * D.FIGURER + S.i + 1) / (D.nivaer.length * D.FIGURER)) * 100));
    visaPrickar();
    stegaVidare(1800);
    return;
  }
  S.fel += 1;
  if (btn) btn.classList.add('felval');
  if (S.fel === 1) {
    const txt = D.fel1(niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = '';
    tala(txt);
    return;
  }
  S.klar = true;
  const txt = D.fel2(uppgift());
  $('#svarText').textContent = txt;
  $('#svarText').className = '';
  tala(txt);
  skicka('hint');
  ACC.forEach(function (a, i2) {
    const b = $('#svar').children[i2];
    if (!b) return;
    b.disabled = true;
    if (a.ratt) b.classList.add('pulse');
  });
  S.pos = uppgift().till;
  S.bana.push(S.pos);
  layout();
  stegaVidare(2100);
}

function stegaVidare(extra) {
  duckTimer = setTimeout(function () {
    if ($('#spel').hidden || !S.klar) return;
    S.i += 1;
    if (S.i >= niva().uppgifter.length) return klartNiva();
    startaBild();
  }, extra);
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' +
    (D.nivaer.length * D.FIGURER) + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

/* ---------- start ---------- */
function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk');
  ctx = duk.getContext('2d');
  scen = $('#scen');
  $('#kotte').innerHTML = kotten('glad');
  $('#startkotte').innerHTML = kotten('glad');

  $('#spela').addEventListener('click', starta);

  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length, true);
  });

  $('#rutaKnapp').addEventListener('click', function () {
    const n2 = S.niva + 1;
    if (n2 >= D.nivaer.length) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0, true);
    } else {
      startaNiva(n2, true);
    }
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      skicka('sound_off');
    }
  });

  document.addEventListener('keydown', function (ev) {
    if ($('#spel').hidden) return;
    if (ev.key >= '1' && ev.key <= '3') {
      const b = $('#svar').children[Number(ev.key) - 1];
      if (b && !b.disabled) b.click();
      ev.preventDefault();
    }
    if (ev.key === 'Enter' && !$('#ruta').hidden) { $('#rutaKnapp').click(); ev.preventDefault(); }
  });

  window.addEventListener('resize', function () { if (!$('#spel').hidden) layout(); });

  window.__game = {
    S: S, starta: starta, startaNiva: startaNiva, niva: niva,
    uppgift: uppgift, svara: svara, ACC: function () { return ACC; },
    kotten: kotten, D: D, rita: rita, noder: noder
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
