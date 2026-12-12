(function(){
const D = window.TRIP;
const COLORS = {sight:'#1d4e89', food:'#b5522b', dessert:'#c2477a', move:'#5a6570', hotel:'#2f7d4f', shop:'#7a5aa6'};
const KIND = {sight:'관광', food:'식사', dessert:'디저트/카페', move:'이동', hotel:'숙소', shop:'쇼핑'};
const LS = 'trip2612:';
const $ = s => document.querySelector(s);
const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const gPlace = p => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.q || p.name);
const gDir = (p, mode) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(p.q || (p.lat+','+p.lng)) + '&travelmode=' + (mode||'transit');
const uber = p => 'https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=' + p.lat + '&dropoff[longitude]=' + p.lng + '&dropoff[nickname]=' + encodeURIComponent(p.name);
function gDay(stops){
  const s = stops.filter(x => !x.alt && x.lat);
  if (s.length < 2) return null;
  const pt = x => x.lat + ',' + x.lng;
  const mid = s.slice(1, -1).slice(0, 9).map(pt).join('|');
  return 'https://www.google.com/maps/dir/?api=1&origin=' + pt(s[0]) + '&destination=' + pt(s[s.length-1]) + (mid ? '&waypoints=' + encodeURIComponent(mid) : '') + '&travelmode=walking'; // Google ignores waypoints in transit mode
}

// ---------- map ----------
const map = L.map('map', {zoomControl:true});
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom:19}).addTo(map);
let layer = L.layerGroup().addTo(map), markers = {}, currentBounds = null;

function icon(label, kind, alt, sel){
  return L.divIcon({className:'', iconSize:[26,26], iconAnchor:[13,13],
    html:'<div class="mk'+(alt?' alt':'')+(sel?' sel':'')+'" style="background:'+COLORS[kind||'sight']+'">'+esc(label)+'</div>'});
}

function drawMap(day){
  layer.clearLayers(); markers = {};
  const pts = [];
  const main = day.stops.filter(s => s.lat && !s.alt);
  if (main.length > 1) L.polyline(main.map(s => [s.lat, s.lng]), {color:'#9b2335', weight:3, opacity:.55, dashArray:'6 6'}).addTo(layer);
  day.stops.forEach((s, i) => {
    if (!s.lat) return;
    const m = L.marker([s.lat, s.lng], {icon:icon(s.id, s.kind, s.alt)}).addTo(layer);
    m.bindPopup('<b>'+esc(s.id)+'. '+esc(s.name)+'</b><br>'+esc(s.time||'')+'<br><a target="_blank" rel="noopener" href="'+gPlace(s)+'">구글맵</a> · <a target="_blank" rel="noopener" href="'+gDir(s)+'">길찾기</a>');
    m.on('click', () => openStop(s.id, false));
    markers[s.id] = m; pts.push([s.lat, s.lng]);
  });
  (day.extra||[]).forEach(s => {
    if (!s.lat) return;
    const m = L.circleMarker([s.lat, s.lng], {radius:6, color:'#888', fillColor:'#fff', fillOpacity:1, weight:2}).addTo(layer);
    m.bindPopup('<b>'+esc(s.name)+'</b><br>'+esc(s.note||'')+'<br><a target="_blank" rel="noopener" href="'+gPlace(s)+'">구글맵</a>');
  });
  currentBounds = pts.length ? L.latLngBounds(pts) : null;
  fit();
  const g = gDay(day.stops), a = $('#gday');
  if (g){ a.href = g; a.style.display=''; } else a.style.display='none';
}
function fit(){ if (currentBounds) map.fitBounds(currentBounds, {padding:[30,30], maxZoom:15}); }
$('#fitbtn').onclick = fit;

// ---------- checklist ----------
function todoHTML(key, title, items){
  if (!items || !items.length) return '';
  return '<div class="todo"><h3>'+esc(title)+'</h3>' + items.map((t, i) => {
    const k = LS + key + ':' + i, on = localStorage.getItem(k) === '1';
    return '<label class="'+(on?'done':'')+'"><input type="checkbox" data-k="'+k+'"'+(on?' checked':'')+'><span>'+t+'</span></label>';
  }).join('') + '</div>';
}
function bindTodos(root){
  root.querySelectorAll('input[data-k]').forEach(cb => cb.onchange = () => {
    localStorage.setItem(cb.dataset.k, cb.checked ? '1' : '0');
    cb.parentElement.classList.toggle('done', cb.checked);
  });
  root.querySelectorAll('textarea[data-k]').forEach(t => {
    t.value = localStorage.getItem(t.dataset.k) || '';
    t.oninput = () => localStorage.setItem(t.dataset.k, t.value);
  });
}

