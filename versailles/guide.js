(() => {
const G = window.GUIDE, C = G.clips, $ = s => document.querySelector(s);
const LS = 'versailles2612:', au = $('#au'), CACHE = G.cache;
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(LS + k)) ?? d; } catch (e) { return d; } };
const set = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} };
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// ---------- route map (schematic, drawn from the palace floor plan; not to scale) ----------
const MAP = (() => {
  const K = {king: '#dfe8f7', gold: '#f8e6b4', queen: '#f8dfe4', nap: '#dcefe1', grey: '#e9e5dc'};
  const room = (n, x, y, w, h, k, t, tx, ty, extra = '') => {
    const L = t.split('|');
    return '<g class="rm" ' + (n ? 'data-n="' + n + '" role="button" tabindex="0" aria-label="' + n + '번 ' + L.join(' ') + ' 재생"' : '') + '><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + K[k] + '" ' + extra + '/>' +
      L.map((s, i) => '<text x="' + tx + '" y="' + (ty + (i - (L.length - 1) / 2) * 14) + '" text-anchor="middle">' + s + '</text>').join('') + '</g>';
  };
  const bd = (n, x, y) => '<g class="bd" data-n="' + n + '"><circle cx="' + x + '" cy="' + y + '" r="11.5"/><text x="' + x + '" y="' + (y + 4.3) + '" text-anchor="middle">' + n + '</text></g>';
  const stair = (x, y, w, h) => '<g class="st"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>' + [1, 2, 3, 4].map(i => '<path d="M' + x + ' ' + (y + h * i / 5) + 'h' + w + '"/>').join('') + '</g>';
  const css = '<style>.vm text{font:600 11.5px -apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;fill:#1c2233}.vm rect{stroke:#4a5268;stroke-width:1.4}.vm .rm[data-n]{cursor:pointer}.vm .bd{pointer-events:none}.vm .bd circle{fill:#14213d;stroke:#fff;stroke-width:2}.vm .bd text{fill:#fff;font-size:12px;font-weight:700}.vm .rt{fill:none;stroke:#c8322b;stroke-width:4;stroke-linejoin:round;stroke-linecap:round;pointer-events:none}.vm .op{stroke-dasharray:3 7}.vm .st rect{fill:#fff}.vm .st path{stroke:#4a5268;stroke-width:1.2}.vm .sm{font-size:10.5px;font-weight:500;fill:#545b6b}.vm .rd{fill:#b3261e;font-weight:700}.vm .on rect{stroke:#c8322b;stroke-width:3.5}.vm .bd.on circle{fill:#c8322b}.vm .bd.done circle{fill:#1f6b46}</style>';
  const arr = '<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c8322b"/></marker></defs>';
  const a = d => '<path class="rt" marker-end="url(#ah)" d="' + d + '"/>';
  const ground = '<svg class="vm" viewBox="0 0 390 268" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1층 동선: 왼쪽 입구 A에서 안뜰을 건너 오른쪽 역사 갤러리로 간 뒤 계단으로 2층에 올라감">' + css + arr +
    '<rect x="0" y="0" width="390" height="268" fill="#fffdf8" style="stroke:none"/>' +
    '<text class="sm" x="195" y="13" text-anchor="middle">▲ 정원 쪽</text>' +
    '<path d="M62 20H328V126H388V166H334V196H304V214H268V126H284V62H106V126H122V214H86V166H4V126H62Z" fill="' + K.grey + '" stroke="#4a5268" stroke-width="1.4"/>' +
    '<text class="sm" x="195" y="46" text-anchor="middle">본관 1층</text>' +
    '<text class="sm" x="195" y="112" text-anchor="middle">왕의 안뜰</text>' +
    room(2, 336, 127, 51, 38, 'nap', '', 0, 0) + '<text x="352" y="182">역사</text><text x="340" y="196">갤러리</text>' +
    '<path class="rt" d="M104 262V240"/>' + a('M104 206V150H334') +
    a('M362 126V96') + '<text class="rd" x="386" y="72" text-anchor="end">계단으로</text><text class="rd" x="386" y="87" text-anchor="end">2층</text>' +
    '<text class="sm" x="301" y="184" text-anchor="middle">예배당</text>' +
    bd(2, 362, 146) + '<g class="bd"><circle cx="104" cy="222" r="15" style="fill:#c8322b"/><text x="104" y="228" text-anchor="middle" style="font-size:17px">A</text></g>' +
    '<text class="rd" x="126" y="226">입구 A</text><text class="sm" x="126" y="240">궁전을 보고 왼쪽 건물</text>' +
    '<text x="6" y="192">화장실</text><text x="6" y="207">나오는 출구</text><text class="sm" x="6" y="221">둘 다 A 근처</text>' +
    '<text class="sm" x="260" y="262" text-anchor="middle">▼ 기차역 쪽 (들어온 방향)</text></svg>';
  const first = '<svg class="vm" viewBox="0 0 390 520" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="2층 동선 지도">' + css + arr +
    '<rect x="0" y="0" width="390" height="520" fill="#fffdf8" style="stroke:none"/>' +
    '<text class="sm" x="195" y="16" text-anchor="middle">▲ 정원 쪽</text>' +
    // top row
    room(12, 62, 28, 54, 76, 'queen', '평화|의 방', 99, 80) + room(10, 116, 28, 158, 76, 'gold', '거울의 방', 154, 86) + room(9, 274, 28, 54, 76, 'king', '전쟁|의 방', 291, 80) +
    room(11, 165, 104, 60, 58, 'gold', '왕의 침실', 195, 156, 'stroke-dasharray="5 4"') +
    // king's side
    room(8, 228, 104, 100, 46, 'king', '아폴론의|방', 264, 131) + room(7, 228, 150, 100, 46, 'king', '메르쿠리|우스의 방', 264, 177) + room(6, 228, 196, 100, 54, 'king', '마르스의|방', 264, 227) +
    room(6, 228, 250, 100, 44, 'king', '디아나의|방', 264, 276) + room(5, 228, 294, 100, 46, 'king', '비너스의|방', 264, 321) + room(5, 228, 340, 100, 44, 'king', '풍요의|방', 264, 366) +
    room(4, 262, 384, 66, 70, 'king', '헤라클레|스의 방', 294, 439) + room(3, 328, 384, 58, 112, 'king', '왕실|예배당', 357, 450) +
    // queen's side
    room(12, 62, 104, 100, 46, 'queen', '왕비의|침실', 126, 131) + room(13, 62, 150, 100, 46, 'queen', '귀족의|방', 126, 177) + room(13, 62, 196, 100, 54, 'queen', '대만찬|대기실', 126, 227) + room(13, 62, 250, 100, 44, 'queen', '왕비|근위대실', 126, 276) +
    room(14, 62, 294, 100, 80, 'nap', '대관식의|방', 126, 338) + room(0, 88, 374, 34, 22, 'grey', '', 0, 0) + room(15, 4, 396, 118, 60, 'nap', '전투의 회랑', 44, 416, 'stroke-dasharray="5 4"') + '<text class="sm" x="8" y="446">왼쪽으로 아주 긺</text>' +
    room(16, 4, 108, 52, 182, 'nap', '계몽과|혁명|갤러리', 30, 192, 'stroke-dasharray="5 4"') + '<text class="sm" x="30" y="244" text-anchor="middle">왕비 방들</text><text class="sm" x="30" y="258" text-anchor="middle">위층</text><text class="sm" x="30" y="276" text-anchor="middle">계단만</text>' +
    stair(166, 252, 30, 38) + stair(126, 396, 30, 60) + '<text class="sm" x="181" y="305" text-anchor="middle">계단 ↓</text><text class="sm" x="161" y="430">계단 ↓</text>' +
    '<text class="sm" x="195" y="220" text-anchor="middle">안뜰</text>' +
    // route
    '<path class="rt" d="M383 408H314V46H76V326"/>' + a('M345 408H334') + [386, 340, 295, 248, 198, 150, 84].map(y => a('M314 ' + (y + 6) + 'V' + y)).join('') + a('M262 46H252') + a('M138 46H128') + [84, 148, 196, 246, 300].map(y => a('M76 ' + (y - 6) + 'V' + y)).join('') +
    '<path class="rt op" d="M195 46V118"/><path class="rt op" d="M76 334V385H105V412"/>' +
    '<text class="rd" x="358" y="346" text-anchor="middle">시작</text><text class="sm" x="358" y="361" text-anchor="middle">1층에서</text><text class="sm" x="358" y="375" text-anchor="middle">올라옴</text>' +
    bd(3, 357, 408) + bd(4, 314, 408) + bd(5, 314, 362) + bd(5, 314, 316) + bd(6, 314, 272) + bd(6, 314, 222) + bd(7, 314, 172) + bd(8, 314, 126) + bd(9, 314, 46) + bd(10, 195, 46) + bd(11, 195, 130) + bd(12, 76, 46) + bd(12, 76, 126) + bd(13, 76, 172) + bd(13, 76, 222) + bd(13, 76, 272) + bd(14, 76, 332) + bd(15, 105, 420) + bd(16, 30, 142) +
    '<text class="sm" x="180" y="510" text-anchor="middle">▼ 입구 쪽 (들어온 방향)</text></svg>';
  return '<section class="map" id="map"><h2>한눈에 보는 동선</h2>' +
    '<p>2층에서는 <b>오른쪽 줄로 올라가서, 위의 거울의 방을 건너, 왼쪽 줄로 내려와요.</b></p>' +
    '<h3>먼저 1층 <span>표지를 따라 안뜰을 건너가요</span></h3>' + ground +
    '<h3>그다음 2층 <span>방을 누르면 해설이 나와요</span></h3>' + first +
    '<ul><li><b>길 확인법:</b> 비너스의 방부터는 정원 쪽 창문이 계속 <b>오른손 쪽</b>에 있으면 맞게 가는 거예요.</li><li><b>화장실:</b> 2층에는 없어요. 1층 입구 A 근처에서 먼저 들르세요.</li><li><b>점선:</b> 닫혀 있을 수 있거나 순서가 바뀔 수 있는 곳이에요. 현장 표지를 따르세요.</li><li>방 배치를 보여 주는 그림이고, 실제 크기 비율은 아니에요.</li></ul>' +
    '<div class="ml"><a href="map.png" target="_blank">그림으로 저장</a><a href="https://bienvenue.chateauversailles.fr/en/palace/to-see#!layer-layer1" target="_blank" rel="noopener">공식 3D 지도 (데이터 필요)</a></div></section>';
})();
// ---------- end map
let cur = -1, url = null, speed = get('speed', 1), seeking = false, token = 0;
const done = new Set(get('done', []));

