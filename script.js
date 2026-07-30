/* ============================================================
   НАСТРОЙКИ — меняй только этот блок
   ============================================================ */
const CONFIG = {
  lang: 'ru',          // 'ru' или 'en'
  meetTime: '17:00',   // время в финале, если она выберет «когда удобно»
};

/* ============================================================
   ТЕКСТЫ. Всё, что видит человек, живёт здесь.
   Тон дружеский: приглашение погулять, без романтики.
   Мужской род («рад», «зайду») — поменяй, если нужно.
   ============================================================ */
const TEXTS = {
  ru: {
    'ask.title': 'Пойдём погуляем?',
    'ask.sub': 'кнопка «да» большая, я не случайно',
    'ask.yes': 'ДА',
    'ask.no': 'нет',
    noTries: [
      'точно нет?',
      'а погода-то хорошая',
      'ну полчасика',
      'я и кофе возьму',
      'кажется, кнопка сломалась',
      'серьёзно?',
      'последняя попытка',
      'догони если сможешь',
    ],
    'yay.title': 'Отлично, договорились',
    'yay.sub': 'осталось решить пару мелочей',
    'yay.cta': 'погнали →',
    'when.title': 'Когда тебе удобно?',
    'when.sub': 'выбери день и время, остальное на мне',
    'when.dayLabel': 'Какой день',
    'when.timeLabel': 'Во сколько',
    'when.dayPlaceholder': 'Выбери день…',
    'when.timePlaceholder': 'Выбери время…',
    'when.cta': 'дальше →',
    'when.err': 'выбери и день, и время',
    days: [
      'Понедельник', 'Вторник', 'Среда', 'Четверг',
      'Пятница', 'Суббота', 'Воскресенье',
      'Когда скажешь — подстроюсь',
    ],
    times: [
      '12:00', '13:00', '14:00', '15:00', '16:00', '16:30',
      '17:00', '17:30', '18:00', '18:30', '19:00', '20:00',
      'когда удобно',
    ],
    'food.title': 'Куда пойдём? 🍃',
    'food.sub': 'выбери одно, остальное — в другой раз',
    'food.cta': 'готово ✓',
    'food.err': 'выбери хоть что-нибудь',
    foods: [
      { emoji: '🌳', label: 'Парк' },
      { emoji: '🛍️', label: 'ТРЦ' },
      { emoji: '🏙️', label: 'Центр' },
      { emoji: '🌲', label: 'Лес' },
      { emoji: '☕', label: 'Кофейня' },
      { emoji: '🧭', label: 'Куда глаза глядят' },
    ],
    'done.title': 'отлично, тогда до встречи. напишу ближе к делу',
    'done.fine': 'P.S. сайт я собрал сам — надо же было куда-то деть вечер.',
    'done.again': 'начать заново',
  },

  en: {
    'ask.title': 'Want to go for a walk?',
    'ask.sub': 'the yes button is bigger on purpose',
    'ask.yes': 'YES',
    'ask.no': 'no',
    noTries: [
      'really no?',
      'the weather is great though',
      'just half an hour',
      "I'll bring coffee",
      "I think the button's broken",
      'seriously?',
      'last try',
      'catch me if you can',
    ],
    'yay.title': 'Great, it is settled',
    'yay.sub': 'just a couple of details left',
    'yay.cta': "let's go →",
    'when.title': 'When works for you?',
    'when.sub': "pick a day and a time, I'll handle the rest",
    'when.dayLabel': 'Which day',
    'when.timeLabel': 'What time',
    'when.dayPlaceholder': 'Select a day…',
    'when.timePlaceholder': 'Select a time…',
    'when.cta': 'next →',
    'when.err': 'pick both a day and a time',
    days: [
      'Monday', 'Tuesday', 'Wednesday', 'Thursday',
      'Friday', 'Saturday', 'Sunday',
      "You pick — I'll work around it",
    ],
    times: [
      '12:00', '1 pm', '2 pm', '3 pm', '4 pm', '4:30 pm',
      '5 pm', '5:30 pm', '6 pm', '6:30 pm', '7 pm', '8 pm',
      'whenever suits you',
    ],
    'food.title': 'Where to? 🍃',
    'food.sub': 'pick one, the rest is for another time',
    'food.cta': 'done ✓',
    'food.err': 'pick something',
    foods: [
      { emoji: '🌳', label: 'Park' },
      { emoji: '🛍️', label: 'Mall' },
      { emoji: '🏙️', label: 'Downtown' },
      { emoji: '🌲', label: 'Forest' },
      { emoji: '☕', label: 'Coffee shop' },
      { emoji: '🧭', label: 'Wherever' },
    ],
    'done.title': 'great, see you then. I will text you closer to the day',
    'done.fine': 'P.S. I built this site myself — had to spend the evening somehow.',
    'done.again': 'start over',
  },
};

