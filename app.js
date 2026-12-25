{
const $ = i => document.getElementById(i), A = (q, r = document) => [...r.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const HOOK = 'https://hook.us1.make.com/urkwu6oit5aox8pryi0wmo3vdpth0ug9';
const PACE = ['Take it easy', 'A bit of both', 'Keep me moving'];
const MONTHS = { june: 'June', fall: 'October', any: 'June or October' }, DAYS = ['Thu', 'Fri', 'Sat', 'Sun'];
let S = { step: 1, view: 0, pace: null, season: '', w: [], later: false, done: false, trip: '', day: 1, want: {}, stay: {}, swap: {}, note: '', opened: false };
try { const o = JSON.parse(sessionStorage.getItem('dad4')); if (o) S = { ...S, ...o }; } catch {}
const save = () => { try { sessionStorage.setItem('dad4', JSON.stringify(S)); } catch {} };

// photos
// tall crops keep the best part of the picture in view
const url = (k, w, h) => { const p = PHOTOS[k]; if (p.w) { const q = p.w.slice(0, 5) + encodeURIComponent(p.w.slice(5)); return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${q}/${w > 500 ? 960 : 500}px-${q.slice(5)}`; } return `https://images.unsplash.com/photo-${p[0]}?auto=format&q=72&w=${w}` + (h ? `&h=${h}&fit=crop&crop=focalpoint&fp-x=${p[4]}&fp-y=.5` : ''); };
const paint = (el, k, w = 1100, h = 760) => { const i = new Image; i.onload = () => el.style.backgroundImage = `url("${i.src}")`; i.src = url(k, w, h); };

// a picture for every stop and hotel: a photo, or a drawing
const art = k => `<svg class="pic" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${DRAW[k]}</svg>`;
const pic = k => !k ? '' : k[0] === '@' ? art(k.slice(1)) : `<img class="pic" src="${url(k, 900, 520)}" alt="${PHOTOS[k][1]}" loading="lazy">`;
// if a photo is slow to answer, try once more, then draw something instead
const heal = r => A('img.pic', r).forEach(i => i.addEventListener('error', () => { if (i.dataset.r) { i.outerHTML = art('hike'); return; } i.dataset.r = 1; const s = i.src; setTimeout(() => { i.src = s + (s.includes('?') ? '&' : '?') + 'r=1'; }, 1500); }));

// which trips fit
const inS = () => WEEKENDS.filter(w => S.season === 'any' || w.s === S.season);
const fits = id => (S.later ? inS() : WEEKENDS.filter(w => S.w.includes(w.id))).filter(w => w.t.includes(id));
const choices = () => Object.keys(TRIPS).filter(id => fits(id).length).sort((a, b) => (TRIPS[b].view == S.view) - (TRIPS[a].view == S.view));

const show = (n, focus = true) => {
  S.step = n; A('.step').forEach(e => e.hidden = e.id !== 's' + n); scrollTo({ top: 0, behavior: 'instant' });
  if (n === 1 || n === 4) A('#s' + n + ' [data-ph]').forEach(b => { if (!b.dataset.ok) { b.dataset.ok = 1; paint(b, b.dataset.ph); } });
  if (n === 3 && !S.done) coat(); if (n === 5) cals(); if (n === 6) deck(); if (n === 7) guide(); if (n === 8) summary();
  if (focus) $('s' + n).querySelector('h2')?.focus({ preventScroll: true }); save();
};

// unwrap
const unwrap = () => { if ($('wrap').classList.contains('open')) return; $('wrap').classList.add('open'); S.opened = true; show(1); setTimeout(() => $('wrap').remove(), calm ? 0 : 1500); };
$('wrap').addEventListener('click', unwrap);

A('[data-k]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.k, v = b.dataset.v; if (k === 'season' && S.season !== v) { S.w = []; S.later = false; } S[k] = v; show(S.step + 1); }));
A('.back:not(#skip):not(#copy)').forEach(b => b.addEventListener('click', () => show(S.step - 1)));

// pace: tap a sign and it moves on
const pace = () => A('[data-pace]').forEach(b => b.setAttribute('aria-pressed', S.pace === +b.dataset.pace));
pace(); A('[data-pace]').forEach(b => b.addEventListener('click', () => { S.pace = +b.dataset.pace; S.swap = {}; pace(); save(); setTimeout(() => { if (S.step === 2) show(3); }, calm ? 0 : 280); }));

// scratch
const c = $('scr'), x = c.getContext('2d'); let hit = new Set, last = null;
const coat = () => {
  const r = $('tk').getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); c.width = r.width * d; c.height = r.height * d; x.setTransform(d, 0, 0, d, 0, 0); x.globalCompositeOperation = 'source-over';
  x.fillStyle = '#c9cfcd'; x.fillRect(0, 0, r.width, r.height); x.strokeStyle = '#b6bebb'; x.lineWidth = 2; for (let y = 6; y < r.height; y += 9) { x.beginPath(); x.moveTo(0, y); x.lineTo(r.width, y); x.stroke(); }
  x.fillStyle = '#15181a'; x.font = '900 34px Overpass,Arial'; x.textAlign = 'center'; x.fillText('Rub here', r.width / 2, r.height / 2 + 10); hit = new Set; last = null;
};
const rub = e => {
  const r = c.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top; x.globalCompositeOperation = 'destination-out'; x.lineWidth = 56; x.lineCap = 'round'; x.beginPath();
  const [a, b] = last || [X - .1, Y]; x.moveTo(a, b); x.lineTo(X, Y); x.stroke();
  const n = Math.ceil(Math.hypot(X - a, Y - b) / 12) || 1; for (let i = 0; i <= n; i++) { const u = Math.floor((a + (X - a) * i / n) / r.width * 10), v = Math.floor((b + (Y - b) * i / n) / r.height * 8); if (u >= 0 && u < 10 && v >= 0 && v < 8) hit.add(u + ',' + v); }
  last = [X, Y]; if (hit.size >= 36) reveal();
};
c.addEventListener('pointerdown', e => { try { c.setPointerCapture(e.pointerId); } catch {} last = null; rub(e); });
c.addEventListener('pointermove', e => { if (e.buttons) rub(e); });
const reveal = (party = true) => {
  if (S.done && party) return; S.done = true; c.style.opacity = 0; c.style.pointerEvents = 'none'; $('face').removeAttribute('aria-hidden'); $('skip').hidden = true; $('on3').hidden = false; $('h3').textContent = 'Surprise, Dad. We’re going.';
  if (party) { if (!calm) pop(); $('h3').focus({ preventScroll: true }); save(); }
};
$('skip').addEventListener('click', () => reveal()); $('on3').addEventListener('click', () => show(4));
let W0 = innerWidth; addEventListener('resize', () => { if (innerWidth !== W0) { W0 = innerWidth; if (S.step === 3 && !S.done) coat(); } });
const pop = () => {
  const f = $('cf'), g = f.getContext('2d'), W = f.width = innerWidth, H = f.height = innerHeight, C = ['#ffcb1f', '#006a4a', '#b3121d', '#0a4a9e'];
  const P = Array.from({ length: 120 }, (_, i) => ({ x: W / 2, y: H * .45, u: (Math.random() - .5) * 15, v: -Math.random() * 15 - 3, r: Math.random() * 6, s: 6 + Math.random() * 7, c: C[i % 4] })), t0 = performance.now();
  const go = t => { g.clearRect(0, 0, W, H); if (t - t0 > 3200) return; P.forEach(p => { p.x += p.u; p.y += p.v; p.v += .32; p.u *= .99; p.r += .12; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); }); requestAnimationFrame(go); }; requestAnimationFrame(go);
};

// calendars, Monday first so Thursday to Sunday sits together
const cals = () => {
  const M = [['june', 'June 2027', 1, 30, 'June 20 is Father’s Day.'], ['fall', 'October 2027', 4, 31, 'October 31 is Halloween.']].filter(m => S.season === 'any' || m[0] === S.season);
  $('cals').innerHTML = M.map(([s, t, off, len, p]) => {
    let rows = ''; for (let m = 1 - off; m <= len; m += 7) {
      const cell = d => `<span>${d > 0 && d <= len ? d : ''}</span>`, w = WEEKENDS.find(w => w.s === s && w.n === m + 3);
      rows += `<div class="wk">${[0, 1, 2].map(i => cell(m + i)).join('')}${w ? `<button id="wk-${w.id}" data-w="${w.id}" aria-label="${w.d}" aria-pressed="${S.w.includes(w.id)}">${[3, 4, 5, 6].map(i => cell(m + i)).join('')}</button>` : [3, 4, 5, 6].map(i => cell(m + i)).join('')}</div>`;
    }
    return `<div class="cal"><h3>${t}</h3><div class="wk dow" aria-hidden="true">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<span>${d}</span>`).join('')}</div>${rows}<p>${p}</p></div>`;
  }).join('');
  const ok = () => $('on5').disabled = !S.w.length; ok();
  A('[data-w]').forEach(b => b.addEventListener('click', () => { const i = b.dataset.w, on = !S.w.includes(i); S.w = on ? [...S.w, i] : S.w.filter(q => q !== i); S.later = false; b.setAttribute('aria-pressed', on); ok(); save(); }));
};
$('on5').addEventListener('click', () => { S.later = false; show(6); }); $('unsure').addEventListener('click', () => { S.later = true; S.w = []; show(6); });

// trip deck
const deck = () => {
  const L = choices(), N = ['', 'One trip fits', 'Two trips fit', 'Three trips fit', 'Four trips fit', 'Five trips fit', 'Six trips to look through'];
  $('h6').textContent = (S.later && L.length > 1 ? N[6].replace('Six', ['', '', 'Two', 'Three', 'Four', 'Five', 'Six'][L.length]) : N[L.length]) + '.';
  $('deck').innerHTML = L.map(id => { const t = TRIPS[id]; return `<button class="card" data-t="${id}"><span class="shot"></span>${t.view == S.view ? '<span class="mt">Your kind of coffee spot</span>' : ''}<span class="sign green"><h3>${t.sign}</h3><p class="st">${t.st}</p><p>${t.line}</p>${S.later ? '' : `<p><b>${fits(id).map(w => w.d).join(', ')}</b></p>`}<span class="see">See the plan</span></span></button>`; }).join('');
  A('.card').forEach(b => { paint(b.querySelector('.shot'), TRIPS[b.dataset.t].ph[0], 800, 960); b.addEventListener('click', () => { S.trip = b.dataset.t; S.day = 1; show(7); }); });
  const D = $('deck'), at = () => { const cs = A('.card'), l = D.getBoundingClientRect().left + 20; return cs.reduce((m, e, i) => Math.abs(e.getBoundingClientRect().left - l) < Math.abs(cs[m].getBoundingClientRect().left - l) ? i : m, 0); };
  const end = () => D.scrollLeft + D.clientWidth >= D.scrollWidth - 4, upd = () => { const all = D.scrollWidth <= D.clientWidth + 4; $('count').textContent = L.length < 2 || all ? '' : `${end() ? L.length : at() + 1} of ${L.length}. Swipe for more.`; A('.arrows button').forEach(b => b.hidden = all); };
  D.onscroll = upd; const go = d => { const cs = A('.card'); cs[Math.max(0, Math.min(cs.length - 1, at() + d))].scrollIntoView({ behavior: calm ? 'auto' : 'smooth', inline: 'start', block: 'nearest' }); };
  $('prev').onclick = () => go(-1); $('next').onclick = () => go(1); D.scrollLeft = 0; upd();
};

// trip guide
let map = null, pins = null;
const stopOf = (d, i) => { const s = TRIPS[S.trip].days[d][i]; if (!s[5]) return s; const k = S.trip + d + i, big = s[5][4] === 'Bigger', def = big ? S.pace === 2 : S.pace === 0; return (S.swap[k] ?? def) ? s[5] : s; };
const guide = () => {
  const t = TRIPS[S.trip];
  $('guide').innerHTML = `<div class="gal" tabindex="0" aria-label="Photos">${t.ph.map(k => `<figure><img src="${url(k, 1100, 900)}" alt="${PHOTOS[k][1]}"><figcaption>${PHOTOS[k][1]}</figcaption></figure>`).join('')}</div>
<div class="g"><div><h2 tabindex="-1">${t.sign}, ${t.st}</h2><p class="lead">${t.line}</p></div>
<div class="facts"><div class="sign green">Your flight<b>${t.fly}</b></div><div class="sign green">Drive after we land<b>${t.drive}</b></div><div class="sign green">Who’s coming<b>You, me and Dante</b></div></div>
<div><h3 style="font-size:30px">What we could do</h3><p>Tap a day. Tell me what you like, and swap what you don’t.</p><div class="tabs" role="tablist">${DAYS.map((d, i) => `<button role="tab" id="d${i}" aria-controls="day" aria-selected="${i === S.day}">${d}</button>`).join('')}</div>
<div class="day" id="day" role="tabpanel"><div id="map" aria-label="Map of the day"></div><div id="stops"></div></div></div>
<div><h3 style="font-size:30px">Where we could stay</h3><p>Examples in the right range. I’ll book once we pick dates.</p><div class="stays">${t.stays.map((s, i) => `<div class="sign blue">${STAYPIC[s[0]] ? `<figure>${pic(STAYPIC[s[0]])}<figcaption>${STAYPIC[s[0]] === 'fitger' ? '' : 'Nearby: '}${PHOTOS[STAYPIC[s[0]]][1]}</figcaption></figure>` : ''}<h4>${s[0]}</h4><p class="rt">${s[1]}. Guests rate it ${s[3]} out of 5.</p><p>${s[2]}</p><a class="see" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s[0] + ' ' + s[1] + ' ' + t.st)}">See hotel photos</a><button class="chip" data-s="${i}" aria-pressed="${S.stay[S.trip] === i}"></button></div>`).join('')}</div></div>
<details><summary>Photo credits</summary><ul>${[...new Set([...t.ph, ...t.days.flat().flatMap(s => [PIC[s[0]], s[5] && PIC[s[5][0]]]), ...t.stays.map(s => STAYPIC[s[0]])])].filter(k => k && k[0] !== '@').map(k => { const p = PHOTOS[k]; return p.w ? `<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.w.slice(5))}">${p[1]}</a>, ${p[2]}, ${p.by ? `<a href="https://creativecommons.org/licenses/${p.by}">${p.lic}</a>` : p.lic}</li>` : `<li><a href="https://unsplash.com/photos/${p[3]}">${p[1]}</a>, ${p[2]}</li>`; }).join('')}</ul><p style="font-size:15px">Photos from Unsplash and Wikimedia Commons, cropped to fit.</p></details></div>`;
  heal($('guide'));
  A('.gal img').forEach(i => i.addEventListener('error', () => i.closest('figure').remove()));
  A('.tabs button').forEach((b, i) => { b.addEventListener('click', () => { S.day = i; day(); }); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { S.day = (i + d + 4) % 4; day(); $('d' + S.day).focus(); } }); });
  const st = () => A('[data-s]').forEach((b, i) => { const on = S.stay[S.trip] === i; b.setAttribute('aria-pressed', on); b.textContent = on ? 'This one' : 'I like this one'; }); st();
  A('[data-s]').forEach((b, i) => b.addEventListener('click', () => { S.stay[S.trip] = S.stay[S.trip] === i ? undefined : i; st(); save(); }));
  if (map) { map.remove(); map = null; }
  if (window.L) { map = L.map('map', { scrollWheelZoom: false, dragging: !L.Browser.mobile }); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map); pins = L.layerGroup().addTo(map); } else $('map').className = 'off';
  day();
};
const day = () => {
  const D = TRIPS[S.trip].days[S.day], L0 = D.map((_, i) => stopOf(S.day, i)), want = S.want[S.trip] || [];
  A('.tabs button').forEach((b, i) => { b.setAttribute('aria-selected', i === S.day); b.tabIndex = i === S.day ? 0 : -1; });
  $('stops').innerHTML = L0.map((s, i) => { const o = D[i][5] ? (s === D[i] ? D[i][5] : D[i]) : null; return `<div class="stop">${pic(PIC[s[0]])}<i>${i + 1}</i><div><h4>${s[0]}</h4><p class="ef">${{ Easy: 'Easy going', Moderate: 'Some walking', Bigger: 'More of a workout' }[s[4]]}</p><p>${s[3]}</p><div class="acts"><button class="chip" data-w8="${i}" aria-pressed="${want.includes(s[0])}">${want.includes(s[0]) ? 'I’m in' : 'I’d like this'}</button>${o ? `<button class="chip" data-sw="${i}">Swap: ${o[0]}</button>` : ''}</div></div></div>`; }).join('');
  heal($('stops'));
  A('[data-w8]').forEach(b => b.addEventListener('click', () => { const n = L0[b.dataset.w8][0], w = S.want[S.trip] || [], on = !w.includes(n); S.want[S.trip] = on ? [...w, n] : w.filter(q => q !== n); b.setAttribute('aria-pressed', on); b.textContent = on ? 'I’m in' : 'I’d like this'; save(); }));
  A('[data-sw]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.sw, n = L0[i][0]; S.swap[S.trip + S.day + i] = L0[i] === D[i]; S.want[S.trip] = (S.want[S.trip] || []).filter(q => q !== n); day(); A('.stop')[i].querySelector('.chip').focus({ preventScroll: true }); }));
  if (map) { pins.clearLayers(); const ll = L0.map((s, i) => { L.marker([s[1], s[2]], { title: s[0], alt: `${i + 1}. ${s[0]}`, icon: L.divIcon({ className: 'pin', html: i + 1, iconSize: [36, 36] }) }).bindPopup(s[0]).addTo(pins); return [s[1], s[2]]; }); map.fitBounds(ll, { padding: [44, 44], maxZoom: 12, animate: false }); }
  save();
};
$('bk7').addEventListener('click', () => show(6)); $('pick').addEventListener('click', () => show(8));

// answer
let busy = false, sent = false;
const ans = () => { const t = TRIPS[S.trip], w = S.want[S.trip] || [], st = t.stays[S.stay[S.trip]]; return { trip: t.name, weekends: S.later ? MONTHS[S.season] + ', will check calendar' : fits(S.trip).map(q => q.d).join(', '), pace: PACE[S.pace ?? 1], want: w, stay: st ? st[0] + ', ' + st[1] : '', note: $('note').value.trim() }; };
const extra = a => [a.want.length ? 'Wants: ' + a.want.join('; ') : '', a.stay ? 'Likes staying: ' + a.stay : '', a.note ? 'Note: ' + a.note : ''].filter(Boolean);
const summary = () => { const a = ans(); $('sum').innerHTML = `<h3>${a.trip}</h3><p>${a.weekends}</p>${a.want.length ? `<p>You’re in for: ${a.want.join(', ')}</p>` : ''}${a.stay ? `<p>Staying: ${a.stay}</p>` : ''}`; ready(); };
const ready = () => { if (!busy) { $('send').disabled = false; $('send').textContent = sent ? 'Send my changes' : 'Send to Dom'; $('st').textContent = ''; $('copy').textContent = 'Copy my answer instead'; } };
$('note').value = S.note; $('note').addEventListener('input', () => { S.note = $('note').value; ready(); save(); });
$('send').addEventListener('click', async () => {
  if (busy) return; busy = true; const a = ans(); $('send').disabled = true; $('send').textContent = 'Sending'; $('st').textContent = '';
  // his own words go first so a long list of likes can't cut them off
  const note = [a.note, ...extra({ ...a, note: '' })].filter(Boolean).join(' | ').slice(0, 500), stop = new AbortController, t = setTimeout(() => stop.abort(), 20000); let ok = false;
  try { const r = await fetch(HOOK, { method: 'POST', signal: stop.signal, body: new URLSearchParams({ source: 'for-dad', trip: a.trip, weekends: a.weekends, pace: a.pace, note }) }); ok = r.ok && (await r.text()).trim() === 'saved'; } catch {}
  clearTimeout(t); busy = false; sent = sent || ok; $('send').textContent = ok ? 'Sent' : 'Try again'; $('send').disabled = ok; $('st').textContent = ok ? 'Dom has your answer.' : 'That didn’t go through. Try again, or copy your answer and text it to Dom.'; if (ok && !calm) pop();
});
$('copy').addEventListener('click', async () => { const a = ans(); try { await navigator.clipboard.writeText(['Hey Dom, I’m in!', 'Trip: ' + a.trip, 'Weekends: ' + a.weekends, 'Pace: ' + a.pace, ...extra(a)].join('\n')); $('copy').textContent = 'Copied. Paste it in a text to Dom.'; } catch { $('st').textContent = 'Copying is blocked here. Take a screenshot of this page and text it to Dom.'; } });

// start, or pick up where he left off in this tab
if (S.done) reveal(false);
if (S.opened) { $('wrap').remove(); if (S.step > 6 && !S.trip) S.step = 4; show(S.step, false); } else show(1, false);
}