const total = C.reduce((a, c) => a + c.sec, 0);
$('#meta').textContent = C.length + '개 해설, 전체 약 ' + Math.round(total / 60) + '분';
$('#tips').innerHTML = G.tips.map(t => '<p>' + esc(t) + '</p>').join('');
$('#list').insertAdjacentHTML('beforebegin', MAP);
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
  document.querySelectorAll('.map [data-n]').forEach(e => { const i = e.dataset.n - 1; e.classList.toggle('on', i === cur); e.classList.toggle('done', i !== cur && !!C[i] && done.has(C[i].id)); });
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
const tapRoom = e => { const r = e.target.closest('.rm[data-n]'); if (!r) return; const i = r.dataset.n - 1; if (i === cur && au.src) toggle(); else load(i, true); };
$('#map').addEventListener('click', tapRoom);
$('#map').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapRoom(e); } });
$('#play').onclick = toggle; $('#rew').onclick = () => jump(-10); $('#fwd').onclick = () => jump(10);
$('#prev').onclick = () => load(cur - 1, true); $('#next').onclick = () => load(cur + 1, true);
$('#speed').onclick = () => { const s = [1, 1.15, 1.3, 0.9]; speed = s[(s.indexOf(speed) + 1) % s.length]; au.playbackRate = speed; set('speed', speed); paint(); };
$('#seek').oninput = () => { seeking = true; };
$('#seek').onchange = e => { if (au.duration) au.currentTime = e.target.value / 1000 * au.duration; seeking = false; };
au.ontimeupdate = tick; au.onplay = au.onpause = paint;
// Stops after each room on purpose: the visitor starts the next one when they get there.
au.onended = () => { done.add(C[cur].id); set('done', [...done]); paint(); const mr = $('#map').getBoundingClientRect(); if (cur + 1 < C.length && mr.bottom < 120) $('#c' + (cur + 1)).scrollIntoView({behavior: 'smooth', block: 'center'}); };
if ('mediaSession' in navigator) {
  const h = {play: () => au.play(), pause: () => au.pause(), previoustrack: () => load(cur - 1, true), nexttrack: () => load(cur + 1, true), seekbackward: () => jump(-10), seekforward: () => jump(10)};
  for (const k in h) try { navigator.mediaSession.setActionHandler(k, h[k]); } catch (e) {}
}

// ---------- offline ----------
const ob = $('#offline');
const files = ['./', 'index.html', 'guide.css', 'guide.js', 'guide-data.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'map.png', ...C.map(c => c.audio), ...C.filter(c => c.img).map(c => c.img)];
async function save() {
  if (!('serviceWorker' in navigator) || !('caches' in window)) { ob.className = 'bad'; ob.textContent = '이 브라우저는 오프라인 저장이 안 돼요. Safari나 Chrome으로 여세요'; return; }
  ob.className = ''; ob.disabled = true;
  try {
    let sw = true; try { await navigator.serviceWorker.register('sw.js'); } catch (e) { sw = false; }
    const c = await caches.open(CACHE); let n = 0;
    for (const f of files) {
      if (!await c.match(f)) { const old = /\.mp3$/.test(f) && await caches.match(f); const r = old || await fetch(f, {cache: 'no-cache'}); if (!r.ok) throw new Error(f); await c.put(f, r); }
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
if (location.hash === '#map') $('#map').scrollIntoView();
})();