const T = TEXTS[CONFIG.lang] || TEXTS.ru;

/* ============================================================
   Состояние и переключение экранов
   ============================================================ */
const SCREENS = ['s-ask', 's-yay', 's-when', 's-food', 's-done'];
const choice = { day: '', time: '', food: '' };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function show(id) {
  $$('.screen').forEach((s) => s.classList.toggle('is-active', s.id === id));
  paintSteps(SCREENS.indexOf(id));
  $('#card').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
}

function paintSteps(index) {
  $$('#steps i').forEach((dot, i) => dot.classList.toggle('is-on', i <= index));
}

/* ============================================================
   Разметка текстов
   ============================================================ */
function fillTexts() {
  $$('[data-t]').forEach((el) => {
    const value = T[el.dataset.t];
    if (value) el.textContent = value;
  });
  $('.label[for="daySel"]').textContent = T['when.dayLabel'];
  $('.label[for="timeSel"]').textContent = T['when.timeLabel'];
  document.documentElement.lang = CONFIG.lang;
}

function fillSelect(select, placeholder, values) {
  select.innerHTML = '';
  const head = new Option(placeholder, '');
  head.disabled = true;
  head.selected = true;
  select.append(head);
  values.forEach((v) => select.append(new Option(v, v)));
  select.addEventListener('change', () => {
    select.classList.toggle('is-set', !!select.value);
    hideHint('#whenErr');
  });
}

function fillFoods() {
  const box = $('#foods');
  box.innerHTML = '';
  T.foods.forEach(({ emoji, label }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'food';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', 'false');
    btn.innerHTML = `<span aria-hidden="true">${emoji}</span>${label}`;
    btn.addEventListener('click', () => {
      $$('.food').forEach((f) => {
        f.classList.remove('is-picked');
        f.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-picked');
      btn.setAttribute('aria-checked', 'true');
      choice.food = `${emoji} ${label}`;
      hideHint('#foodErr');
    });
    box.append(btn);
  });
}

function showHint(sel, message) {
  const el = $(sel);
  el.textContent = message;
  el.classList.add('is-shown');
}

function hideHint(sel) {
  $(sel).classList.remove('is-shown');
}

/* ============================================================
   Экран 1: кнопка «нет», которая убегает
   ============================================================ */
let tries = 0;
let cooling = false;

const pointer = { x: -999, y: -999 };
addEventListener('mousemove', (e) => { pointer.x = e.clientX; pointer.y = e.clientY; });

function overlaps(a, b, gap = 10) {
  return !(a.right + gap < b.left || a.left - gap > b.right ||
           a.bottom + gap < b.top || a.top - gap > b.bottom);
}

function covers(box, x, y, gap = 44) {
  return x > box.left - gap && x < box.right + gap &&
         y > box.top - gap && y < box.bottom + gap;
}

// Раскладка отдельно от «побега»: то же место пересчитывается на resize,
// иначе после поворота экрана кнопка остаётся за пределами карточки
function place() {
  const noBtn = $('#noBtn');
  const zone = $('#noZone');

  // кнопка «нет» сжимается, «да» подрастает
  const shrink = Math.max(0.72, 1 - tries * 0.035);
  const grow = Math.min(1.35, 1 + tries * 0.05);

  const cardBox = $('#card').getBoundingClientRect();
  const zoneBox = zone.getBoundingClientRect();   // якорь без трансформа
  const yesBox = $('#yesBtn').getBoundingClientRect();
  const pad = 14;

  // offsetWidth — размер до scale и уже с новым текстом:
  // клампим по нему, тогда длинная фраза не уедет за карточку
  const w = noBtn.offsetWidth;
  const h = noBtn.offsetHeight;
  const spanX = Math.max(0, cardBox.width - w - pad * 2);
  const spanY = Math.max(0, cardBox.height - h - pad * 2);

  // ищем место, где кнопка не накроет «да» и не приземлится под курсором:
  // иначе она снова поймает mouseenter и убежит сама, без участия человека
  let x = 0;
  let y = 0;
  for (let attempt = 0; attempt < 24; attempt++) {
    x = cardBox.left + pad + Math.random() * spanX;
    y = cardBox.top + pad + Math.random() * spanY;
    const spot = { left: x, top: y, right: x + w, bottom: y + h };
    if (!overlaps(spot, yesBox) && !covers(spot, pointer.x, pointer.y)) break;
  }

  noBtn.style.transform =
    `translate(${x - zoneBox.left}px, ${y - zoneBox.top}px) scale(${shrink})`;
  $('#yesBtn').style.transform = `scale(${grow})`;
}

function dodge() {
  // пока кнопка отъезжает, она может проехать под курсором и снова
  // поймать mouseenter — пауза не даёт спалить все фразы за один подход
  if (cooling) return;
  cooling = true;
  setTimeout(() => { cooling = false; }, 420);

  $('#noBtn').textContent = T.noTries[Math.min(tries, T.noTries.length - 1)];
  tries += 1;
  place();
}

addEventListener('resize', () => { if (tries > 0) place(); });

/* ============================================================
   Конфетти
   ============================================================ */
function confetti() {
  if (reduced) return;

  const canvas = $('#confetti');
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.scale(dpr, dpr);

  const glyphs = ['🍃', '🌿', '☀️', '🍂', '✨', '☁️'];
  const parts = Array.from({ length: 70 }, () => ({
    x: Math.random() * innerWidth,
    y: -40 - Math.random() * innerHeight * 0.6,
    vx: (Math.random() - 0.5) * 1.6,
    vy: 1.8 + Math.random() * 2.6,
    spin: (Math.random() - 0.5) * 0.14,
    angle: Math.random() * Math.PI * 2,
    size: 14 + Math.random() * 16,
    glyph: glyphs[(Math.random() * glyphs.length) | 0],
  }));

  const started = performance.now();

  (function frame(now) {
    const elapsed = now - started;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalAlpha = Math.max(0, 1 - Math.max(0, elapsed - 3200) / 1400);
    ctx.textAlign = 'center';

    parts.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.font = `${p.size}px serif`;
      ctx.fillText(p.glyph, 0, 0);
      ctx.restore();
    });

    if (elapsed < 4600) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
    }
  })(started);
}

