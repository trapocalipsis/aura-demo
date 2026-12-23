const venues = {
  coffee: {
    source:'aura-coffee', author:'Вероника', quote:'Милая кофейня в центре города с вкусным кофе и приятной девушкой-бариста.', name:'Coffee', type:'Кофейня и кухня', lead:'Твой любимый кофе и кухня в центре Малоярославца.',
    rating:'5.0', votes:'170 оценок', id:'164661747081', street:'2', phone:'+7 930 877-44-44',
    cta:'Забронировать столик', section:'Внутри', photos:['coffee-drink','coffee-cup','coffee-hall'],
    cards:[
      ['cup','Авторский кофе','Капучино за 150–220 ₽, любимые сиропы и альтернативное молоко. В чашке или с собой.','coffee-cup'],
      ['food','Кухня и десерты','Завтраки, боулы с креветкой и свежие тарты к любимому кофе.','coffee-dessert'],
      ['chair','Пространство для встреч','Зал для работы и больших компаний. В тёплый день выбирай столик на летнике.','coffee-hall']
    ]
  },
  lounge: {
    source:'aura-lounge-ulitsa-lenina', author:'Мария', quote:'Классное место для релакса! Есть отдельные кабинки с приставками,можно погонять в плойку и покурить вкусный насыщенный кальян!', name:'Lounge',type:'Кальянная · 18+',lead:'Дымный релакс, PlayStation и уютная атмосфера.',
    rating:'4.9',votes:'100+ оценок',id:'232929000092',street:'2Б',phone:'+7 919 035-49-68',
    cta:'Забронировать кабинку',section:'Внутри',photos:['lounge-hall','lounge-vip','lounge-tea'],
    cards:[
      ['smoke','Кальян по вкусу','Мастер подберёт табак, крепость и сочетание ароматов.','lounge-hookah'],
      ['game','Своя кабинка','PlayStation в отдельных VIP-кабинках и настольные игры для компании.','lounge-vip'],
      ['cup','Чай и кофе','Закажи авторский чай или кофе. Еду и напитки можно взять с собой. Есть быстрый Wi-Fi и зарядка у столика.','lounge-tea']
    ]
  },
  mobile: {
    source:'aura-mobile', author:'Яна Милитан', quote:'Обращалась в Aura Mobile с ремонтом телефона — всё сделали быстро, аккуратно и качественно.', name:'Mobile',type:'Сервис и комиссионка',lead:'Экспресс-ремонт смартфонов и проверенная техника с гарантией.',
    rating:'5.0',votes:'5.0 на Авито',id:'141985035123',street:'2А',phone:'+7 920 097-40-05',
    cta:'Записаться на ремонт',section:'Услуги',photos:['mobile-store','mobile-phones','mobile-counter'],
    cards:[
      ['mobile','Экспресс-ремонт','Замена экрана и аккумулятора от 15–25 минут при наличии детали. Face ID от 3 000 ₽, разблокировка от 1 000 ₽.','mobile-repair'],
      ['game','Комиссионный магазин','Выкуп и продажа iPhone, Android, PS4, PS5 и Nintendo Switch. Проверка и гарантия, защитное стекло в подарок при покупке смартфона.','mobile-phones'],
      ['tools','Диагностика и сервис','Проверим устройство и согласуем стоимость работ. Ремонтируем также ПК и ноутбуки.','mobile-counter']
    ]
  }
};
const paths = {
 cup:'<path d="M3 9h13v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM16 10h2a3 3 0 0 1 0 6h-2M6 3v3m4-4v4m4-3v3M2 22h17"/>',
 smoke:'<path d="M3 18c5 0 2-7 8-7s3-7 8-8M6 21c6 0 4-7 9-7s4-6 7-7M2 13c4 0 3-6 7-6s3-4 5-5"/>',
 mobile:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.6"/>',
 phone:'<path d="m7 3 3 5-2.5 2c1 3 3.5 5.5 6.5 6.5l2-2.5 5 3c-1 5-4 5-8 3C7 17 2 11 2.5 6 3 4 5 3 7 3z"/>',
 route:'<path d="m21 3-7 18-3-8-8-3 18-7z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 left:'<path d="m14 5-7 7 7 7"/>',right:'<path d="m10 5 7 7-7 7"/>',
 food:'<path d="M3 14h18a9 9 0 0 1-18 0zm2-3c0-4 3-6 7-6s7 2 7 6M12 3v2"/>',
 chair:'<path d="M5 13V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v7M4 13h16v5H4zm2 5v4m12-4v4"/>',
 game:'<path d="M7 6h10c3 0 4 4 5 11 0 3-3 3-5 0l-2-2H9l-2 2c-2 3-5 3-5 0 1-7 2-11 5-11zM5 11h5m-2.5-2.5v5m8-3h.1m3 2h.1"/>',
 tools:'<path d="m4 20 8-9a6 6 0 0 1 8-8l-4 4 2 2 4-4a6 6 0 0 1-8 8l-8 9z"/>'
};
const icon = name => '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">'+paths[name]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.replaceWith(document.createRange().createContextualFragment(icon(el.dataset.icon))));
const tabs = [...document.querySelectorAll('[data-tab]')];
const panel = document.querySelector('#panel');
const avito = 'https://www.avito.ru/brands/i177270802';

