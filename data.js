(function(){
const GEO = window.GEO || {};
// P(query, extra): place with coordinates looked up from geo.js (pulled from Google Maps)
// Wikipedia article titles for the photo + description preview: [Korean title, English title]. Either may be missing; the page falls back.
const W = {
  'Pullman Paris Montparnasse': [null, 'Montparnasse'],
  'La Coupole Paris': [null, 'La Coupole (restaurant)'],
  'Le Bon Marché Rive Gauche': ['봉 마르셰', 'Le Bon Marché'],
  'Rue Cler Paris': [null, 'Rue Cler'],
  'Champ de Mars Paris': ['마르스 광장', 'Champ de Mars'],
  'Place du Trocadéro': ['트로카데로 광장', 'Trocadéro'],
  'Gare du Nord': ['파리 북역', 'Gare du Nord'],
  'St Pancras International': ['세인트 판크라스역', 'St Pancras railway station'],
  'Tower of London': ['런던탑', 'Tower of London'],
  'Tower Bridge': ['타워 브리지', 'Tower Bridge'],
  'Borough Market': ['버러 마켓', 'Borough Market'],
  "London Bridge City Christmas": [null, "Hay's Galleria"],
  'The View from The Shard': ['더 샤드', 'The Shard'],
  'Portobello Road Market': ['포토벨로 로드', 'Portobello Road'],
  'The Notting Hill Bookshop': [null, 'The Notting Hill Bookshop'],
  'Cartier New Bond Street': [null, 'Bond Street'],
  'Oxford Circus': ['옥스퍼드 스트리트', 'Oxford Street'],
  'Regent Street London': ['리젠트 스트리트', 'Regent Street'],
  'Maison Bertaux': [null, 'Maison Bertaux'],
  'Covent Garden Market': ['코번트 가든', 'Covent Garden'],
  'Big Ben': ['빅 벤', 'Big Ben'],
  'Westminster Abbey': ['웨스트민스터 사원', 'Westminster Abbey'],
  'London Eye': ['런던 아이', 'London Eye'],
  'Hyde Park Winter Wonderland': [null, 'Hyde Park Winter Wonderland'],
  'Columbia Road Flower Market': [null, 'Columbia Road'],
  'Galeries Lafayette Haussmann': ['갤러리 라파예트', 'Galeries Lafayette Haussmann'],
  'Palais Garnier': ['오페라 가르니에', 'Palais Garnier'],
  'Place Vendôme': ['방돔 광장', 'Place Vendôme'],
  'Bouillon Chartier Grands Boulevards': [null, 'Bouillon Chartier'],
  'Basilique du Sacré-Cœur de Montmartre': ['사크레쾨르 대성당', 'Sacré-Cœur, Paris'],
  'Place du Tertre': ['테르트르 광장', 'Place du Tertre'],
  'Marché de Noël Tuileries Paris': ['튈르리 정원', 'Tuileries Garden'],
  'Le Café Marly Paris': ['루브르 박물관', 'Louvre'],
  'Pont Alexandre III': ['알렉상드르 3세 다리', 'Pont Alexandre III'],
  'Dior 30 Avenue Montaigne Paris': [null, 'Avenue Montaigne'],
  'Ladurée Champs-Élysées': ['라뒤레', 'Ladurée'],
  'The Peninsula Paris': [null, 'The Peninsula Paris'],
  'Arc de Triomphe': ['에투알 개선문', 'Arc de Triomphe'],
  'Gare Saint-Lazare': ['생라자르역', 'Gare Saint-Lazare'],
  'Château de Versailles': ['베르사유 궁전', 'Palace of Versailles'],
  'Château de Versailles gardens': ['프티 트리아농', 'Petit Trianon'],
  'Notre-Dame de Paris': ['노트르담 대성당 (파리)', 'Notre-Dame de Paris'],
  'Hôtel de Ville Paris': ['파리 시청', 'Hôtel de Ville, Paris'],
  'Le Procope Paris': [null, 'Café Procope'],
  'Merci 111 Boulevard Beaumarchais': [null, null],
  'Place des Vosges': ['보주 광장', 'Place des Vosges'],
  "L'As du Fallafel": [null, "L'As du Fallafel"],
  'Printemps Haussmann': ['프랭탕', 'Printemps (department store)'],
  'Café de la Paix Paris': [null, 'Café de la Paix'],
  "Bateaux Mouches Pont de l'Alma": [null, 'Bateaux Mouches'],
  'Aéroport Paris-Charles de Gaulle': ['샤를 드 골 국제공항', 'Charles de Gaulle Airport'],
  'Le Grenier à Pain Abbesses': [null, 'Montmartre'],
  'Le Consulat Montmartre': [null, 'Montmartre'],
  'Le Poulbot': [null, 'Montmartre'],
  'Pont de Bir-Hakeim': ['비르아켐 다리', 'Pont de Bir-Hakeim'],
  'Hôtel de la Marine': [null, 'Hôtel de la Marine'],
  'Fortnum & Mason': ['포트넘 앤드 메이슨', 'Fortnum & Mason'],
  'Ritz Paris': ['오텔 리츠 파리', 'Hôtel Ritz Paris'],
  'Stohrer': [null, 'Stohrer'],
  'Leonie': [null, 'Rue des Martyrs'],
  'Momus': [null, 'Rue des Martyrs'],
  'The Monocle Café & Shop Paris': [null, 'Rue Montorgueil'],
  'Cuvée Noire Petits Carreaux': [null, 'Rue Montorgueil'],
  'Brasserie Dubillot': [null, 'Rue Saint-Denis (Paris)'],
};
const P = (q, o) => Object.assign({q: (GEO[q] && GEO[q].q) || q, wiki: W[q] || null}, GEO[q] ? {lat: GEO[q].lat, lng: GEO[q].lng, addr: GEO[q].addr} : {}, o);
const A = (t, u) => [t, u];

const LINKS = {
  savedList: 'https://maps.app.goo.gl/eQqNi8Ku1zouKiT19',
  sheet: 'https://docs.google.com/spreadsheets/d/104wI0W8NFNJgK9OCPDBx4pQ2G9IJuBr1xzZdo_MsgNE/edit',
  eurostar: 'https://www.eurostar.com/us-en/travel-info/your-trip/check-in',
  ees: 'https://www.eurostar.com/us-en/travel-info/your-trip/entry-exit-system',
  eta: 'https://www.gov.uk/eta',
  versailles: 'https://en.chateauversailles.fr/plan-your-visit/practical-information',
  versaillesTix: 'https://billetterie.chateauversailles.fr/',
  louvre: 'https://www.louvre.fr/en/visit',
  notredame: 'https://www.notredamedeparis.fr/en/',
  arc: 'https://www.paris-arc-de-triomphe.fr/en/',
  eiffel: 'https://www.toureiffel.paris/en',
  garnier: 'https://www.operadeparis.fr/en/visits/palais-garnier',
  bateaux: 'https://www.bateaux-mouches.fr/en',
  tuileries: 'https://www.paris.fr/evenements/edition-2026-de-la-magie-de-noel-des-tuileries-127134',
  tower: 'https://www.hrp.org.uk/tower-of-london/visit/opening-and-closing-times/',
  towerbridge: 'https://www.towerbridge.org.uk/',
  shard: 'https://www.theviewfromtheshard.com/',
  borough: 'https://boroughmarket.org.uk/visit-us/',
  eye: 'https://www.londoneye.com/',
  abbey: 'https://www.westminster-abbey.org/visit-us/tickets',
  ww: 'https://hydeparkwinterwonderland.com/tickets-guide/',
  idfm: 'https://www.iledefrance-mobilites.fr/en/tarifs-titre-de-transport-en-commun-2026',
  navigoweek: 'https://www.bonjour-ratp.fr/en/titres-tarifs/forfait-navigo-semaine/',
  tfl: 'https://tfl.gov.uk/fares/how-to-pay-and-where-to-buy-tickets-and-oyster/pay-as-you-go/contactless-and-mobile-pay-as-you-go',
  taxi: 'https://entreprendre.service-public.gouv.fr/actualites/A15396?lang=fr',
  toiletsParis: 'https://paristoilets.vercel.app/',
  toiletsParisArt: 'https://www.sortiraparis.com/en/news/in-paris/articles/326723-where-to-find-toilets-in-paris-the-interactive-map-of-free-public-toilets',
  toiletsLondon: 'https://www.toiletmap.org.uk/',
};

const pages = [];

// ======================= INFO: 개요 =======================
pages.push({key:'overview', tab:'개요', title:'전체 일정 한눈에',
  sub:'고정: 비행기·유로스타·숙소. 시간은 모두 현지 시각 (런던 = 파리 −1시간).',
  banners:[
    ['blue','<b>해 지는 시각</b> 파리 약 16:55 (일출 08:40) · 런던 약 15:52 (일출 08:03). 몽마르트·베르사유·노팅힐 같은 낮 장소는 오전에, 조명·크리스마스 장소는 해진 뒤로 배치했어요.'],
    ['','<b>요일 함정</b> 베르사유 궁전은 <b>월요일 휴관</b> → 12/22(화)에 배치. 루브르는 <b>화요일 휴관</b>. Mille &amp; Un 은 <b>일요일 휴무</b> → 12/17(목). Le Grenier à Pain Abbesses 는 <b>화요일 휴무</b> → 12/21(월).'],
    ['red','아시안 식당(팔도, 삼부자, le kok, 런던 Koya/OKAN 등)은 동선에서 뺐어요. 아래 식당은 모두 프렌치/유럽식이고, 이미 저장해둔 곳이 있으면 그것부터 넣었어요.'],
    ['blue','<b>12/14 업데이트</b> 선아가 새로 정리한 구글맵 리스트(유럽여행, 28곳)를 거의 전부 동선에 넣었어요. 그래서 하루하루가 빡빡해요. 피곤하면 점선(선택) 카드부터 빼면 돼요.'],
  ],
  html: `
<table class="cmp">
<tr><th>날짜</th><th>숙소</th><th>고정 일정</th><th>핵심 동선</th></tr>
<tr><td>12/17 (목)</td><td>Pullman Montparnasse</td><td>학회 세션 09:00–10:30 · CDG 10:00 도착</td><td>몽파르나스 점심 → Mille &amp; Un → 봉마르셰 → Gosselin → Rue Cler → 에펠탑 노을 → 비르아켐 다리 → 트로카데로 반짝임</td></tr>
<tr><td>12/18 (금)</td><td>Leman Locke Aldgate (런던)*</td><td>유로스타 파리북역 09:12 → 런던 10:30</td><td>런던탑 → 타워브리지 → 버러마켓 → 런던브리지 크리스마스 → 더 샤드 야경 → Flat Iron 저녁</td></tr>
<tr><td>12/19 (토)</td><td>Leman Locke Aldgate*</td><td>—</td><td>노팅힐 → Cheeky Scone → Anna + Nina · 메릴본 점심 → 뉴 본드 스트리트 → 포트넘 → 리젠트 · 리버티 → 소호 · Bertaux → 코벤트 가든 저녁 → 빅벤 · 런던아이 야경</td></tr>
<tr><td>12/20 (일)</td><td>Citadines Opéra</td><td>유로스타 런던 12:01 → 파리 15:29</td><td>16시부터: 라파예트 트리 → 오페라 → Zara Home → 방돔·리츠 → 샤넬 두 곳 → Bouillon République</td></tr>
<tr><td>12/21 (월)</td><td>Citadines Opéra</td><td>—</td><td>Leonie 아침 → 몽마르트(오전) → Le Poulbot → 바게트 → Momus 커피 → Café Marly → 오텔 드 라 마린 → 알렉상드르 3세 다리 노을 → Dior → 샹젤리제 저녁 → 개선문 야경 → <b>튈르리 크리스마스 마켓(밤)</b></td></tr>
<tr><td>12/22 (화)</td><td>Citadines Opéra</td><td>—</td><td>마레 오전(Brigat' · 보주 광장 · Merci) → 베르사유 정원 → 궁전(14:30 입장) → 18:15 귀가 → Brasserie Dubillot 저녁</td></tr>
<tr><td>12/23 (수)</td><td>Citadines Opéra</td><td>—</td><td>Tapisserie → Utopie → Crêperie Gigi → Cuvée Noire 커피 → 가르니에 내부 → <b>샤넬(Cambon · Faubourg)</b> → 프랭탕 → XiaoLongKan 훠궈 18:30 → Stohrer · Monocle</td></tr>
<tr><td>12/24 (목)</td><td>—</td><td>CDG 10:10 출발</td><td>06:30 호텔 출발 (택시 정액 €56)</td></tr>
</table>
<p class="sub">* 런던 숙소는 시트의 "1일차 레만 로크 알드게이트" 기준이에요. 다른 곳이면 알려주세요, 동선 다시 맞출게요.</p>
<div class="btns"><a class="g" target="_blank" rel="noopener" href="${LINKS.savedList}">우리 구글맵 저장목록</a><a target="_blank" rel="noopener" href="${LINKS.sheet}">원본 구글시트</a></div>
<h3 style="margin-top:18px">지도 사용법</h3>
<ul class="sub">
<li>위 날짜 탭 → 왼쪽(모바일은 위) 지도에 번호 핀. 핀이나 오른쪽 카드를 누르면 세부 내용이 열리고 지도가 그 위치로 이동해요.</li>
<li>카드마다 <b>구글맵</b>(장소 열기), <b>대중교통 길찾기</b>(현재 위치 → 그곳), <b>Uber</b> 버튼이 있어요. 카드 사이 회색 줄은 "앞 장소 → 다음 장소" 이동 방법과 경로 버튼.</li>
<li>지도 아래 <b>구글맵에서 오늘 동선 열기</b>를 누르면 그 날 경유지가 한 번에 구글맵으로 넘어가요 (최대 9곳).</li>
<li>체크박스·메모는 <b>이 폰/브라우저에만</b> 저장돼요. 둘이 각자 폰에서 따로 체크하게 돼요.</li>
</ul>`
});

// ======================= DAY 12/17 =======================
pages.push({key:'d17', md:1217, tab:'12/17 목', city:'파리', title:'12/17 (목) 파리 첫날 · 몽파르나스 → 에펠탑',
  sub:'숙소: Pullman Paris Montparnasse · 오후부터 자유 · 다음 날 아침 유로스타라 일찍 마무리',
  banners:[['','CDG 10:00 도착 → 입국심사 30–60분 → <b>택시 정액 €65</b> (CDG ↔ 센강 남쪽 Left Bank, 2026 고시). 약 45–60분. RER B 로 오면 Denfert-Rochereau 또는 Port-Royal 하차 후 10분 (공항 티켓 별도 요금).']],
  stops:[
    P('Pullman Paris Montparnasse', {id:'1', kind:'hotel', time:'11:30–12:15', name:'Pullman Paris Montparnasse (합류)', one:'학회 끝(10:30) · 공항에서 도착 · 짐 맡기기',
      do:['체크인 전이면 프런트에 짐 보관','내일 아침 유로스타 → 오늘 밤 짐 미리 싸두기'], lat:48.8384551, lng:2.320393}),
    P('La Coupole Paris', {id:'2', kind:'food', time:'12:30–13:45', name:'La Coupole (점심)', one:'1927년 아르데코 브라세리, 호텔에서 걸어서 5분',
      move:'도보 5분',
      do:['추천: 어니언 수프, 스테이크 타르타르, 겨울 제철 굴(Plateau de fruits de mer)','점심 세트 메뉴가 있으면 그게 가성비'],
      price:'1인 €30–50 정도', hours:'점심·저녁 연중 영업 (구글맵에서 당일 확인)', wc:'있음'}),
    P('Mille et Un boulangerie Paris flan', {id:'3', kind:'dessert', time:'14:00–14:30', name:'Mille & Un (플랑)', one:'시트의 "Flan?" 집. <b>일요일 휴무</b>라 오늘이 기회', lat:48.8486637, lng:2.3254873,
      move:'도보 12분 (Bd Raspail → Rue Saint-Placide)', addr:'32 Rue Saint-Placide, 75006',
      do:['플랑(flan pâtissier)이 시그니처, 몽블랑·밀푀유도 인기','테이크아웃해서 봉마르셰 가며 먹기'], hours:'월–토 07:30–19:30, 일 휴무 (구글맵)'}),
    P('Le Bon Marché Rive Gauche', {id:'4', kind:'shop', time:'14:40–15:25', name:'Le Bon Marché (크리스마스 장식)', one:'파리에서 가장 오래된 백화점, 연말 장식 + 식품관',
      move:'도보 5분',
      do:['본관 크리스마스 데코 구경','옆 건물 <b>La Grande Épicerie</b> 식품관: 잼·초콜릿·소금 등 선물용 쇼핑','€100 넘게 사면 택스리펀(여권 지참)'], wc:'있음 (백화점 화장실, 오늘 동선의 마지막 확실한 화장실)'}),
    P('Gosselin', {id:'5', kind:'dessert', time:'15:40–15:55', name:'Gosselin (빵집)', one:'선아 리스트. 생제르맹 대로의 동네 빵집. 목 07:00–20:00, 일요일 휴무 (구글맵)',
      move:'Rue du Bac 따라 북쪽으로 도보 15분 (오는 길 13번지에 12/22 저녁 Les Antiquaires)', do:['크루아상·바게트 하나 사서 Rue Cler까지 걸으며']}),
    P('Rue Cler Paris', {id:'6', kind:'sight', time:'16:10–16:30', name:'Rue Cler 산책', one:'7구 시장 거리. 치즈·빵·꽃집, 파리 동네 분위기',
      move:'도보 17분 (앵발리드 앞 지나서), 또는 Uber 7분',
      do:['Café du Marché(38번지)에서 뱅쇼/커피 한 잔','Fromagerie에서 치즈 조금'], extra:true}),
    P('Champ de Mars Paris', {id:'7', kind:'sight', time:'16:35–17:05', name:'샹드마르스 → 에펠탑 노을', one:'해 지는 시각 16:55 전후. 에펠 아래까지 걸어가기',
      move:'도보 8분',
      do:['샹드마르스 잔디 끝에서 정면샷','에펠탑 올라가려면 공식 사이트 시간 예약 (겨울 대기 김, 이번 일정에선 선택)'],
      links:[A('에펠탑 공식', LINKS.eiffel)]}),
    P('Pont de Bir-Hakeim', {id:'8', kind:'sight', time:'17:15–17:35', name:'비르아켐 다리 (에펠 야경 사진)', one:'선아 리스트. 2층 철교, 영화 인셉션 촬영지. 아치 사이로 불 켜진 에펠탑',
      move:'에펠탑 아래 지나 센강 따라 도보 10분', do:['다리 가운데 기둥 쪽에서 에펠 정면샷','에펠탑 자체도 선아 리스트 ✔']}),
    P('Place du Trocadéro', {id:'9', kind:'sight', time:'17:45–18:10', name:'트로카데로 · 에펠 반짝임 18:00', one:'해 진 뒤 매 정시 5분간 반짝임. 계단 위 전망대',
      move:'강 북쪽 Av. de New York 따라 도보 12분',
      do:['18:00 정각 반짝임 보고 바로 이동','소매치기·팔찌 강매 주의 (특히 계단 위)']}),
    P('Crêperie Josselin', {id:'10', kind:'food', time:'18:45–20:00', name:'크레프 저녁 (몽파르나스 크레프 거리)', one:'Rue du Montparnasse 는 브르타뉴 크레프집 골목. 호텔 바로 옆',
      lat:48.8416679, lng:2.3254674, move:'Metro 6 Trocadéro → Edgar Quinet (환승 없음, 약 20분)',
      do:['La Crêperie de Josselin: 갈레트(메밀) + 시드르(사과주)','영업일·대기 줄은 구글맵에서 확인, 옆 크레프집도 많음'], price:'1인 €20–30'}),
  ],
  todo:['각자 여권 + 미국 재입국 서류 원본 소지 확인','봉마르셰에서 사면 여권 챙기기 (택스리펀)','내일 06:45 출발 → 오늘 밤 짐 다 싸기','유로스타 앱에 티켓 2장 들어 있는지 확인']
});

// ======================= DAY 12/18 =======================
pages.push({key:'d18', md:1218, tab:'12/18 금', city:'런던', title:'12/18 (금) 유로스타 → 런던 동쪽 · 템스강',
  sub:'숙소: Leman Locke Aldgate (시트 기준) · 런던 해 지는 시각 15:52',
  banners:[['red','<b>유로스타 체크인</b> 공식 권장: 출발 75분 전 도착, 30분 전 게이트 마감. 크리스마스 성수기라 <b>90분 전(07:40) 도착</b> 목표. 영국 입국심사는 파리 북역에서 출발 전에 해요 (ETA 필요). 런던 도착 후 심사 없음.'],
           ['blue','시트엔 "탑승수속 2시간"이라 적혀 있는데, 유로스타 공식 안내는 75분이에요. 2시간까지는 필요 없어요.']],
  stops:[
    P('Pullman Paris Montparnasse', {id:'1', kind:'hotel', time:'06:45', name:'Pullman 체크아웃', one:'조식은 북역에서 or 기차 안 카페칸', lat:48.8384551, lng:2.320393,
      do:['<b>Metro 4</b> Montparnasse-Bienvenüe → Gare du Nord 환승 없이 약 25분 (€2.55/인)','또는 택시/Uber 25–35분, 약 €25–35']}),
    P('Gare du Nord', {id:'2', kind:'move', time:'07:40 도착 · 09:12 출발', name:'파리 북역 (Eurostar)', one:'2층 유로스타 터미널 → 티켓 QR → 보안 → 프랑스 출국 → 영국 입국',
      lat:48.8809706, lng:2.3553, move:'Metro 4 직행 약 25분',
      do:['여권·ETA·티켓 QR 준비','짐: 1인 큰 가방 2 + 기내용 1 (액체 제한 없음)','EU 출국 시 EES(얼굴·지문) 단말기에 들를 수 있음'],
      links:[A('Eurostar 체크인 안내', LINKS.eurostar), A('EES 안내', LINKS.ees)], wc:'터미널 안 있음'}),
    P('St Pancras International', {id:'3', kind:'move', time:'10:30 도착 (런던 시각)', name:'London St Pancras', one:'도착 후 바로 지하철. 시계 1시간 뒤로', lat:51.5310, lng:-0.1260,
      do:['비접촉 카드나 폰(애플페이)으로 바로 탭인. <b>둘이 각자 다른 카드/폰</b>으로 찍어야 함','King\'s Cross St Pancras → <b>Hammersmith &amp; City 선</b> → Aldgate East (약 20분)']}),
    P('Leman Locke Aldgate', {id:'4', kind:'hotel', time:'11:15', name:'Leman Locke Aldgate (짐 맡기기)', one:'체크인 안 되면 짐만 맡기고 바로 출발', move:'Tube 약 25분'}),
    P('Tower of London', {id:'5', kind:'sight', time:'11:45–14:00', name:'런던탑 (Crown Jewels)', one:'왕관 보석 먼저 보고(줄 짧을 때), 비피터 투어 시간 맞으면 합류',
      move:'도보 10분', do:['온라인 예매하면 조금 더 저렴','겨울엔 16:30 전후 마감 (공식에서 날짜별 확인)'],
      price:'성인 약 £35 (예매가 기준 확인)', links:[A('운영시간', LINKS.tower)], wc:'안에 있음'}),
    P('Tower Bridge', {id:'6', kind:'sight', time:'14:00–14:30', name:'타워브리지 건너기', one:'다리 위는 무료. 유리 바닥 전시는 유료(선택)', move:'도보 5분',
      links:[A('Tower Bridge 전시', LINKS.towerbridge)]}),
    P('Borough Market', {id:'7', kind:'food', time:'14:45–15:45', name:'버러 마켓 (늦은 점심)', one:'시트 원래 계획대로. 금요일은 풀 마켓, 17:00 전후 닫아요',
      move:'템스 남쪽 강변길 도보 15분',
      do:['필수 코스: <b>Bread Ahead 도넛</b>, <b>Turnips 버섯 리조또</b>, 마켓 앞 <b>Monmouth Coffee</b>','Kappacasein 라클렛/치즈 토스트, 굴, 빠에야도','현금보다 카드 위주'], links:[A('운영시간', LINKS.borough)], wc:'마켓 안 공용 화장실 있음'}),
    P('London Bridge City Christmas', {id:'8', kind:'sight', time:'15:45–16:30', name:'런던브리지 크리스마스 마켓', one:'강변 Hay\'s Galleria 일대. 해 지는 시간(15:52)과 겹쳐 조명 켜질 때', move:'도보 5분'}),
    P('The View from The Shard', {id:'9', kind:'sight', time:'16:30–17:30', name:'더 샤드 전망대', one:'야경 시간대 예약. 런던 전체가 불 켜지는 때',
      move:'도보 5분', price:'약 £30–40, 날짜·시간대별 상이', links:[A('예약', LINKS.shard)]}),
    P('Flat Iron London Bridge', {id:'10', kind:'food', time:'17:45–19:15', name:'Flat Iron (스테이크 저녁)', one:'선아 리스트. 플랫아이언 스테이크 한 가지가 메인인 가성비 스테이크집. 금 12:00–23:30 (구글맵)',
      move:'샤드에서 도보 7분', do:['스테이크 + 사이드(감자·크림 시금치), 디저트로 솔티드 캐러멜 아이스크림','예약 안 받는 지점이 많아 이른 저녁이 편해요'], price:'1인 £20–30'}),
    P('Padella Borough Market', {id:'10b', kind:'food', time:'대안', name:'Padella (생면 파스타)', one:'이전 계획. 다음 날 점심도 파스타(Bancone)라 대안으로 내림', alt:true}),
    P('Leman Locke Aldgate', {id:'11', kind:'hotel', time:'20:00', name:'숙소 복귀', one:'불 켜진 타워브리지 건너 걸어가면 약 25분 (야경 덤), 피곤하면 Uber',
      move:'도보 25분 또는 Uber 10분'}),
  ],
  todo:['영국 ETA 승인 메일 2명 다 확인','런던탑 티켓 예매','버러 마켓: 도넛·버섯 리조또·몬머스 커피','더 샤드 야경 시간대 예약','폰/카드 비접촉 결제 해외수수료 확인 (둘이 각자 다른 카드로 탭)']
});

// ======================= DAY 12/19 =======================
pages.push({key:'d19', md:1219, tab:'12/19 토', city:'런던', title:'12/19 (토) 노팅힐 → 메릴본 → 본드 스트리트 → 소호 → 코벤트 가든 → 빅벤 · 런던아이 야경',
  sub:'12/19 아침에 다시 짠 동선 · 런던 해 지는 시각 15:52 · 쉬는 시간 2번 (☕ 표시)',
  banners:[['','<b>큰 동선</b> 노팅힐(09:30) → Anna + Nina(메릴본) → 뉴 본드 스트리트 → 포트넘 · 리젠트 · 리버티 · 소호 · Stüssy → 코벤트 가든 → 빅벤 → 강 건너 런던아이 야경. <b>스콘은 두 번</b>: 아침 Cheeky Scone(노팅힐), 오후 Maison Bertaux(소호).'],
           ['blue','<b>날씨</b> 하루 종일 약한 비가 오락가락하고 저녁(19시 이후)에 조금 더 와요. 우산 챙기기. 오후 일정은 거의 다 실내·아케이드라 괜찮아요. 윈터 원더랜드는 비 때문에 선택으로 내렸어요.']],
  stops:[
    P('Leman Locke Aldgate', {id:'1', kind:'hotel', time:'08:55', name:'숙소 출발', one:'Aldgate 역(도보 7분) → <b>Circle 선</b> 직행 Notting Hill Gate (약 30분)'}),
    P('Portobello Road Market', {id:'2', kind:'sight', time:'09:30–10:15', name:'포토벨로 로드 마켓', one:'토요일이 가장 큰 날. 파스텔톤 집 + 골동품 시장', move:'Tube Circle 선 약 30분',
      do:['Westbourne Grove 아래쪽 골동품 구간 → 과일·빵 노점','소매치기 주의']}),
    P('The Notting Hill Bookshop', {id:'3', kind:'shop', time:'10:15–10:35', name:'노팅힐 서점', one:'영화 노팅힐의 그 서점 (Blenheim Crescent)', move:'도보 5분'}),
    P('Cheeky Scone Notting Hill', {id:'4', kind:'dessert', time:'10:45–11:20', name:'☕ Cheeky Scone (스콘 · 휴식 1)', one:'노팅힐 스콘 전문점. 매일 굽는 스콘 + 클로티드 크림·잼 "크림 티". 토 08:30–17:30 (구글맵)',
      move:'Pembridge Rd 따라 도보 10분 (Notting Hill Gate 역 바로 옆)', do:['크림 티(스콘 2 + 차)로 아침 겸 휴식','다 먹고 바로 옆 역에서 Central 선'], price:'1인 약 £8–12'}),
    P('Anna + Nina London', {id:'5', kind:'shop', time:'11:45–12:15', name:'Anna + Nina (Chiltern St)', one:'암스테르담 주얼리·리빙 소품 숍. 토 10:30–18:00 (구글맵)',
      move:'<b>Central 선</b> Notting Hill Gate → Bond Street (4정거장 약 10분) + 북쪽 도보 12분, 또는 Baker Street 쪽에서 도보 5분'}),
    P('Daunt Books Marylebone', {id:'6', kind:'shop', time:'12:15–12:45', name:'메릴본 하이 스트리트 · Daunt Books', one:'초록 창틀의 에드워드 시대 서점 (긴 천창 서가). 주변 메릴본 골목 구경. 토 09:00–19:30',
      move:'도보 5분', do:['Daunt 에코백이 기념품으로 인기','Chiltern St · Marylebone High St 부티크 구경']}),
    P('Fischers Marylebone', {id:'7', kind:'food', time:'12:45–13:50', name:'Fischer\'s (점심)', one:'메릴본 하이 스트리트의 빈(Vienna)식 카페 레스토랑. 토 09:00–22:00 (구글맵)',
      move:'도보 2분', do:['비너 슈니첼, 굴라시','디저트로 애플 슈트루델'], price:'1인 £30–45', wc:'있음'}),
    P('Cartier New Bond Street', {id:'8', kind:'shop', time:'14:10–14:50', name:'뉴 본드 스트리트 (까르띠에 리본)', one:'명품 거리. 까르띠에 외관 리본 장식이 크리스마스 명소',
      move:'Marylebone Lane → St Christopher\'s Place → Bond St 따라 남쪽 도보 15분'}),
    P('Fortnum & Mason', {id:'9', kind:'shop', time:'14:55–15:35', name:'Fortnum &amp; Mason', one:'선아 리스트. 1707년 피카딜리 식료품 백화점. 크리스마스 쇼윈도 + 홍차·비스킷·잼 선물. 토 09:00–22:00',
      move:'Old Bond St 따라 도보 8분', do:['청록색 틴 홍차, 크리스마스 햄퍼 구경','건너편 로열 아케이드 안 Charbonnel et Walker(왕실 초콜릿)'], wc:'있음'}),
    P('Regent Street London', {id:'10', kind:'sight', time:'15:40–16:15', name:'리젠트 스트리트 천사 조명 + 리버티', one:'해 지는 15:52 무렵 조명이 켜져요. 피카딜리 서커스에서 북쪽으로 → Liberty 백화점(튜더 양식) 크리스마스 숍',
      move:'피카딜리 서커스 경유 도보 8분'}),
    P('Stüssy London Soho', {id:'11', kind:'shop', time:'16:25–16:45', name:'카나비 스트리트 → Stüssy 소호', one:'리버티 뒤 카나비 스트리트 조명 지나서', move:'도보 8분'}),
    P('Maison Bertaux', {id:'12', kind:'dessert', time:'16:50–17:25', name:'☕ Maison Bertaux (스콘 · 휴식 2)', one:'1871년 소호 파티세리. 2층 티룸에서 쉬어가기. 토 09:30–<b>18:00</b> (구글맵)',
      move:'도보 5분', do:['스콘 + 클로티드 크림, 또는 에클레어','배부르면 차만']}),
    P('Covent Garden Market', {id:'13', kind:'sight', time:'17:40–18:40', name:'코벤트 가든', one:'대형 트리, 마켓 홀 장식, 거리 공연', move:'소호 → Seven Dials 경유 도보 12분', wc:'마켓 지하 화장실'}),
    P('Bancone Covent Garden', {id:'14', kind:'food', time:'18:45–19:55', name:'Bancone (저녁)', one:'저장목록에 있던 생면 파스타집. 토 11:30–22:30 (구글맵)', move:'도보 7분',
      do:['실크 손수건 파스타(버터·꿀)','토요일 저녁이라 <b>예약 필수</b>']}),
    P('Big Ben', {id:'15', kind:'sight', time:'20:10–20:30', name:'빅벤 · 국회의사당 (야경)', one:'트라팔가 광장 트리 → Whitehall 따라 걸어 내려가기',
      move:'트라팔가 광장 경유 도보 15분'}),
    P('Westminster Bridge', {id:'16', kind:'sight', time:'20:30–20:50', name:'웨스트민스터 브리지에서 런던아이 야경', one:'타지 않고 멀리서 보기. 다리 위에서 빅벤 + 런던아이를 한 컷에',
      move:'도보 3분', do:['강 건너 남쪽 끝에서 돌아보면 국회의사당 전경']}),
    P('Leman Locke Aldgate', {id:'17', kind:'hotel', time:'21:20', name:'숙소 복귀', one:'<b>District 선</b> Westminster → Aldgate East 환승 없음 (약 20분) + 도보 5분',
      move:'Tube 약 25분'}),
    P('London Eye', {id:'x1', kind:'sight', time:'선택', name:'런던아이 (타기)', one:'예약해둔 게 있으면 20:30 전후로. 아니면 멀리서만', alt:true, links:[A('예약', LINKS.eye)]}),
    P('Hyde Park Winter Wonderland', {id:'x2', kind:'sight', time:'선택', name:'윈터 원더랜드', one:'비 때문에 선택으로 내림. 가려면 저녁 대신 18:00–21:00 (티켓 필수, 22:00 마감)', alt:true, links:[A('티켓 안내', LINKS.ww)]}),
  ],
  todo:['Bancone 18:45 예약','우산','Cheeky Scone은 앉을 자리 적을 수 있음 → 줄 길면 테이크아웃 후 Bertaux에서 한 번 더']
});

// ======================= DAY 12/20 =======================
pages.push({key:'d20', md:1220, tab:'12/20 일', city:'런던→파리', title:'12/20 (일) 유로스타 복귀 → 오페라 일대 저녁',
  sub:'숙소: Citadines Opéra Paris (18 Rue Favart) · 오늘부터 4박 · 파리 자유시간 16:00부터',
  banners:[['red','<b>유로스타 런던 12:01 출발</b> → St Pancras 10:30–10:45 도착 목표 (75–90분 전). 프랑스(쉥겐) 입국심사가 런던 출발 전에 있어요. EES 얼굴/지문 등록 단말기를 지날 수 있으니 여유 있게.'],
           ['','일요일 아침 시간이 남으면: 숙소에서 북쪽 20분 <b>Columbia Road Flower Market</b>(일요일 08:00–15:00, 12월엔 크리스마스 트리·리스). 체크아웃 시간과 겹치면 생략.']],
  stops:[
    P('Columbia Road Flower Market', {id:'0', kind:'sight', time:'08:30–09:30', name:'Columbia Road 꽃시장 (선택)', one:'일요일만 열리는 꽃시장', alt:true}),
    P('Leman Locke Aldgate', {id:'1', kind:'hotel', time:'09:45', name:'체크아웃', one:'Aldgate East → Hammersmith &amp; City 선 → King\'s Cross St Pancras (약 20분) · Uber 20–30분'}),
    P('St Pancras International', {id:'2', kind:'move', time:'10:30 도착 · 12:01 출발', name:'St Pancras (Eurostar)', one:'영국 출국은 심사 없음 → 프랑스 입국심사', lat:51.5310, lng:-0.1260,
      move:'Tube 약 20분', links:[A('Eurostar 체크인', LINKS.eurostar), A('EES 안내', LINKS.ees)], wc:'터미널 안 있음'}),
    P('Gare du Nord', {id:'3', kind:'move', time:'15:29 도착', name:'파리 북역', one:'짐 많으면 택시(10–15분, €15–20)가 편해요', lat:48.8809706, lng:2.3553,
      do:['지하철이면: Metro 4 → Strasbourg-Saint-Denis 환승 8·9 → Richelieu-Drouot (약 20분)','<b>Navigo 주간권</b> 살 거면 북역 창구에서 (사진 1장 필요, 월–일 유효) → 개요 탭 교통 참고']}),
    P('Citadines Opéra Paris', {id:'4', kind:'hotel', time:'16:00–16:30', name:'Citadines Opéra (체크인)', one:'18 Rue Favart, 2구. Richelieu-Drouot 역 2분', lat:48.8713615, lng:2.3383027,
      do:['로비에서 오늘 동선: 전부 도보 15분 이내']}),
    P('Galeries Lafayette Haussmann', {id:'5', kind:'shop', time:'16:40–17:45', name:'갤러리 라파예트 (돔 트리 + 루프탑)', one:'선아 리스트. 유리 돔 아래 대형 트리, 쇼윈도. 무료 루프탑에서 오페라·에펠 야경',
      move:'도보 10분', do:['일요일 영업시간 짧을 수 있어요 (구글맵 확인)','루프탑 겨울 운영시간은 날씨 따라 변동'], wc:'있음'}),
    P('Palais Garnier', {id:'6', kind:'sight', time:'17:50–18:00', name:'오페라 가르니에 (외관 야경)', one:'선아 리스트. 내부 관람은 12/23 낮에', move:'도보 3분'}),
    P('ZARA HOME Madeleine', {id:'7', kind:'shop', time:'18:05–18:25', name:'Zara Home (마들렌)', one:'선아 리스트. 리빙 소품. 일요일 영업 여부는 구글맵에서 당일 확인', move:'Bd des Capucines 따라 도보 6분', alt:true}),
    P('Place Vendôme', {id:'8', kind:'sight', time:'18:30–18:50', name:'방돔 광장', one:'선아 리스트. 광장 크리스마스 트리 + 주얼리 메종 장식',
      move:'Rue de la Paix 또는 Rue Saint-Honoré 따라 도보 7분'}),
    P('Ritz Paris', {id:'9', kind:'sight', time:'18:50–19:00', name:'리츠 파리', one:'선아 리스트. 방돔 광장 15번지. 외관·입구 장식 (Bar Hemingway는 드레스코드·대기 있음)', move:'광장 안'}),
    P('Chanel 31 rue Cambon Paris', {id:'10', kind:'shop', time:'19:00–19:10', name:'샤넬 본점 31 Rue Cambon', one:'코코 샤넬 아파트가 있는 본점 쇼윈도', move:'리츠 뒷문 쪽 도보 3분'}),
    P('Chanel Faubourg Saint-Honoré', {id:'11', kind:'shop', time:'19:15–19:25', name:'샤넬 Faubourg Saint-Honoré', one:'선아 리스트의 샤넬 (21 Rue du Faubourg Saint-Honoré). 명품 거리 크리스마스 조명',
      move:'Rue Saint-Honoré 따라 서쪽 도보 6분', do:['일요일이라 매장은 닫았을 수 있어요 → 쇼윈도·거리 조명 위주']}),
    P('Bouillon République', {id:'12', kind:'food', time:'19:50–21:15', name:'Bouillon République (저녁)', one:'선아 리스트. 싸고 클래식한 프렌치 "부이용". 11:30 오픈, 매일 영업 (구글맵 확인 필요)',
      move:'Metro 8 Concorde/Madeleine → République (환승 없음, 약 15분)',
      do:['에스카르고, 어니언 수프, 뵈프 부르기뇽, 프로피트롤','예약 버튼 있음 (Find a table) → 미리 잡으면 줄 안 섬'], price:'1인 €20–30', wc:'있음'}),
    P('Citadines Opéra Paris', {id:'13', kind:'hotel', time:'21:35', name:'숙소 복귀', one:'Metro 8 또는 9 République → Richelieu-Drouot 환승 없음 (약 10분)', lat:48.8713615, lng:2.3383027}),
    P('Bouillon Chartier Grands Boulevards', {id:'12b', kind:'food', time:'대안', name:'Bouillon Chartier', one:'이전 계획. 숙소 5분 거리라 피곤하면 여기로', alt:true}),
  ],
  todo:['유로스타 런던→파리 티켓 확인','Bouillon République 19:45 예약 (선택)','Citadines 체크인 시간·키 수령 방법 확인 (늦으면 연락)','Navigo 주간권 살지 결정 (사진 준비)','베르사유 가이드 투어 예약·미팅 장소 확인']
});

// ======================= DAY 12/21 =======================
pages.push({key:'d21', md:1221, tab:'12/21 월', city:'파리', title:'12/21 (월) 몽마르트(오전) → 콩코르드 → 샹젤리제 → 개선문 → 튈르리 크리스마스 마켓(밤)',
  sub:'월요일: 베르사유·오르세 휴관이라 시내 데이. 루브르는 월요일 열어요 (선택).',
  banners:[['','몽마르트는 해 있을 때(오전). 해 진 뒤엔 서쪽(몽테뉴·샹젤리제·개선문)을 돌고, <b>마지막에 튈르리 크리스마스 마켓을 밤 조명으로</b>. 개선문에서 Metro 1 한 번이면 마켓 입구 (약 10분).'],
           ['blue','튈르리 마켓은 매일 11:00–23:30 경 (출처마다 23:30/23:45로 다름). 21시 도착이면 1시간 반 정도 여유.']],
  stops:[
    P('Leonie', {id:'1', kind:'dessert', time:'08:30–09:10', name:'Leonie (빵집 아침)', one:'선아 리스트. 사크레쾨르 아래 트뤼덴 거리 빵집. 월 07:00–20:30 (구글맵)',
      move:'숙소 → Le Peletier 역 도보 5분 → <b>Metro 7</b> Cadet (2정거장) + 도보 8분, 또는 Uber 10분',
      do:['크루아상·팽오쇼콜라 + 커피로 아침','Anvers 역까지 도보 3분 → 사크레쾨르']}),
    P('Basilique du Sacré-Cœur de Montmartre', {id:'2', kind:'sight', time:'09:20–10:05', name:'사크레쾨르 대성당', one:'무료. 계단 위 파리 전경. 오전이라 덜 붐빔',
      move:'도보 5분 + 푸니쿨라(지하철 티켓) 또는 계단',
      do:['입구 앞 실팔찌 강매 무시하고 지나가기']}),
    P('Place du Tertre', {id:'3', kind:'sight', time:'10:05–11:15', name:'테르트르 광장 · 몽마르트 골목', one:'화가 광장 → Rue de l\'Abreuvoir → La Maison Rose 사진 → 사랑해 벽(Abbesses)', move:'도보 3분'}),
    P('Le Poulbot', {id:'4', kind:'food', time:'11:45–12:50', name:'Le Poulbot (점심)', one:'테르트르 광장 바로 옆 골목(3 Rue Poulbot)의 작은 프렌치 비스트로. 구글 4.7 (리뷰 8,800+), 12:00 오픈',
      move:'도보 2분', do:['인기 많고 좁음 → 예약 권장, 못 하면 12:00 오픈 맞춰 도착','프렌치 클래식 메뉴 (그날 메뉴판 확인)'], hours:'매일 12:00–22:00 (구글맵)'}),
    P('Le Consulat Montmartre', {id:'4b', kind:'food', time:'대안', name:'Le Consulat', one:'이전 계획. Le Poulbot 자리 없으면 도보 2분 거리 대안. 매일 12:00–22:00', alt:true}),
    P('Le Grenier à Pain Abbesses', {id:'5', kind:'dessert', time:'12:55–13:05', name:'Le Grenier à Pain (바게트 트라디시옹)', one:'"바게트는 트라디시옹" 미션. 파리 바게트 대회 수상 경력. <b>화요일 휴무</b>',
      move:'도보 8분', do:['Baguette Tradition 하나 사서 뜯으며 걷기'], hours:'수–월 07:00–19:30, 화 휴무 (구글맵)'}),
    P('Momus', {id:'6', kind:'dessert', time:'13:15–13:40', name:'Momus (에스프레소 바)', one:'선아 리스트. 마르티르 거리 작은 커피바. 월 10:00–19:00, <b>화요일 휴무</b> (구글맵)',
      move:'Rue des Martyrs 따라 내리막 도보 8분 (빵집·식료품점 많은 거리)', do:['식후 커피','바로 아래 Notre-Dame-de-Lorette 역 = Metro 12 → Concorde 직행']}),
    P('Le Café Marly Paris', {id:'7', kind:'dessert', time:'14:05–14:35', name:'Le Café Marly (루브르 피라미드 뷰)', one:'저장목록의 파리 카페. 루브르 회랑 테라스, 유리 피라미드 바로 앞. 커피 대신 피라미드 사진만 찍고 지나가도 OK',
      lat:48.8616689, lng:2.3359927, move:'Metro 12 Notre-Dame-de-Lorette → Concorde (환승 없음 8분) + 튈르리 정원 가로질러 도보 12분 (낮의 마켓 분위기 슬쩍 보기)', hours:'매일 08:30–02:00 (구글맵)'}),
    P('Hôtel de la Marine', {id:'8', kind:'sight', time:'14:55–16:15', name:'오텔 드 라 마린 (콩코르드 광장)', one:'선아 리스트. 18세기 왕실 가구 관리청 건물. 화려한 살롱 + 로지아에서 콩코르드 광장 전망. 월 10:30–19:00 (구글맵)',
      move:'튈르리 정원 따라 서쪽 도보 15분', do:['한국어 포함 오디오가이드(Confidence) 있음','시간 예약하면 줄 안 섬'], links:[A('예약', 'https://www.hotel-de-la-marine.paris/en')], price:'약 €13–17'}),
    P('Musée du Louvre', {id:'8b', kind:'sight', time:'대안', name:'루브르 박물관 (대안)', one:'월요일 개관. 루브르를 꼭 보고 싶으면 오텔 드 라 마린 대신 14:30–16:15. 시간 예약 필수',
      lat:48.860611, lng:2.337644, alt:true, wiki:['루브르 박물관','Louvre'], links:[A('루브르 예약', LINKS.louvre)]}),
    P('Pont Alexandre III', {id:'9', kind:'sight', time:'16:30–16:55', name:'알렉상드르 3세 다리 (노을)', one:'파리에서 가장 화려한 다리 + 에펠탑 뷰. 16:55 노을',
      move:'콩코르드 광장 → 강변 따라 도보 12분'}),
    P('Dior 30 Avenue Montaigne Paris', {id:'10', kind:'shop', time:'17:10–17:45', name:'Dior 30 Montaigne (조명 파사드)', one:'선아 리스트. 몽테뉴 거리 크리스마스 조명 + 디올 본점 외관', lat:48.866847, lng:2.3063837,
      move:'도보 10분'}),
    P('Le Relais de l\'Entrecôte Marbeuf', {id:'11', kind:'food', time:'18:30–19:40', name:'Le Relais de l\'Entrecôte (저녁)', one:'메뉴 하나: 샐러드 + 비밀 소스 스테이크 + 감자튀김 (리필). 예약 불가, 18:30 오픈 맞춰 가기',
      move:'샹젤리제 조명 걸으며 도보 10분', price:'1인 €35 정도', hours:'점심 12:00–14:30, 저녁 18:30–23:00 (구글맵)'}),
    P('Ladurée Champs-Élysées', {id:'11b', kind:'dessert', time:'선택', name:'Ladurée 샹젤리제', one:'마카롱 테이크아웃. 08:00–21:30', alt:true}),
    P('The Peninsula Paris', {id:'12', kind:'sight', time:'19:45–20:00', name:'더 페닌슐라 파리 (Winter Gala)', one:'시트의 크리스마스 스팟. 로비·외관 겨울 장식 구경', move:'도보 12분'}),
    P('Arc de Triomphe', {id:'13', kind:'sight', time:'20:05–20:45', name:'개선문 전망대 (야경)', one:'10–3월 11:00–22:30 (마감 45분 전 입장 종료 확인). 샹젤리제 불빛 일직선',
      move:'도보 5분 (지하도로 입장)', links:[A('공식/예매', LINKS.arc)], price:'약 €22'}),
    P('Marché de Noël Tuileries Paris', {id:'14', kind:'sight', time:'21:00–22:30', name:'튈르리 정원 크리스마스 마켓 (밤)', one:'선아 리스트(튈르리 정원). 파리 최대 크리스마스 마켓. 조명 켜진 밤이 제일 예뻐요. 입장 무료, 놀이기구 유료',
      lat:48.8638478, lng:2.3308307, move:'Metro 1 Charles de Gaulle–Étoile → Tuileries (환승 없음, 약 10분)',
      do:['뱅쇼, 라클렛, 츄로스로 디저트','관람차에서 콩코르드·에펠 야경','밤엔 사람 많아요 → 가방 앞으로'], links:[A('파리시 안내', LINKS.tuileries)]}),
    P('Maison Marques Paris', {id:'x1', kind:'dessert', time:'대안', name:'Maison Marques (애플파이)', one:'시트의 애플파이 집. 동선에서 떨어져(17구) 대안으로 내림. 매일 07:00–20:30', alt:true,
      lat:48.8817557, lng:2.3162767, addr:'6 Rue de Lévis, 75017'}),
    P('Citadines Opéra Paris', {id:'15', kind:'hotel', time:'22:45', name:'숙소 복귀', one:'Rue de la Paix 방향 도보 약 18분, 또는 Metro 7 Pyramides → Opéra 한 정거장 + 도보 7분, 또는 Uber', lat:48.8713615, lng:2.3383027}),
  ],
  todo:['Le Poulbot 12:00 점심 예약 (2명)','개선문 야경 시간 예매 (선택, 현장 구매도 가능)','오텔 드 라 마린 15:00 전후 예약 (루브르로 바꾸면 루브르 예약)','오늘 밤 내일 베르사유 투어 미팅 시간·장소 확인']
});

// ======================= DAY 12/22 =======================
pages.push({key:'d22', md:1222, tab:'12/22 화', city:'베르사유', title:'12/22 (화) 마레 오전 → 베르사유 정원 → 궁전(14:30 입장) → 18시대 귀가',
  sub:'화요일: 베르사유 열고(월요일 휴관) 루브르 닫는 날이라 베르사유에 딱 맞아요',
  banners:[['blue','🎧 <a href="versailles/"><b>베르사유 궁전 오디오 가이드와 동선 지도 열기</b></a> (16개, 21분). <b>숙소 와이파이에서 한 번 열어</b> 초록색 "저장 완료"가 뜨면 궁전에서 데이터 없이 들을 수 있어요.'],
           ['','<b>12/21 변경</b>: 베르사유 궁전은 <b>14:30 입장</b>. 오전은 수요일 일정이던 마레(Brigat · 보주 광장 · Merci)를 가져왔고, 정원을 먼저 본 뒤 궁전(오디오가이드, 메인만 약 2시간)을 보고 18:15쯤 숙소로 돌아와요. 점심은 Brigat 빵으로 아점 후 스킵. 노트르담·La Maison de Isabelle은 수요일 대안으로 옮겼어요.'],
           ['blue','교통: 2026년부터 <b>metro-train-RER 티켓 €2.55 한 장</b>으로 베르사유까지 가요 (공항만 예외). Navigo 주간권도 포함.']],
  stops:[
    P('Citadines Opéra Paris', {id:'1', kind:'hotel', time:'09:15', name:'출발', one:'Metro 8 Richelieu-Drouot → Chemin Vert (환승 없이 약 20분). 아침은 Brigat 빵으로', lat:48.8713615, lng:2.3383027, move:'Metro 8로 20분'}),
    P('Brigat patisserie Paris', {id:'2', kind:'dessert', time:'09:40–10:00', name:'Brigat\' (피스타치오 밀푀유)', one:'보주 광장 바로 옆. 팽오쇼콜라·브리오슈도 인기. <b>화장실 없음</b>(리뷰)',
      lat:48.8560543, lng:2.3670498, addr:'6 Rue du Pas de la Mule, 75003', move:'도보 2분 (보주 광장)', hours:'화–금 07:30–20:00 (구글맵)', wc:'없음 → 베르사유 가기 전 해결 (Merci 지하 카페 화장실 있음)'}),
    P('Place des Vosges', {id:'3', kind:'sight', time:'10:00–10:30', name:'보주 광장', one:'파리에서 가장 오래된 광장, 회랑 산책', move:'Bd Beaumarchais 따라 도보 8분'}),
    P('Merci 111 Boulevard Beaumarchais', {ig:'merciparis', id:'4', kind:'shop', time:'10:35–11:05', name:'Merci 편집숍', one:'선아 리스트. 입구 빨간 피아트가 상징. 리빙·문구·향수. 평일 10:30 오픈',
      move:'Metro로 Saint-Michel Notre-Dame까지 (환승은 구글맵)', hours:'월–금 10:30–20:00, 주말 10:00–20:00 (구글맵)', wc:'있음 (지하 카페)'}),
    P('Saint-Michel Notre-Dame RER', {id:'5', kind:'move', time:'11:10', name:'Metro → RER C → Versailles Château Rive Gauche', one:'마레에서 Saint-Michel Notre-Dame까지 지하철 후 RER C 환승 없이 40분. 전체 약 1시간, 구글맵에서 그날 시각표 확인. 역에서 궁전까지 도보 10분', lat:48.8537, lng:2.3446, move:'약 1시간'}),
    P('Château de Versailles gardens', {ig:'jardinsdeversailles', id:'6', kind:'sight', time:'12:15–14:00', name:'정원 (먼저)', one:'분수 정원 → 라토나 분수까지. 대운하는 멀어서 건너뛰어요. 겨울이라 분수쇼 없고 무료. 비 오면 건너뛰고 일찍 점심',
      lat:48.8049, lng:2.1203, do:['트리아농은 가이드 투어 후 시간이 있으면(12:00 개장, 도보 25분) — 보통은 어려워요']}),
    P('Château de Versailles', {id:'7', kind:'sight', time:'14:30–16:45', name:'베르사유 궁전', one:'거울의 방, 왕의 아파트, 왕비의 침실', move:'정원에서 도보 5분 → 입구 줄(보안검색)은 14:10부터',
      do:['<b>한국어 가이드 후보</b> (마이리얼트립, 2026-12-12 확인한 가격·평점. 화요일 12/22 가능 여부와 만나는 시간은 각 상품에서 확인):',
          '① <a target="_blank" rel="noopener" href="https://experiences.myrealtrip.com/products/3434603">[모나미프랑스] 전용차량 반일 <b>오후</b>투어 · 국가공인가이드 내부해설</a> — 50,000원, ★4.7 (후기 513), 5시간 40분, 차량이동, 최소 4명. 입장권은 여행사가 대행 구매(겨울 €25, 궁전·정원·트리아농). 후기 가장 많음',
          '② <a target="_blank" rel="noopener" href="https://experiences.myrealtrip.com/products/3851280">[프라이빗] 베르사유 가이드 투어 (프랑스 공식 한인 해설) · 전용문 입장</a> — 60,000원, ★4.7 (50), 도보이동(현장 미팅). 우리 둘만 → 시간 조율 쉬움',
          '③ <a target="_blank" rel="noopener" href="https://experiences.myrealtrip.com/products/3430545">[반일] VIP Gate 입장 · 궁전 내부 도슨트 (프랑스 공인가이드)</a> — 59,000원, ★4.5 (40)',
          '④ <a target="_blank" rel="noopener" href="https://experiences.myrealtrip.com/products/3851830">공인 가이드와 함께 하는 베르사유 궁전 EXPRESS 투어</a> — 65,000원, ★4.7 (33), 만나는 시간 조율형',
          '⑤ (저렴) <a target="_blank" rel="noopener" href="https://experiences.myrealtrip.com/products/4848468">오픈런 가이드 · 입장 후 자유 일정 · 현장 미팅</a> — 15,000원, ★5.0 (3). 오전 첫 입장 + 짧은 설명 후 자유관람. 후기 적음',
          '(가이드 없이) <a target="_blank" rel="noopener" href="https://experiences.myrealtrip.com/products/6205953">코미꼬 유튜버 한국어 오디오가이드</a> — 36,000원, ★4.9 (28)',
          '프랑스 법상 궁전 일부 방은 가이드 육성 해설이 안 돼서 헤드셋을 쓰는 경우가 많아요',
          '<b>14:30 입장 예약 (14:30~15:00 입장창)</b>: 14:10에 줄 서기. 가이드 투어 만나는 시간이 더 이르면 정원·점심 시간을 줄이기','큰 가방은 보관소 (기내용 크기 이상 반입 불가)'],
      links:[A('🎧 오디오 가이드', 'versailles/'), A('🗺️ 궁전 동선 지도', 'versailles/#map'), A('마이리얼트립 베르사유 전체', 'https://www.myrealtrip.com/search?q=%EB%B2%A0%EB%A5%B4%EC%82%AC%EC%9C%A0%20%EA%B0%80%EC%9D%B4%EB%93%9C'), A('네이버에서 찾기', 'https://search.naver.com/search.naver?query=%EB%B2%A0%EB%A5%B4%EC%82%AC%EC%9C%A0+%ED%95%9C%EA%B5%AD%EC%96%B4+%EA%B0%80%EC%9D%B4%EB%93%9C+%ED%88%AC%EC%96%B4'), A('공식 운영 정보', LINKS.versailles)], wc:'입구 쪽 있음'}),
    P('Gare Versailles', {id:'8', kind:'move', time:'17:00', name:'RER C로 복귀', one:'Saint-Michel 또는 Musée Orsay 방면, 약 40분. 어두워지기 전에 정원을 못 보면 테라스에서만', lat:48.8031, lng:2.1255, move:'RER C 40분 + Metro'}),
    P('Citadines Opéra Paris', {id:'9', kind:'hotel', time:'18:15', name:'숙소 도착 · 휴식', one:'18:45쯤 Dubillot으로 출발. 기차가 밀리면 예약을 19:30으로 미루기', lat:48.8713615, lng:2.3383027}),
    P('Brasserie Dubillot', {ig:'brasseriedubillot', id:'10', kind:'food', time:'19:15–20:45', name:'Brasserie Dubillot (저녁)', one:'선아 리스트. 생드니 거리 인기 브라세리 (★4.7, 리뷰 1.1만). 클래식 프렌치를 착한 가격에', move:'숙소에서 도보 15분 (Metro 8/9 Strasbourg-Saint-Denis)',
      do:['어니언 수프, 스테이크 타르타르, 파리-브레스트(리뷰 키워드)','예약 권장 (lanouvellegarde.com)'], price:'1인 €25–40'}),
    P('Citadines Opéra Paris', {id:'11', kind:'hotel', time:'21:00', name:'숙소 복귀', one:'내일(수)은 18:30 훠궈 저녁이라 오늘은 일찍 쉬기', lat:48.8713615, lng:2.3383027}),
    P('Bouillon Chartier Grands Boulevards', {id:'10b', kind:'food', time:'대안', name:'Bouillon Chartier (저녁)', one:'나가서 먹고 싶을 때. 숙소에서 도보 10분. 예약 안 받고 줄이 길 수 있어요', alt:true}),
  ],
  todo:['숙소 와이파이에서 오디오 가이드 열고 저장 완료 확인, 이어폰 챙기기','14:30 티켓 QR 스크린샷','RER C 시각표·마레→Saint-Michel 환승 구글맵 확인','가볍게 챙길 간식 (궁전 안은 취식 금지)','Brasserie Dubillot 19:15 예약 (lanouvellegarde.com)']
});

// ======================= DAY 12/23 =======================
pages.push({key:'d23', md:1223, tab:'12/23 수', city:'파리', title:'12/23 (수) 디저트 투어 → 점심 → 가르니에 → 샤넬 → 프랭탕 → 훠궈 저녁',
  sub:'파리 마지막 날. 내일 06:30 출발이라 21시 전 복귀 목표',
  banners:[['','<b>동쪽에서 서쪽으로 한 번만 쓸고 가는 동선</b>이에요. 오전 Tapisserie → Utopie → Gigi(동쪽) → Cuvée Noire → 가르니에 → 샤넬 → 프랭탕(서쪽) → 숙소. 아침은 09:30 출발로 여유를 줬어요 (내일 06:30 출발). 노트르담·La Maison de Isabelle은 선택 카드예요.'],
           ['blue','디저트가 많아요. Tapisserie·Brigat\'·Utopie·Stohrer 중 배부르면 사진만 찍거나 테이크아웃해서 숙소에서 먹어도 돼요.']],
  stops:[
    P('Tapisserie patisserie Paris', {ig:'tapisseriepatisserie', id:'1', kind:'dessert', time:'10:00–10:35', name:'Tapisserie (베이비슈 · 타르트)', one:'시트의 "베이비슈? 맛집". 평일 08:30 오픈',
      lat:48.8535421, lng:2.3799766, addr:'65 Rue de Charonne, 75011',
      move:'Utopie까지 Metro/도보 약 15분', hours:'월–금 08:30–19:00 (구글맵)'}),
    P('Boulangerie Utopie', {id:'2', kind:'dessert', time:'10:50–11:10', name:'Boulangerie Utopie', one:'선아 리스트. 오베르캄프 동네 인기 빵집 (★4.4, 리뷰 4천+). 수 07:00–20:00, <b>월요일 휴무</b> (구글맵)',
      move:'Gigi까지 도보 약 8분', do:['검은 참깨 에클레어 등 창작 빵이 유명','테이크아웃 → 저녁 간식']}),
    P('Crêperie Gigi', {id:'3', kind:'food', time:'11:30–12:30', name:'Crêperie Gigi (갈레트 점심)', one:'선아 리스트. 탕플 시장 옆 크레프집 (★4.7). 수 10:00–17:30, <b>월·화 휴무</b> (구글맵)',
      move:'서쪽으로 도보 20~25분 (Cuvée Noire까지)', do:['갈레트(메밀) + 시드르, 디저트 크레프','수요일 10:00부터 영업, 피크 전 도착']}),
    P('Breizh Café Marais Vieille du Temple', {id:'7b', kind:'food', time:'대안', name:'Breizh Café', one:'이전 계획. Gigi 대기가 길면 남쪽 도보 12분. 매일 09:00–23:00', alt:true}),
    P('Cuvée Noire Petits Carreaux', {ig:'cuveenoire', id:'4', kind:'dessert', time:'12:55–13:15', name:'Cuvée Noire (점심 후 커피)', one:'선아 리스트. 프티 카로 거리 스페셜티 커피. 수 08:00–18:00 (구글맵)',
      move:'가르니에까지 도보 15분', do:['테이크아웃 커피 들고 가르니에 쪽으로']}),
    P('Palais Garnier', {id:'5', kind:'sight', time:'13:40–14:55', name:'오페라 가르니에 내부', one:'선아 리스트. 대계단, 샤갈 천장, 그랑 푸아예. 공연·리허설 날은 일부 닫힘',
      move:'Metro 3 Temple → Opéra (환승 없음 약 15분)', links:[A('관람 예약', LINKS.garnier)], price:'약 €15–20'}),
    P('Chanel 31 rue Cambon Paris', {id:'6', kind:'shop', time:'15:15–15:40', name:'샤넬 본점 31 Rue Cambon', one:'일요일에 못 본 구경. 수요일 10:00–19:00 (구글맵). 가르니에에서 방돔 광장 쪽으로 도보 15분',
      move:'Rue Cambon → Faubourg Saint-Honoré 도보 12분', do:['쇼윈도 구경, 입장 줄이 있으면 밖에서만']}),
    P('Chanel Faubourg Saint-Honoré', {id:'7', kind:'shop', time:'15:50–16:10', name:'샤넬 Faubourg Saint-Honoré', one:'일요일에 못 본 구경. 크리스마스 쇼윈도', move:'도보 18분 → 프랭탕 (또는 Metro Madeleine → Havre-Caumartin)', do:['사진 위주로 빠르게']}),
    P('Printemps Haussmann', {id:'8', kind:'shop', time:'16:30–17:20', name:'프랭탕 쇼윈도 + 루프탑 노을', one:'크리스마스 쇼윈도(인형 연출) + 무료 테라스 (노을 16:57, 늦으면 쇼윈도·조명만). 마지막 쇼핑',
      move:'도보 5분', wc:'있음'}),
    P('Citadines Opéra Paris', {id:'9', kind:'hotel', time:'17:30–18:00', name:'숙소에서 짐 정리', one:'내일 새벽 출발. 쇼핑백 정리', lat:48.8713615, lng:2.3383027, move:'도보 12분'}),
    P('XiaoLongKan', {id:'10', kind:'food', time:'18:30–19:45', name:'XiaoLongKan (훠궈 저녁)', one:'숙소에서 도보 6~8분 (8 Rue Saint-Marc). 구글 4.7 (리뷰 4,000+). 매일 12:00–14:30, 18:30–22:30',
      move:'Stohrer까지 도보 8분', do:['예약 필수급 (구글맵 Find a table)','옷에 냄새가 배니 가디건 하나 가볍게'], price:'1인 €30–45'}),
    P('Stohrer', {id:'11', kind:'dessert', time:'20:00–20:20', name:'Stohrer (1730년 제과점)', one:'선아 리스트. 파리에서 가장 오래된 파티스리. 바바 오 럼이 원조. 수 08:00–20:30 (구글맵)',
      move:'Monocle까지 도보 2분', do:['바바 오 럼, 퓌 다무르(Puits d\'amour)','크리스마스 부슈 드 노엘 진열']}),
    P('The Monocle Café & Shop Paris', {ig:'monoclecafe', id:'12', kind:'shop', time:'20:25–20:45', name:'Monocle Café &amp; Shop', one:'선아 리스트. 잡지 모노클의 카페 겸 숍. 매일 08:00–22:00 (구글맵)', move:'숙소까지 도보 12분 (선택, 피곤하면 건너뛰기)', do:['문구·가방 굿즈, 시나몬번']}),
    P('Citadines Opéra Paris', {id:'13', kind:'hotel', time:'21:00', name:'숙소 복귀 · 일찍 자기', one:'Bd Poissonnière 따라 도보 15분, 또는 Metro 8/9 Strasbourg-Saint-Denis → Richelieu-Drouot 2정거장', lat:48.8713615, lng:2.3383027}),
    P('Café de la Paix Paris', {id:'x1', kind:'food', time:'대안', name:'Café de la Paix', one:'이전 계획. 가르니에 맞은편 그랜드 카페. 매일 08:00–23:00', alt:true}),
    P('Notre-Dame de Paris', {id:'x2', kind:'sight', time:'선택', name:'노트르담 (아침 선택)', one:'12/22 일정에서 빠졌어요. 아침에 들를 수 있어요 (무료, 내부 30~45분, 화·수 07:55 오픈 · 시간 예약 가능). Cuvée Noire 전에 가거나 Cuvée Noire 대신', alt:true}),
    P("La Maison d'Isabelle", {id:'x3', kind:'dessert', time:'선택', name:"La Maison d'Isabelle (크루아상)", one:'선아 리스트. 노트르담과 함께 가면 좋아요. 화 06:00–20:00, 월요일 휴무 (구글맵)', alt:true}),
    P('Les Antiquaires', {id:'x4', kind:'food', time:'선택', name:'Les Antiquaires (저녁 대안)', one:'선아 리스트. 샤넬 후 오르세 근처 Rue du Bac. 매일 08:00–02:00 (구글맵). 12/22에서 빠졌어요. 가려면 예약', alt:true}),
  ],
  todo:['샤넬 영업시간 10:00–19:00 (수요일, 구글맵) — 줄이 길면 밖에서만','가르니에 관람 13:45 전후 예약','XiaoLongKan 18:30 예약 (구글맵 Find a table)','택시 내일 06:30 예약 (G7 앱, 예약비 별도) 또는 Uber 예약','공항에서 택스리펀(PABLO) 할 영수증·여권 모아두기']
});

// ======================= DAY 12/24 =======================
pages.push({key:'d24', md:1224, tab:'12/24 목', city:'출국', title:'12/24 (목) CDG 10:10 출발',
  sub:'국제선 3시간 전 도착 = 07:10. 크리스마스이브 이른 아침이라 길은 비교적 한산',
  stops:[
    P('Citadines Opéra Paris', {id:'1', kind:'hotel', time:'06:30', name:'체크아웃 · 출발', one:'키 반납 방법 전날 확인', lat:48.8713615, lng:2.3383027}),
    P('Roissybus Opéra', {id:'2', kind:'move', time:'(대안) 06:30', name:'Roissybus 정류장 (Rue Scribe)', one:'숙소에서 도보 7분. CDG까지 60–75분. 공항 티켓 별도 요금(IDFM 앱에서 구매)',
      alt:true, do:['둘이면 택시와 가격 차이 크지 않음 → 짐 많으면 택시 추천']}),
    P('Aéroport Paris-Charles de Gaulle', {id:'3', kind:'move', time:'07:15 도착 · 10:10 출발', name:'CDG 공항', one:'택시 정액 €56 (오른쪽 강변 Right Bank ↔ CDG, 2026 고시). 약 40–50분',
      lat:49.0097, lng:2.5479, move:'택시 약 45분',
      do:['택스리펀: 체크인 <b>전에</b> PABLO 키오스크에서 영수증 바코드 스캔','미국 재입국 서류 원본은 손가방에','항공사 터미널 번호 예약확인서에서 확인'], links:[A('택시 정액 고시', LINKS.taxi)]}),
  ],
  todo:['G7/Uber 06:30 픽업 예약','택스리펀 서류','미국 재입국 서류 손가방','숙소 두고 온 것 확인 (충전기·어댑터)']
});

// ======================= INFO: 교통 =======================
pages.push({key:'transport', tab:'교통', title:'교통: 무엇을 사고 어디서 쓰나',
  sub:'요약: 파리는 앱/Navigo Easy 에 티켓 충전, 런던은 그냥 카드·폰 탭.',
  cards:[
    ['파리: 기본 방법', `<ul>
<li><b>metro-train-RER 티켓 €2.55</b> (2026). 거리 상관없이 1회권, 베르사유 포함, <b>공항만 별도</b>.</li>
<li>살 곳: <b>Île-de-France Mobilités(IDFM) 앱</b>이나 <b>Bonjour RATP 앱</b>에서 폰에 충전. 아이폰은 Apple Wallet 에 Navigo 카드 추가 가능. 실물이 편하면 역 창구에서 <b>Navigo Easy</b> 카드(€2) 사서 충전.</li>
<li><b>은행카드 바로 탭은 아직 거의 안 돼요</b> (2026년 일부 노선·버스만, 할증 요금). 지하철은 앱/카드로.</li>
</ul><a target="_blank" rel="noopener" href="${LINKS.idfm}">IDFM 2026 요금표</a>`],
    ['파리: Navigo 주간권 (선택)', `<ul>
<li>€32.40 (2026), <b>월–일</b> 단위, 베르사유·CDG 공항 포함 전 구역 무제한.</li>
<li>우리 일정: 12/21(월)–12/24(목) 4일에 해당. 하루 4–5번 타고, 마지막 날 RER B 로 공항 가면 이득. <b>택시로 공항</b> 가면 1회권과 비슷.</li>
<li>Navigo Découverte 카드 €5 + 증명사진(2.5×3cm) 필요. 북역 창구에서 12/20 구매 가능.</li>
</ul><a target="_blank" rel="noopener" href="${LINKS.navigoweek}">주간권 안내</a>`],
    ['런던', `<ul>
<li>Oyster 필요 없음. <b>비접촉 신용카드나 애플페이로 개찰구 탭</b>.</li>
<li>하루 상한 Zone 1–2 <b>£8.90</b> (2026), 아무리 타도 그 이상 안 나감.</li>
<li><b>둘이 각자 다른 카드/폰</b>으로 찍어야 상한이 따로 적용돼요. 같은 카드 두 번 찍으면 안 됨.</li>
<li>들어갈 때와 나올 때 같은 카드로 탭.</li>
</ul><a target="_blank" rel="noopener" href="${LINKS.tfl}">TfL 안내</a>`],
    ['우버 vs 대중교통', `<table class="cmp">
<tr><th></th><th>대중교통</th><th>Uber/택시</th></tr>
<tr><td>파리 시내 1구간</td><td>€2.55/인, 15–25분</td><td>€12–25, 10–25분 (러시아워 막힘)</td></tr>
<tr><td>Montparnasse → 북역</td><td>Metro 4 직행 25분</td><td>€25–35</td></tr>
<tr><td>CDG ↔ 시내</td><td>RER B / Roissybus 공항 티켓</td><td><b>택시 정액</b> 우안 €56 · 좌안 €65</td></tr>
<tr><td>런던 시내</td><td>탭, 일 상한 £8.90</td><td>£15–35, 토요일 밤 할증</td></tr>
</table>
<p>추천: 낮엔 지하철 (대부분 환승 0–1회로 짜둠), 짐 있는 이동(12/17 공항, 12/20 북역→숙소, 12/24 공항)과 밤 늦게는 택시/Uber. 파리 택시는 <b>G7 앱</b>도 좋아요.</p>`],
    ['추천 앱', `<ul>
<li><b>Citymapper</b>: 파리·런던 둘 다, 출구 번호·몇 번째 칸까지</li>
<li><b>IDFM 또는 Bonjour RATP</b>: 파리 티켓</li>
<li><b>TfL Go</b>: 런던 지하철</li>
<li><b>Uber</b>, <b>G7</b>(파리 택시), <b>Bolt</b></li>
<li><b>Eurostar</b>: 티켓 QR</li>
</ul>`],
    ['안전', `<ul>
<li>소매치기 많은 곳: 에펠·트로카데로, 사크레쾨르 계단, Metro 1·4호선, 북역, 포토벨로, 코벤트가든.</li>
<li>서명·설문 요청, 실팔찌, 땅에서 반지 줍는 척 → 무시하고 지나가기.</li>
<li>폰은 테이블 위에 두지 않기 (카페 테라스).</li>
</ul>`],
  ]
});

// ======================= INFO: 준비물·서류 =======================
pages.push({key:'prep', tab:'서류·준비', title:'서류 · 유로스타 · 화장실 · 체크리스트',
  sub:'체크 표시는 이 기기에 저장돼요.',
  cards:[
    ['유로스타 타기 전', `<ul>
<li><b>여권</b> (복수국적이면 <b>ETA 신청한 그 여권</b>으로 계속 통일)</li>
<li><b>UK ETA</b> 둘 다 (여권에 전자 연결, 따로 출력 불필요. 승인 메일은 보관)</li>
<li>티켓 QR (Eurostar 앱 / PDF)</li>
<li>도착 시간: 출발 <b>75분 전</b> 권장, <b>30분 전 게이트 마감</b>. 성수기라 90분 잡기</li>
<li>보안검색 있지만 액체 제한 없음. 짐 1인 큰 가방 2 + 작은 가방 1</li>
<li>EU 국경에서 EES(얼굴·지문 등록) 단말기 들를 수 있음</li>
</ul><a target="_blank" rel="noopener" href="${LINKS.eurostar}">체크인 안내</a> · <a target="_blank" rel="noopener" href="${LINKS.ees}">EES</a> · <a target="_blank" rel="noopener" href="${LINKS.eta}">UK ETA</a>`],
    ['화장실', `<ul>
<li>파리 길거리 <b>사니세트</b>(공중화장실)는 무료, 400곳 이상. 찾기: <a target="_blank" rel="noopener" href="${LINKS.toiletsParis}">Paris Public Toilets (웹, 시 공개데이터)</a> · <a target="_blank" rel="noopener" href="${LINKS.toiletsParisArt}">무료 화장실 지도 기사</a> · 앱 <b>ICI Toilettes</b></li>
<li>런던: <a target="_blank" rel="noopener" href="${LINKS.toiletsLondon}">Great British Public Toilet Map</a></li>
<li>확실한 곳: 백화점(봉마르셰, 라파예트, 프랭탕, 리버티), 박물관, 식당 식사 때 꼭</li>
<li><b>Brigat 은 화장실 없음</b> (리뷰). 디저트집·작은 카페는 없거나 손님 전용인 곳 많음</li>
<li>역·일부 화장실 유료 €0.5–2 → 동전 조금</li>
</ul>`],
    ['예약해야 하는 것', `<ul>
<li>베르사유 12/22 한국어 가이드 투어 (필수, 입장권 따로 사지 말기)</li>
<li>윈터 원더랜드 12/19 입장 시간대 (필수)</li>
<li>런던아이 12/19 16:30 전후</li>
<li>더 샤드 12/18 야경</li>
<li>런던탑 12/18</li>
<li>가르니에 12/23 14:30</li>
<li>개선문 12/21 (현장 가능)</li>
<li>식당: Les Antiquaires, Breizh Café, Bancone (선택: Ore)</li>
</ul>`],
    ['그 외', `<ul>
<li>전원: 프랑스 C/E형, 영국 G형 → 멀티 어댑터</li>
<li>eSIM: 유럽 전역(프랑스+영국 포함) 하나로</li>
<li>날씨: 파리·런던 12월 2–8°C, 비 잦음 → 접이식 우산, 방수 신발</li>
<li>팁: 프랑스는 서비스 포함, 잔돈 정도. 영국 식당은 12.5% 서비스료 붙는 곳 많음 (영수증 확인)</li>
<li>택스리펀: 같은 매장 같은 날 €100 이상, 여권 필요, 출국 때 공항 PABLO</li>
</ul>`],
  ],
  todos:[
    {key:'prep-docs', title:'서류', items:['여권 2개 (ETA 신청한 여권)','UK ETA 2명 승인 확인','미국 재입국 서류 <b>원본</b>','항공권·숙소 확인서 PDF 폰에 저장','여행자 보험']},
    {key:'prep-book', title:'예약', items:['베르사유 12/22 한국어 가이드 투어','윈터 원더랜드 12/19','런던아이 12/19','더 샤드 12/18','런던탑 12/18','가르니에 12/23','Les Antiquaires 12/22 19:00','Breizh Café 12/23 12:30','12/24 06:30 공항 택시']},
    {key:'prep-apps', title:'앱 설치', items:['Citymapper','IDFM 또는 Bonjour RATP (+ Apple Wallet Navigo)','TfL Go','Uber · G7','Eurostar','화장실: ICI Toilettes (파리)','eSIM 설치·활성화']},
    {key:'prep-pack', title:'짐', items:['멀티 어댑터 (C/E + G)','보조배터리','접이식 우산','편한 방수 신발','동전 조금 (유료 화장실)','크로스백 (소매치기 대비 앞으로 매기)']},
  ]
});

window.TRIP = {pages, foot:'운영시간·가격은 2026년 12월 12일 기준 구글맵·공식 사이트에서 확인한 값이고, 연말엔 바뀔 수 있어요. 가기 전날 구글맵 버튼으로 한 번 더 확인하세요.'};
})();