/* ============================================================
   Фоновые листья
   ============================================================ */
function petals() {
  if (reduced) return;
  const box = $('#petals');
  const glyphs = ['🍃', '🌿', '☁️', '☀️', '🍂'];
  for (let i = 0; i < 14; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    el.textContent = glyphs[i % glyphs.length];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${13 + Math.random() * 14}px`;
    el.style.animationDuration = `${13 + Math.random() * 12}s`;
    el.style.animationDelay = `${-Math.random() * 20}s`;
    box.append(el);
  }
}

/* ============================================================
   Финал
   ============================================================ */
function finish() {
  const spoken = /\d/.test(choice.time) ? choice.time : CONFIG.meetTime;
  $('#doneTitle').textContent = T['done.title'].replace('{time}', spoken);
  $('#doneSummary').textContent = `${choice.day} · ${spoken} · ${choice.food}`;
  show('s-done');
  confetti();
}

/* ============================================================
   Запуск
   ============================================================ */
function init() {
  $('#steps').innerHTML = SCREENS.map(() => '<i></i>').join('');
  fillTexts();
  fillSelect($('#daySel'), T['when.dayPlaceholder'], T.days);
  fillSelect($('#timeSel'), T['when.timePlaceholder'], T.times);
  fillFoods();
  petals();
  paintSteps(0);

  // мышь — убегаем от наведения; палец — от тапа.
  // Вешать оба сразу нельзя: на десктопе один подход дал бы два побега.
  const noBtn = $('#noBtn');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    noBtn.addEventListener('mouseenter', dodge);
    // detail === 0 — Enter или пробел, а не настоящий клик мышью:
    // без этого кнопка была бы мёртвой для тех, кто ходит с клавиатуры
    noBtn.addEventListener('click', (e) => { if (e.detail === 0) dodge(); });
  } else {
    noBtn.addEventListener('click', (e) => { e.preventDefault(); dodge(); });
  }

  $('#yesBtn').addEventListener('click', () => {
    show('s-yay');
    confetti();
  });

  $$('[data-go]').forEach((btn) =>
    btn.addEventListener('click', () => show(btn.dataset.go))
  );

  $('#whenNext').addEventListener('click', () => {
    const day = $('#daySel').value;
    const time = $('#timeSel').value;
    if (!day || !time) return showHint('#whenErr', T['when.err']);
    choice.day = day;
    choice.time = time;
    show('s-food');
  });

  $('#foodNext').addEventListener('click', () => {
    if (!choice.food) return showHint('#foodErr', T['food.err']);
    finish();
  });

  $('#restart').addEventListener('click', () => location.reload());
}

init();