const spreads = {
  coffee: {
    shots: [
      ['coffee-cup','Кофе с собой'],['coffee-dessert','Десерт у кофейной стойки'],
      ['coffee-hall','Зал кофейни'],['coffee-iced','Напитки на вынос'],
      ['coffee-drink','Холодный напиток'],['coffee-donut','Пончик к кофе'],['coffee-counter','Стойка AURA'],['coffee-sandwich','Сэндвич и кофе']
    ],
    title:'Меню кофейни', link:'Меню', note:'Демонстрационное меню. Цены ориентировочные, наличие уточняйте в кофейне.',
    groups:{
      'Кофе':[['Капучино','Эспрессо и молочная пена','150–220 ₽'],['Латте','Мягкий молочный кофе','от 190 ₽'],['Американо','Эспрессо с горячей водой','от 140 ₽']],
      'Кухня':[['Боул с креветкой','Сытный обед','от 490 ₽'],['Сэндвич','К завтраку или с собой','от 250 ₽']],
      'Десерты':[['Тарт с гранатом','Песочная основа и крем','от 260 ₽'],['Пончик','К чашке кофе','от 140 ₽']]
    }
  },
  lounge:{
    shots:[['lounge-hall','Вечер в общем зале'],['lounge-tea','Чай к столу'],['lounge-hookah','Кальян на столе'],['lounge-vip','Кабинка с PlayStation'],['lounge-corner','Место для компании'],['lounge-cup','Чай в синем свете'],['lounge-table','Столик в кабинке'],['lounge-games','Игровая зона']],
    title:'Карта Lounge',link:'Меню',note:'Демонстрационная карта. Цены ориентировочные, условия бронирования уточняйте по телефону.',
    groups:{
      'Кальяны':[['Классическая чаша','Вкус и крепость выбираете с мастером','от 1 200 ₽'],['Авторский микс','Сочетание вкусов на выбор мастера','от 1 500 ₽']],
      'Бар':[['Чай в чайнике','На компанию','от 350 ₽'],['Кофе','К чаше или отдельно','от 150 ₽']],
      'Кабинки':[['Кабинка с PlayStation','Для своей компании','По запросу']]
    }
  },
  mobile:{
    shots:[['mobile-store','Торговый зал'],['mobile-phones','Смартфоны на витрине'],['mobile-facade','Вход с улицы Ленина'],['mobile-shelf','Техника и аксессуары'],['mobile-repair','Стойка сервиса'],['mobile-counter','Витрины магазина'],['mobile-window','Телефоны в продаже'],['mobile-street','Вид с улицы']],
    title:'Прайс-лист',link:'Прайс-лист',note:'Итоговая стоимость ремонта зависит от модели и детали. Цену выкупа назовём после осмотра.',
    groups:{
      'Ремонт':[['Восстановление Face ID','Для совместимых моделей iPhone','от 3 000 ₽'],['Разблокировка','Стоимость зависит от модели','от 1 000 ₽'],['Замена дисплея или АКБ','Работа и запчасть','По запросу'],['Ремонт ПК и ноутбуков','После диагностики','По запросу']],
      'Комиссионка':[['Выкуп смартфона','iPhone и Android','По оценке'],['Выкуп консоли','PlayStation и Nintendo Switch','По оценке'],['Проверенная техника','Текущие цены в каталоге','На Авито']]
    }
  }
};
const locations = {
  coffee: {
    coordinates: [36.462752, 55.011453], vk: 'aura__coffee',
    hours: ['08:30–22:00','08:30–22:00','08:30–22:00','08:30–22:00','08:30–22:00','09:30–22:00','09:30–22:00']
  },
  lounge: {
    coordinates: [36.462806, 55.011402], vk: 'aura_loungee',
    hours: ['15:00–02:00','15:00–02:00','15:00–02:00','15:00–02:00','15:00–04:00','15:00–04:00','15:00–02:00']
  },
  mobile: {
    coordinates: [36.463203, 55.011368], vk: 'auramobile',
    hours: Array(7).fill('09:00–19:00')
  }
};
const weekdays = ['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
const localDay = new Intl.DateTimeFormat('ru-RU', {timeZone:'Europe/Moscow', weekday:'long'});

function updateHours() {
  const today = weekdays.findIndex(day => day.toLowerCase() === localDay.format(new Date()).toLowerCase());
  const hours = locations[active].hours;
  for (const schedule of panel.querySelectorAll('.hours')) {
    if (schedule.dataset.today === String(today)) continue;
    schedule.dataset.today = today;
    schedule.querySelector('summary').innerHTML = icon('clock') + 'Сегодня ' + hours[today];
    schedule.querySelector('ul').innerHTML = weekdays.map((day, i) =>
      `<li ${i === today ? 'aria-current="date"' : ''}><span>${day}</span><span>${hours[i]}</span></li>`
    ).join('');
  }
}
const schedule = '<details class="hours"><summary></summary><ul aria-label="График работы"></ul></details>';
document.addEventListener('visibilitychange', updateHours);
setInterval(updateHours, 60000);

const external = 'target="_blank" rel="noopener noreferrer"';
const viewer = document.querySelector('#viewer');
let active, slide, frame;
function imagePath(photo){return photo+'.jpg'}
function menuRows(category){
  return spreads[active].groups[category].map(([name,note,price])=>`<li><div><h3>${name}</h3><span>${note}</span></div><b>${price==='На Авито'?`<a href="${avito}" ${external}>На Авито ↗</a>`:price}</b></li>`).join('');
}
function show(key){
  active=key;slide=0;
  const d=venues[key], s=spreads[key];
  const number=d.phone.replace(/\D/g,'');
  const reviews='https://yandex.ru/maps/org/'+d.id+'/reviews/';
  const {coordinates: [lon,lat], vk} = locations[key];
  const route = `https://yandex.ru/maps/?mode=routes&rtext=~${lat},${lon}`;
  const mapUrl = `https://yandex.ru/map-widget/v1/?ll=${lon}%2C${lat}&z=17&mode=search&oid=${d.id}&ol=biz`;
  const groups=Object.keys(s.groups);
  document.body.className=key;
  document.title='Aura '+d.name+' — Малоярославец';
  tabs.forEach(b=>{
    const current=b.dataset.tab===key;
    b.setAttribute('aria-selected',current);b.tabIndex=current?0:-1;
    b.id='tab-'+b.dataset.tab;b.setAttribute('aria-controls','panel');
  });
  panel.setAttribute('aria-labelledby','tab-'+key);
  panel.innerHTML=`<section class="hero"><div class="intro">
    <div class="location"><span class="rule"></span>ул. Ленина, ${d.street} <span> / </span> ${d.type}</div>
    <h1>Aura <em>${d.name}</em></h1><p class="lead">${d.lead}</p>
    <div class="actions"><a class="btn primary" href="tel:+${number}">${icon('phone')}${d.cta}</a><a class="under" href="${key==='mobile'?avito:'#menu'}" ${key==='mobile'?external:''}>${key==='mobile'?'Каталог на Авито ↗':'Смотреть меню ↓'}</a></div>
    <a class="rating" href="${reviews}" ${external}><span class="star">★</span> <b>${d.rating}</b><span>Яндекс Карты · ${d.votes}</span></a>
    </div><div class="album" aria-label="Фотографии Aura ${d.name}"><figure class="print main-print"><button data-open="0" aria-label="Увеличить фотографию"><img id="cover" src="${imagePath(s.shots[0][0])}" alt="${s.shots[0][1]}"></button><figcaption><span id="cover-caption">${s.shots[0][1]}</span><span id="cover-count">1 / ${s.shots.length}</span></figcaption></figure>
    <button class="print inset-print" data-open="1" aria-label="Увеличить фото — ${s.shots[1][1]}"><img src="${imagePath(s.shots[1][0])}" alt="${s.shots[1][1]}"></button>
    <div class="album-controls"><button data-step="-1" aria-label="Предыдущее фото">←</button><button data-step="1" aria-label="Следующее фото">→</button></div></div></section>
    <nav class="contents" aria-label="На этой странице"><div><a href="#menu">${s.link}</a><a href="#photos">Галерея</a><a href="#about">О месте</a><a href="#reviews">Отзывы</a><a href="#contacts">Контакты</a></div>${schedule}</nav>
    <section class="menu section" id="menu"><div class="menu-head"><h2>${s.title}</h2><div class="categories" aria-label="Категории">${groups.map((c,i)=>`<button data-category="${c}" aria-pressed="${!i}">${c}</button>`).join('')}</div></div><div class="menu-sheet"><ul id="rows" aria-live="polite">${menuRows(groups[0])}</ul><p class="note">${s.note}</p></div></section>
    <section class="section photos" id="photos"><h2>Фотогалерея</h2><div class="contact-sheet">${s.shots.map(([photo,caption],i)=>`<figure><button data-open="${i}" aria-label="Увеличить — ${caption}"><img loading="lazy" src="${imagePath(photo)}" alt="${caption}"></button><figcaption>${caption}</figcaption></figure>`).join('')}</div></section>
    <section class="section about" id="about"><h2>${d.section} <em>Aura ${d.name}</em></h2><div class="notes">${d.cards.map(([,title,copy])=>`<article><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div></section>
    <section class="section reviews" id="reviews"><h2>Отзывы</h2><div><blockquote>«${d.quote.replace(/\.$/,'')}»</blockquote><a href="https://${d.source}.clients.site/" ${external}>${d.author} · отзыв гостя ↗</a><p><a class="under" href="${reviews}" ${external}>Все отзывы на Яндекс Картах ↗</a></p><details><summary>Посмотреть отзывы здесь</summary></details></div></section>
    <section class="section contacts" id="contacts">
      <div class="directions">
        <h2>Как добраться</h2>
        <div><h3>Малоярославец, ул. Ленина, ${d.street}</h3>${schedule}</div>
      </div>
      <div class="map-actions">
        <button class="reveal-phone" aria-label="Показать номер телефона">${icon('phone')} +7 ${d.phone.slice(3,6)} … Показать</button>
        <a class="phone-link" href="tel:+${number}" hidden>${icon('phone')}${d.phone}</a>
        <a href="${route}" ${external}>${icon('route')} Как доехать</a>
        <a class="vk" aria-label="Aura ${d.name} ВКонтакте" href="https://vk.ru/${vk}" ${external}>VK</a>
      </div>
      <iframe class="location-map" loading="lazy" allowfullscreen title="Aura ${d.name} на Яндекс Картах" src="${mapUrl}"></iframe>
      <div class="social">
        <a href="https://yandex.ru/maps/org/${d.id}/" ${external}>Открыть в Яндекс Картах ↗</a>
        <a href="https://wa.me/${number}" ${external}>WhatsApp ↗</a>
        <a href="https://t.me/+${number}" ${external}>Telegram ↗</a>
      </div>
    </section>`;
  updateHours();
  panel.querySelector('.reveal-phone').addEventListener('click', event => {
    event.currentTarget.hidden = true;
    const link = panel.querySelector('.phone-link');
    link.hidden = false;
    link.focus();
  });
  panel.querySelector('#reviews details').addEventListener('toggle', e=>{
    if(e.currentTarget.open && !e.currentTarget.querySelector('iframe')) e.currentTarget.insertAdjacentHTML('beforeend',`<iframe title="Отзывы об Aura ${d.name}" src="https://yandex.ru/maps-reviews-widget/${d.id}?comments"></iframe>`);
  });
}
function switchTo(key){
  if(viewer.open)viewer.close();
  if(location.hash!=='#'+key)history.pushState(null,'','#'+key);
  show(key);window.scrollTo({top:0,behavior:'instant'});
}
tabs.forEach((b,i)=>{
  b.addEventListener('click',()=>switchTo(b.dataset.tab));
  b.addEventListener('keydown',e=>{
    const dest={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
    if(dest===undefined)return;e.preventDefault();switchTo(tabs[dest].dataset.tab);tabs[dest].focus();
  });
});
function showFrame(index){
  const shots=spreads[active].shots;
  frame=(index+shots.length)%shots.length;
  const [photo,caption]=shots[frame];
  const img=document.querySelector('#viewer-photo');
  img.src=imagePath(photo);img.alt=caption;
  document.querySelector('#caption').textContent=caption;
  document.querySelector('#viewer-index').textContent='Aura '+venues[active].name+'　 /　 '+(frame+1)+' из '+shots.length;
}
panel.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button)return;
  if(button.hasAttribute('data-category')){
    panel.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',b===button));
    document.querySelector('#rows').innerHTML=menuRows(button.dataset.category);
  }else if(button.hasAttribute('data-open')){
    showFrame(Number(button.dataset.open));viewer.showModal();
  }else if(button.hasAttribute('data-step')){
    const shots=spreads[active].shots;
    slide=(slide+Number(button.dataset.step)+shots.length)%shots.length;
    const [photo,caption]=shots[slide];
    const cover=document.querySelector('#cover');
    cover.src=imagePath(photo);cover.alt=caption;cover.parentElement.dataset.open=slide;
    document.querySelector('#cover-caption').textContent=caption;
    document.querySelector('#cover-count').textContent=(slide+1)+' / '+shots.length;
  }
});
viewer.addEventListener('click',e=>{
  const btn=e.target.closest('[data-next]');
  if(btn)showFrame(frame+Number(btn.dataset.next));
  else if(e.target===viewer||e.target.id==='close')viewer.close();
});
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showFrame(frame+(e.key==='ArrowRight'?1:-1));}
});
document.querySelectorAll('.foot-tabs a,.brand').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();switchTo(a.hash.slice(1));}));
function restore(){
  const [key,section]=location.hash.slice(1).split('/');
  if(Object.hasOwn(venues,key)){if(active!==key)show(key);if(section)document.getElementById(section)?.scrollIntoView();else window.scrollTo(0,0);}
  else if(!active || !key)show('coffee');
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link||!['menu','photos','about','contacts','reviews'].includes(link.hash.slice(1)))return;
  e.preventDefault();location.hash=active+'/'+link.hash.slice(1);
  document.getElementById(link.hash.slice(1)).scrollIntoView();
});
window.addEventListener('hashchange',restore);restore();

