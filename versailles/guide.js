(() => {
const G = window.GUIDE, C = G.clips, $ = s => document.querySelector(s);
const LS = 'versailles2612:', au = $('#au'), CACHE = G.cache;
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(LS + k)) ?? d; } catch (e) { return d; } };
const set = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} };
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cur = -1, url = null, speed = get('speed', 1), seeking = false, token = 0;
const done = new Set(get('done', []));

const total = C.reduce((a, c) => a + c.sec, 0);
$('#meta').textContent = C.length + '개 해설, 전체 약 ' + Math.round(total / 60) + '분';
$('#tips').innerHTML = G.tips.map(t => '<p>' + esc(t) + '</p>').join('');
$('#list').innerHTML = C.map((c, i) =>
  '<li class="clip" id="c' + i + '">' +
  (c.img ? '<img src="' + c.img + '" alt="' + esc(c.title) + ' 사진" loading="lazy"><div class="cr">' + c.credit + '</div>' : '') +
  '<button class="h" type="button" data-i="' + i + '"><span class="b">▶</span><span><span class="t">' + (i + 1) + '. ' + esc(c.title) + '</span><span class="s">' + esc(c.room) + ' · ' + mmss(c.sec) + '</span></span></button>' +
  (c.where ? '<div class="w"><b>찾는 법</b> ' + esc(c.where) + '</div>' : '') +
  '<details><summary>글로 읽기</summary>' + c.text.map(p => '<p>' + esc(p) + '</p>').join('') +
  (c.sources.length ? '<div class="src">자료: ' + c.sources.map(u => '<a target="_blank" rel="noopener" href="' + esc(u) + '">' + esc(new URL(u).hostname.replace('www.', '')) + '</a>').join(', ') + '</div>' : '') +
  '</details></li>').join('');

function paint() {
  C.forEach((c, i) => {
    const el = $('#c' + i);
    el.classList.toggle('on', i === cur);
    el.classList.toggle('done', done.has(c.id));
    el.querySelector('.b').textContent = i === cur && !au.paused ? 'II' : done.has(c.id) ? '✓' : '▶';
  });
  $('#play').textContent = au.paused ? '▶' : 'II';
  $('#play').setAttribute('aria-label', au.paused ? '재생' : '일시정지');
  $('#speed').textContent = speed + 'x';
}
// Audio plays from a blob, so it works offline without HTTP range requests (iPhone Safari needs those otherwise).
async function blobFor(c) {
  if ('caches' in window) { const r = await caches.match(c.audio); if (r) return r.blob(); }
  const r = await fetch(c.audio); if (!r.ok) throw new Error(r.status); return r.blob();
}
async function load(i, play) {
  if (i < 0 || i >= C.length) return;
  const t = ++token;
  au.pause(); cur = i; set('cur', i);
  $('#player').hidden = false; $('#ptitle').textContent = (i + 1) + '. ' + C[i].title; $('#ptime').textContent = '불러오는 중'; $('#seek').value = 0;
  paint();
  try {
    const b = ready[i] || await blobFor(C[i]);
    if (t !== token) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(b); au.src = url; au.defaultPlaybackRate = speed; au.playbackRate = speed;
    if (play) await au.play();
    tick();
  } catch (e) {
    if (t !== token) return;
    $('#ptime').textContent = e.name === 'NotAllowedError' ? '▶ 를 눌러 재생하세요' : '음성을 불러오지 못했어요. 글로 읽기를 이용하세요';
  }
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({title: C[i].title, artist: '베르사유 궁전 가이드', artwork: [{src: 'icon-512.png', sizes: '512x512', type: 'image/png'}]});
  paint();
}
const ready = [];
const toggle = () => { if (cur < 0) load(0, true); else if (au.paused) au.play().catch(() => {}); else au.pause(); };
const jump = d => { if (au.duration) au.currentTime = Math.max(0, Math.min(au.duration - .1, au.currentTime + d)); };
function tick() {
  const d = au.duration || (C[cur] && C[cur].sec) || 0;
  $('#ptime').textContent = mmss(au.currentTime) + ' / ' + mmss(d);
  if (!seeking && d) $('#seek').value = au.currentTime / d * 1000;
}
$('#list').addEventListener('click', e => { const b = e.target.closest('.h'); if (!b) return; const i = +b.dataset.i; if (i === cur && au.src) toggle(); else load(i, true); });
$('#play').onclick = toggle; $('#rew').onclick = () => jump(-10); $('#fwd').onclick = () => jump(10);
$('#prev').onclick = () => load(cur - 1, true); $('#next').onclick = () => load(cur + 1, true);
$('#speed').onclick = () => { const s = [1, 1.15, 1.3, 0.9]; speed = s[(s.indexOf(speed) + 1) % s.length]; au.playbackRate = speed; set('speed', speed); paint(); };
$('#seek').oninput = () => { seeking = true; };
$('#seek').onchange = e => { if (au.duration) au.currentTime = e.target.value / 1000 * au.duration; seeking = false; };
au.ontimeupdate = tick; au.onplay = au.onpause = paint;
// Stops after each room on purpose: the visitor starts the next one when they get there.
au.onended = () => { done.add(C[cur].id); set('done', [...done]); paint(); if (cur + 1 < C.length) $('#c' + (cur + 1)).scrollIntoView({behavior: 'smooth', block: 'center'}); };
if ('mediaSession' in navigator) {
  const h = {play: () => au.play(), pause: () => au.pause(), previoustrack: () => load(cur - 1, true), nexttrack: () => load(cur + 1, true), seekbackward: () => jump(-10), seekforward: () => jump(10)};
  for (const k in h) try { navigator.mediaSession.setActionHandler(k, h[k]); } catch (e) {}
}

// ---------- offline ----------
const ob = $('#offline');
const files = ['./', 'index.html', 'guide.css', 'guide.js', 'guide-data.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', ...C.map(c => c.audio), ...C.filter(c => c.img).map(c => c.img)];
async function save() {
  if (!('serviceWorker' in navigator) || !('caches' in window)) { ob.className = 'bad'; ob.textContent = '이 브라우저는 오프라인 저장이 안 돼요. Safari나 Chrome으로 여세요'; return; }
  ob.className = ''; ob.disabled = true;
  try {
    let sw = true; try { await navigator.serviceWorker.register('sw.js'); } catch (e) { sw = false; }
    const c = await caches.open(CACHE); let n = 0;
    for (const f of files) {
      if (!await c.match(f)) { const r = await fetch(f, {cache: 'no-cache'}); if (!r.ok) throw new Error(f); await c.put(f, r); }
      n++; ob.textContent = '저장 중 ' + Math.round(n / files.length * 100) + '% (화면을 켜두세요)';
    }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    for (const k of await caches.keys()) if (k.startsWith('versailles-') && k !== CACHE) await caches.delete(k);
    ob.className = sw ? 'ok' : ''; ob.textContent = sw ? '저장 완료. 데이터 없이도 재생돼요' : '음성만 저장됐어요. 이 화면을 닫지 말고 쓰세요';
  } catch (e) { ob.className = 'bad'; ob.textContent = '저장이 끊겼어요. 눌러서 다시 시도'; }
  ob.disabled = false;
  // keep blobs in memory so play() stays inside the tap (Safari)
  for (let i = 0; i < C.length; i++) try { ready[i] = await blobFor(C[i]); } catch (e) {}
}
ob.onclick = save;
const last = get('cur', -1); if (last >= 0 && last < C.length) load(last, false);
paint(); save();
})();
