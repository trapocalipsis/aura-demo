const venues = {
  coffee: {
    source:'aura-coffee', author:'Вероника', quote:'Милая кофейня в центре города с вкусным кофе и приятной девушкой-бариста.', name:'Coffee', type:'Кофейня и кухня', lead:'Твой любимый кофе и кухня в центре Малоярославца.',
    rating:'5.0', votes:'170 оценок', id:'164661747081', street:'2', phone:'+7 930 877-44-44',
    cta:'Забронировать столик', section:'Внутри', photos:['coffee-drink','coffee-cup','coffee-hall'],
    cards:[
      ['cup','Авторский кофе','Капучино от 220 ₽, любимые сиропы и альтернативное молоко. В чашке или с собой.','coffee-cup'],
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
    title: 'Меню кофейни', link: 'Меню',
    groups: {
      'Кофе': {
        'Классика': [
          ['Двойной эспрессо', 'S', '170'],
          ['Американо', 'S/M/L', '170/190/210']
        ],
        'Кофе с молоком': [
          ['Капучино', 'S/M', '220/240/260'],
          ['Латте', 'S/M/L', '220/240/260'],
          ['Флэт уайт', 'S/M', '250/290'],
          ['Раф кофе', 'M/L', '270/290'],
          ['Гляссе', 'M/L', '260/290']
        ]
      },
      'Фирменный кофе': {
        'Фирменные напитки': [
          ['Карамельный капучино', 'M/L', '270/290', 'Обычная или солёная карамель'],
          ['Сырный раф', 'M/L', '290/310'],
          ['Латте «Баунти»', 'M/L', '290/310'],
          ['Лавандовый раф', 'M/L', '290/310'],
          ['Арахисовый раф', 'M/L', '300/320'],
          ['Мокко', 'M/L', '280/300'],
          ['Раф «Птичье молоко»', 'M/L', '290/310'],
          ['Раф «Бананза»', 'M/L', '290/310'],
          ['Латте «Пряный ром»', 'M/L', '290/310'],
          ['Раф «Фисташковый чизкейк»', 'M/L', '290/310']
        ]
      },
      'Холодный кофе': {
        'Холодные кофейные напитки': [
          ['Айс-латте', 'L', '250'],
          ['Айс-AURA в шоколадном стакане', 'L', '350'],
          ['Айс-урбеч миндаль', 'L', '380'],
          ['Айс-урбеч арахис', 'L', '380'],
          ['Protein Solo Gym', 'L', '280'],
          ['Бамбл на апельсиновом фреше', 'L', '380'],
          ['Вишнёвый бамбл', 'L', '260'],
          ['Эспрессо-тоник', 'L', '280']
        ]
      },
      'Матча, чай и какао': {
        'Матча': [
          ['Матча латте', 'S/M/L', '250/270/290'],
          ['Айс матча латте', 'L', '280'],
          ['Матча тоник', 'L', '270'],
          ['Матча лимонад', 'L', '300']
        ],
        'Чай и какао': [
          ['Какао', 'S/M/L', '210/220/230', 'Маршмеллоу по желанию'],
          ['Крупнолистовой чай', 'M/L', '170/190', 'Ассам, эрл грей, молочный улун, жасминовый, сенча, тигуань-инь']
        ],
        'Айс ти': [
          ['Малиновый холодный чай', 'L', '270'],
          ['Облепиховый холодный чай', 'L', '270']
        ]
      },
      'Фреши и лимонады': {
        'Фреши и лимонады': [
          ['Апельсиновый фреш', 'L', '350'],
          ['Цитрусовый лимонад', 'L', '300'],
          ['Мохито', 'L', '300'],
          ['Клубничный мохито', 'L', '300'],
          ['Голубая лагуна', 'L', '300'],
          ['Лимонад манго-маракуйя', 'L', '300']
        ],
        'Смузи': [
          ['Малина и банан', 'L', '300'],
          ['Клубника и банан', 'L', '300'],
          ['Черника и банан', 'L', '300']
        ]
      },
      'Милкшейки и бабл ти': {
        'Милкшейки': [
          ['Ванильный', 'M/L', '300/350'],
          ['Клубничный', 'M/L', '320/370'],
          ['Банановый', 'M/L', '320/370'],
          ['Черничный', 'M/L', '330/380'],
          ['Oreo', 'M/L', '330/380']
        ],
        'Бабл ти': [
          ['Персик-вишня', 'L', '300'],
          ['Маракуйя-апельсин', 'L', '300'],
          ['Двойной виноград', 'L', '300']
        ]
      },
      'Добавки': {
        'К напиткам': [
          ['Сироп', 'M/L', '+40/50'],
          ['Лимон или мята', '', '+60'],
          ['Урбеч', '', '+70'],
          ['Дополнительный шот эспрессо', '', '+50']
        ]
      },
      'Завтраки и боулы': {
        'Завтраки': [
          ['Английский завтрак', '', '350'],
          ['Дагестанский завтрак', '', '370'],
          ['Сырники', '', '270'],
          ['Венские вафли', '', '310']
        ],
        'Диетические блюда': [
          ['Боул с курицей', '', '350'],
          ['Боул с креветкой', '', '450'],
          ['Салат «Цезарь»', '', '370']
        ]
      },
      'Роллы': {
        'Горячие роллы': [
          ['Цезарь с курицей', '', '380'],
          ['Цезарь с креветкой', '', '420'],
          ['Цезарь запечённый', '', '450'],
          ['Горячий шик', '', '480'],
          ['Темпура с угрём', '', '390']
        ],
        'Роллы': [
          ['Филадельфия', '', '420'],
          ['Филадельфия с огурцом', '', '400'],
          ['Канада', '', '380'],
          ['Ойси', '', '480']
        ]
      },
      'Закуски': {
        'Закуски': [
          ['Картофель фри', '120 г', '150'],
          ['Картошка по-деревенски', '120 г', '180'],
          ['Наггетсы', '150 г', '270'],
          ['Креветки в кляре', '5 шт.', '370']
        ]
      }
    }
  },
  lounge:{
    shots:[['lounge-hall','Вечер в общем зале'],['lounge-tea','Чай к столу'],['lounge-hookah','Кальян на столе'],['lounge-vip','Кабинка с PlayStation'],['lounge-corner','Место для компании'],['lounge-cup','Чай в синем свете'],['lounge-table','Столик в кабинке'],['lounge-games','Игровая зона']],
    title:'Карта Lounge',link:'Меню',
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
function imagePath(photo){return 'assets/'+photo+'.jpg'}
function coffeeRows(category) {
  return Object.entries(spreads.coffee.groups[category]).map(([title, items]) => {
    const rows = items.map(([name, size, price, detail]) => `
      <li class="dish">
        <div><h4>${name}</h4>${detail ? `<small>${detail}</small>` : ''}</div>
        <span>${size}</span>
        <b>${price.replaceAll('/', ' / ')} ₽</b>
      </li>`).join('');
    return `<li class="course"><h3>${title}</h3><ul>${rows}</ul></li>`;
  }).join('');
}
function menuRows(category){
  if (active === 'coffee') return coffeeRows(category);
  return spreads[active].groups[category].map(([name,note,price])=>`<li><div><h3>${name}</h3><span>${note}</span></div><b>${price==='На Авито'?`<a href="${avito}" ${external}>На Авито ↗</a>`:price}</b></li>`).join('');
}
const mobileSign = `
  <svg class="mobile-sign" viewBox="0 0 472 112" role="img" aria-label="Aura Mobile" fill="none">
    <g stroke="#4950ae" stroke-width="2.6" opacity=".8">
      ${[0,6,12,18].map(y => `<path transform="translate(0 ${y})" d="M5 19C90 20 53 89 144 87S206 4 277 5S323 71 461 48"/>`).join('')}
    </g>
    <g stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 78V36a20 20 0 0 1 40 0v42M8 49h40M63 40v21a17 17 0 0 0 34 0V40M111 78V57q0-17 18-17"/>
      <circle cx="153" cy="59" r="19"/><path d="M172 40v38M203 78l14-59 24 59 24-59 14 59"/>
      <circle cx="306" cy="59" r="19"/><circle cx="354" cy="59" r="19"/>
      <path d="M335 18v41M385 40v38M385 24v1M400 18v60M415 65l37-14a19 19 0 1 0-1 18"/>
    </g>
  </svg>`;
const navToggle = document.querySelector('#nav-toggle');
const sections = document.querySelector('#sections');

function setNavigation(open) {
  sections.hidden = !open;
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Закрыть навигацию' : 'Открыть навигацию');
}

navToggle.addEventListener('click', () => setNavigation(sections.hidden));
document.addEventListener('click', event => {
  if (!sections.hidden && !navToggle.contains(event.target) && !sections.contains(event.target)) {
    setNavigation(false);
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !sections.hidden) {
    setNavigation(false);
    navToggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!sections.hidden && !sections.contains(event.target) && event.target !== navToggle) {
    setNavigation(false);
  }
});

function show(key){
  setNavigation(false);
  sections.querySelector('a').textContent = spreads[key].link;
  active=key;slide=0;
  const d=venues[key], s=spreads[key];
  const number=d.phone.replace(/\D/g,'');
  const reviews='https://yandex.ru/maps/org/'+d.id+'/reviews/';
  const {coordinates: [lon,lat], vk} = locations[key];
  const route = `https://yandex.ru/maps/?mode=routes&rtext=~${lat},${lon}`;
  const mapUrl = `https://yandex.ru/map-widget/v1/?ll=${lon}%2C${lat}&z=17&pt=${lon},${lat},pm2rdm`;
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
    <h1>${key === 'mobile' ? mobileSign : `Aura <em>${d.name}</em>`}</h1><p class="lead">${d.lead}</p>
    <div class="actions"><a class="btn primary" href="tel:+${number}">${icon('phone')}${d.cta}</a><a class="under" href="${key==='mobile'?avito:'#menu'}" ${key==='mobile'?external:''}>${key==='mobile'?'Каталог на Авито ↗':'Смотреть меню ↓'}</a></div>
    <a class="rating" href="${reviews}" ${external}><span class="star">★</span> <b>${d.rating}</b><span>Яндекс Карты · ${d.votes}</span></a>
    ${schedule}
    </div><div class="album" aria-label="Фотографии Aura ${d.name}"><figure class="print main-print"><button data-open="0" aria-label="Увеличить фотографию"><img id="cover" src="${imagePath(s.shots[0][0])}" alt="${s.shots[0][1]}"></button><figcaption><span id="cover-caption">${s.shots[0][1]}</span><span id="cover-count">1 / ${s.shots.length}</span></figcaption></figure>
    <button class="print inset-print" data-open="1" aria-label="Увеличить фото — ${s.shots[1][1]}"><img src="${imagePath(s.shots[1][0])}" alt="${s.shots[1][1]}"></button>
    <div class="album-controls"><button data-step="-1" aria-label="Предыдущее фото">←</button><button data-step="1" aria-label="Следующее фото">→</button></div></div></section>
    <section class="menu section" id="menu"><div class="menu-head"><h2>${s.title}</h2><div class="categories" aria-label="Категории">${groups.map((c,i)=>`<button data-category="${c}" aria-pressed="${!i}">${c}</button>`).join('')}</div></div><div class="menu-sheet"><ul id="rows" aria-live="polite">${menuRows(groups[0])}</ul>${s.note ? `<p class="note">${s.note}</p>` : ''}</div></section>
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
  setNavigation(false);
  const [key,section]=location.hash.slice(1).split('/');
  if(Object.hasOwn(venues,key)){if(active!==key)show(key);if(section)document.getElementById(section)?.scrollIntoView();else window.scrollTo(0,0);}
  else if(!active || !key)show('coffee');
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link||!['menu','photos','about','contacts','reviews'].includes(link.hash.slice(1)))return;
  e.preventDefault();
  const target = document.getElementById(link.hash.slice(1));
  setNavigation(false);
  location.hash = active + '/' + target.id;
  target.tabIndex = -1;
  target.focus({preventScroll:true});
  target.scrollIntoView();
});
window.addEventListener('hashchange',restore);restore();