// ---------- day panel ----------
function stopHTML(s, prev){
  let h = '';
  if (s.move) h += '<div class="move">'+s.move+(prev && s.lat ? ' · <a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&origin='+prev.lat+','+prev.lng+'&destination='+s.lat+','+s.lng+'&travelmode=transit">경로</a> · <a target="_blank" rel="noopener" href="'+uber(s)+'">Uber</a>' : '')+'</div>';
  h += '<div class="stop'+(s.alt?' alt':'')+'" id="st-'+esc(s.id)+'">';
  h += '<div class="sh" data-id="'+esc(s.id)+'"><div class="pin" style="background:'+COLORS[s.kind||'sight']+'">'+esc(s.id)+'</div><div>';
  h += '<div class="t">'+esc(s.time||'')+' <span class="tag">'+KIND[s.kind||'sight']+'</span>'+(s.alt?'<span class="tag">선택</span>':'')+'</div>';
  h += '<div class="n">'+esc(s.name)+'</div>';
  if (s.one) h += '<div class="one">'+s.one+'</div>';
  h += '</div></div><div class="sb">';
  if (s.do && s.do.length) h += '<ul>'+s.do.map(x => '<li>'+x+'</li>').join('')+'</ul>';
  if (s.hours) h += '<div class="kv"><b>영업/운영</b> '+s.hours+'</div>';
  if (s.price) h += '<div class="kv"><b>가격</b> '+s.price+'</div>';
  if (s.addr) h += '<div class="kv"><b>주소</b> '+esc(s.addr)+'</div>';
  if (s.wc) h += '<div class="kv"><b>화장실</b> '+s.wc+'</div>';
  h += '<div class="btns">';
  if (s.lat || s.q) h += '<a class="g" target="_blank" rel="noopener" href="'+gPlace(s)+'">구글맵</a><a target="_blank" rel="noopener" href="'+gDir(s)+'">대중교통 길찾기</a><a target="_blank" rel="noopener" href="'+gDir(s,'walking')+'">도보</a>';
  if (s.lat) h += '<a target="_blank" rel="noopener" href="'+uber(s)+'">Uber</a>';
  (s.links||[]).forEach(l => h += '<a target="_blank" rel="noopener" href="'+esc(l[1])+'">'+esc(l[0])+'</a>');
  h += '</div></div></div>';
  return h;
}

function renderDay(day){
  document.body.classList.remove('nomap');
  let h = '<h2>'+esc(day.title)+'</h2><div class="sub">'+esc(day.sub||'')+'</div>';
  (day.banners||[]).forEach(b => h += '<div class="banner '+(b[0]||'')+'">'+b[1]+'</div>');
  h += '<div class="legend">'+Object.keys(KIND).map(k => '<span><i style="background:'+COLORS[k]+'"></i>'+KIND[k]+'</span>').join('')+'<span>점선 = 선택 일정</span></div>';
  let prev = null;
  day.stops.forEach(s => { h += stopHTML(s, prev); if (!s.alt && s.lat) prev = s; });
  h += todoHTML(day.key, '이 날 할 일', day.todo);
  h += '<div class="todo"><h3>메모</h3><textarea class="memo" data-k="'+LS+day.key+':memo" placeholder="자유 메모 (이 기기에만 저장)"></textarea></div>';
  const p = $('#panel'); p.innerHTML = h; p.scrollTop = 0;
  p.querySelectorAll('.sh').forEach(el => el.onclick = () => openStop(el.dataset.id, true));
  bindTodos(p);
  setTimeout(() => { map.invalidateSize(); drawMap(day); }, 30);
}

let selId = null;
function openStop(id, fly){
  const el = document.getElementById('st-'+id); if (!el) return;
  const was = el.classList.contains('open');
  document.querySelectorAll('.stop.open').forEach(x => x.classList.remove('open'));
  if (!was || !fly) el.classList.add('open');
  if (!fly) el.scrollIntoView({behavior:'smooth', block:'nearest'});
  const day = cur, s = day.stops && day.stops.find(x => x.id === id);
  if (selId && markers[selId]) { const o = day.stops.find(x => x.id === selId); if (o) markers[selId].setIcon(icon(o.id, o.kind, o.alt)); }
  if (s && markers[id]) { markers[id].setIcon(icon(s.id, s.kind, s.alt, true)); if (fly) map.flyTo([s.lat, s.lng], Math.max(map.getZoom(), 15), {duration:.6}); }
  selId = id;
}

function renderInfo(page){
  document.body.classList.add('nomap');
  let h = '<h2>'+esc(page.title)+'</h2><div class="sub">'+esc(page.sub||'')+'</div>';
  (page.banners||[]).forEach(b => h += '<div class="banner '+(b[0]||'')+'">'+b[1]+'</div>');
  if (page.html) h += page.html;
  if (page.cards) h += '<div class="grid">'+page.cards.map(c => '<div class="card"><h3>'+c[0]+'</h3>'+c[1]+'</div>').join('')+'</div>';
  (page.todos||[]).forEach(t => h += todoHTML(t.key, t.title, t.items));
  h += '<div class="foot">'+(D.foot||'')+'</div>';
  const p = $('#panel'); p.innerHTML = h; p.scrollTop = 0; bindTodos(p);
}

// ---------- tabs ----------
let cur = null;
const all = D.pages;
const nav = $('#tabs');
all.forEach((pg, i) => {
  const b = document.createElement('button');
  b.innerHTML = esc(pg.tab) + (pg.city ? '<span class="c">'+esc(pg.city)+'</span>' : '');
  b.onclick = () => show(i);
  nav.appendChild(b);
});
function show(i){
  cur = all[i];
  [...nav.children].forEach((b, j) => b.classList.toggle('on', i === j));
  location.hash = cur.key;
  localStorage.setItem(LS+'tab', cur.key);
  if (cur.stops) renderDay(cur); else renderInfo(cur);
}
const want = location.hash.slice(1) || localStorage.getItem(LS+'tab');
let start = all.findIndex(p => p.key === want);
if (start < 0) {
  const today = new Date(); const md = (today.getMonth()+1)*100 + today.getDate();
  start = all.findIndex(p => p.md === md); if (start < 0) start = 0;
}
show(start);
window.addEventListener('resize', () => map.invalidateSize());
window.addEventListener('hashchange', () => { const i = all.findIndex(p => p.key === location.hash.slice(1)); if (i >= 0 && all[i] !== cur) show(i); });
})();
