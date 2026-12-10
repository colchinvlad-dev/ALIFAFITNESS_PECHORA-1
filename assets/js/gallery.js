// ---------- Галерея ALFAFITNESS: фото и видео ----------
(function(){
  "use strict";

  var BASE = 'assets/media/img/gallery/img/';
  var VBASE = 'assets/media/img/gallery/video/';

  // 20 фотографий: подпись и короткое описание
  var photos = [
    { src:'1.jpg',  title:'Спортивное питание',            text:'BCAA, аминокислоты и протеиновые панкейки — всё для восстановления после тренировки.' },
    { src:'2.jpg',  title:'Уютная зона отдыха',            text:'Столики, мягкие кресла и зелёные акценты — место, где можно перевести дух.' },
    { src:'3.jpg',  title:'Силовой зал',                   text:'Современные тренажёры для базовой работы над телом.' },
    { src:'4.jpg',  title:'Комфорт во всём',               text:'Ухоженные раздевалки и санузлы — продуманы до мелочей.' },
    { src:'5.jpg',  title:'Питьевой режим',                text:'Спортивные бутылки и вода всегда под рукой.' },
    { src:'6.jpg',  title:'Тепло сауны',                   text:'Дерево, пар и расслабление — восстановление после нагрузок.' },
    { src:'7.jpg',  title:'Спорт-бар',                     text:'Полезные напитки и снеки для заряда энергии.' },
    { src:'8.jpg',  title:'Зона восстановления',           text:'Аккуратные полотенца и уют сауны — забота о каждом.' },
    { src:'9.jpg',  title:'Силовая зона',                  text:'Тренажёры для ног и свободных отягощений.' },
    { src:'10.jpg', title:'Наш фирменный стиль',           text:'Бутылки с логотипом ALFA FITNESS — точно по духу клуба.' },
    { src:'11.jpg', title:'Стойки и инвентарь',            text:'Удобные держатели и подготовленный тренажёрный инвентарь.' },
    { src:'12.jpg', title:'Тренажёры для ног',             text:'Специализированное оборудование для проработки нижней части тела.' },
    { src:'13.jpg', title:'Кардио и тренажёры',            text:'Оборудование для выносливости и укрепления мышц.' },
    { src:'14.jpg', title:'Порядок в зале',                text:'Каждый тренажёр на своём месте — удобно и безопасно.' },
    { src:'15.jpg', title:'Ассортимент спорт-бара',        text:'Богатый выбор полезных напитков и спортивного питания.' },
    { src:'16.jpg', title:'Солярий',                       text:'Загорай и восстанавливайся прямо в клубе.' },
    { src:'17.jpg', title:'Раздевалки клуба',              text:'Просторные шкафчики и продуманное пространство.' },
    { src:'18.jpg', title:'Современное оборудование',      text:'Новое и надёжное оборудование для эффективных тренировок.' },
    { src:'19.jpg', title:'Душевые зоны',                  text:'Светлые, чистые и комфортные душевые после тренировки.' },
    { src:'20.jpg', title:'Тренажёрный зал',               text:'Место, где рождается твоя сила.' }
  ];

  // 5 видео: подпись + короткое описание
  var videos = [
    { src:'1.mp4',  title:'Атмосфера клуба', text:'Загляни внутрь и почувствуй настроение «Альфы».' },
    { src:'2.mp4',  title:'Тренировки в зале', text:'Реальные подходы и работа над собой.' },
    { src:'3.mp4',  title:'Зоны клуба', text:'Тренажёры, отдых и уют в одном месте.' },
    { src:'4.mp4',  title:'Движение и энергия', text:'Почувствуй ритм, который меняет характер.' },
    { src:'5.mp4',  title:'Приходи знакомиться', text:'Твоя следующая версия ждёт в «Альфе».' }
  ];

  var list = document.getElementById('galList');
  var videoBox = document.getElementById('galVideos');

  // ---------- Рендер фото ----------
  if(list){
    list.innerHTML = photos.map(function(p, i){
      return '<figure class="gal-item-item" data-index="' + i + '" tabindex="0" role="button" aria-label="Увеличить фото: ' + p.title + '">' +
        '<div class="gal-item-frame">' +
          '<img src="' + BASE + p.src + '" alt="' + p.title + '" loading="lazy">' +
          '<span class="gal-zoom" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg></span>' +
        '</div>' +
        '<figcaption class="gal-caption">' +
          '<span class="gal-caption-num">' + String(i+1).padStart(2,'0') + '</span>' +
          '<span class="gal-caption-text"><h3>' + p.title + '</h3><p>' + p.text + '</p></span>' +
        '</figcaption>' +
      '</figure>';
    }).join('');
  }

  // ---------- Рендер видео ----------
  if(videoBox){
    videoBox.innerHTML = videos.map(function(v, i){
      return '<div class="gal-video">' +
        '<div class="gal-video-frame">' +
          '<video controls preload="metadata" playsinline poster="">' +
            '<source src="' + VBASE + v.src + '" type="video/mp4">' +
            'Ваш браузер не поддерживает видео.' +
          '</video>' +
        '</div>' +
        '<div class="gal-video-caption">' +
          '<span class="gal-caption-num">' + String(i+1).padStart(2,'0') + '</span>' +
          '<span class="gal-caption-text"><h3>' + v.title + '</h3><p>' + v.text + '</p></span>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  // ---------- Лайтбокс ----------
  var lb = document.getElementById('galLightbox');
  if(!lb || !list) return;

  var img = lb.querySelector('.gal-lb-img');
  var caption = lb.querySelector('.gal-lb-caption');
  var counter = lb.querySelector('.gal-lb-counter');
  var cur = 0;

  function open(i){
    cur = (i + photos.length) % photos.length;
    var p = photos[cur];
    img.setAttribute('src', BASE + p.src);
    img.setAttribute('alt', p.title);
    caption.textContent = p.title + ' — ' + p.text;
    counter.textContent = 'Фото ' + (cur+1) + ' из ' + photos.length;
    lb.classList.add('open');
    document.body.classList.add('no-scroll');
    setTimeout(function(){ lb.classList.add('show'); }, 20);
  }

  function show(i){
    cur = (i + photos.length) % photos.length;
    var p = photos[cur];
    // сброс для перезахвата анимации not needed — fade переход
    img.style.opacity = 0;
    setTimeout(function(){
      img.setAttribute('src', BASE + p.src);
      img.setAttribute('alt', p.title);
      caption.textContent = p.title + ' — ' + p.text;
      counter.textContent = 'Фото ' + (cur+1) + ' из ' + photos.length;
      img.style.opacity = 1;
    }, 180);
  }

  function close(){
    lb.classList.remove('show');
    document.body.classList.remove('no-scroll');
    setTimeout(function(){ lb.classList.remove('open'); }, 300);
  }

  list.addEventListener('click', function(e){
    var item = e.target.closest('[data-index]');
    if(item) open(parseInt(item.getAttribute('data-index'), 10));
  });
  list.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' '){
      var item = e.target.closest('[data-index]');
      if(item){ e.preventDefault(); open(parseInt(item.getAttribute('data-index'), 10)); }
    }
  });

  lb.querySelector('.gal-lb-close').addEventListener('click', close);
  lb.querySelector('.gal-lb-overlay').addEventListener('click', close);
  lb.querySelector('.gal-lb-prev').addEventListener('click', function(e){ e.stopPropagation(); show(cur - 1); });
  lb.querySelector('.gal-lb-next').addEventListener('click', function(e){ e.stopPropagation(); show(cur + 1); });

  window.addEventListener('keydown', function(e){
    if(!lb.classList.contains('open')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowLeft') show(cur - 1);
    if(e.key === 'ArrowRight') show(cur + 1);
  });

  img.style.transition = 'opacity .18s ease';

  // ---------- Прелоадер на главной: пропускаем при переходе сюда ----------
  document.addEventListener('click', function(e){
    var link = e.target.closest ? e.target.closest('a[href*="index.html"]') : null;
    if(!link) return;
    try { sessionStorage.setItem('skip-preloader', '1'); }
    catch(err){}
  });
})();