const find = (selector) => document.querySelector(selector);
const all = (selector) => document.querySelectorAll(selector);
const slides = [
  [21, 'Машинки и ножницы на столе барбера'],
  [12, 'Ножницы и расчёски на деревянной столешнице'],
  [18, 'Зал барбершопа с кирпичными стенами'],
];
let slide = 0;
all('.slides button').forEach((button, index) => {
  button.onclick = () => {
    slide = (slide + (index ? 1 : -1) + slides.length) % slides.length;
    const [id, alt] = slides[slide];
    find('.cover').srcset = id === 21 ? 'assets/tools-mobile.webp 960w, assets/21.webp 1920w' : '';
    find('.cover').src = 'assets/' + id + '.webp';
    find('.cover').alt = alt;
    find('.slides b').textContent = '0' + (slide + 1);
    find('.slides i').style.setProperty('--progress', ((slide + 1) * 100) / slides.length + '%');
  };
});

const services = [
  ['Мужская стрижка', 60, 1900],
  ['Стрижка машинкой', 30, 1200],
  ['Оформление бороды', 30, 1100],
  ['Классическое бритьё', 45, 1500],
  ['Стрижка и борода', 90, 2700],
];
const team = [
  ['Артём', 37, 'Классические формы и удлинённые стрижки'],
  ['Анна', 28, 'Короткие стрижки и плавные переходы'],
  ['Тимур', 30, 'Моделирование бороды и бритьё'],
];
const money = (n) => n.toLocaleString('ru-RU') + ' ₽';
find('#prices').innerHTML = services
  .map(
    ([name, time, cost], i) =>
      `<button data-service="${i}" data-book><span>${name}<small>${time} мин</small></span><b>${money(cost)}</b><svg><use href="#go"/></svg></button>`,
  )
  .join('');
find('#people').innerHTML = team
  .map(
    ([name, id, info], i) =>
      `<article><img src="assets/${id}.webp" loading="lazy" alt="Барбер за работой"><h3>${name}</h3><p>${info}</p><button data-person="${i}" data-book>Записаться ↗</button></article>`,
  )
  .join('');

const looks = [
  [39, 'Классика'],
  [46, 'Низкий фейд'],
  [42, 'Кроп'],
  [34, 'Помпадур'],
];
const photo = find('#photo');
let current;
function showLook(i) {
  current = (i + looks.length) % looks.length;
  const [id, name] = looks[current];
  find('#photo img').src = 'assets/' + id + '.webp';
  find('#photo img').alt = name;
  find('#photo span').textContent = name;
  if (!photo.open) photo.showModal();
}
looks.forEach(([id, name], i) => {
  const button = document.createElement('button');
  button.innerHTML = `<img loading="lazy" src="assets/${id}.webp" alt="">${name} ↗`;
  button.onclick = () => showLook(i);
  find('.looks').append(button);
});
all('#photo div button').forEach((btn, i) => (btn.onclick = () => showLook(current + (i ? 1 : -1))));
photo.onkeydown = (e) => {
  if (e.key === 'ArrowRight') showLook(current + 1);
  if (e.key === 'ArrowLeft') showLook(current - 1);
};
all('.close').forEach((btn) => (btn.onclick = () => btn.closest('dialog').close()));

const booking = find('#booking');
const form = find('#booking form');
const { service, person, date, time, guest } = form.elements;
const result = find('#result');
services.forEach(([name], i) => service.add(new Option(name, i)));
person.add(new Option('Любой мастер', 'any'));
team.forEach(([name], i) => person.add(new Option(name, i)));
function setDates() {
  const local = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' }).format(new Date());
  const day = new Date(local + 'T12:00:00+03:00');
  date.replaceChildren();
  for (let i = 1; i <= 21; i++) {
    day.setUTCDate(day.getUTCDate() + 1);
    const label = day.toLocaleDateString('ru-RU', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone: 'Europe/Moscow',
    });
    date.add(new Option(label, day.toISOString().slice(0, 10)));
  }
}
function price() {
  const [, minutes, cost] = services[service.value];
  find('#total').textContent = minutes + ' мин · ' + money(cost);
  const old = time.value;
  time.replaceChildren();
  for (let m = 600; m + minutes <= 1320; m += 30) {
    const value = Math.floor(m / 60) + (m % 60 ? ':30' : ':00');
    time.add(new Option(value, value, false, old === value));
  }
}
service.onchange = price;
all('[data-book]').forEach(
  (btn) =>
    (btn.onclick = () => {
      form.reset();
      service.value = btn.dataset.service || '0';
      person.value = btn.dataset.person || 'any';
      time.replaceChildren();
      setDates();
      price();
      find('#bookTitle').textContent = 'Онлайн-запись';
      result.hidden = true;
      form.hidden = false;
      booking.showModal();
      booking.scrollTop = 0;
    }),
);
form.onsubmit = (event) => {
  event.preventDefault();
  const master = person.value === 'any' ? team[date.selectedIndex % team.length][0] : team[person.value][0];
  find('#result p').textContent =
    guest.value.trim() +
    ', вот ваш план визита.\n\n' +
    services[service.value][0] +
    ' · ' +
    master +
    '\n' +
    date.selectedOptions[0].text +
    ' в ' +
    time.value +
    '\n' +
    find('#total').textContent +
    '\nКазань, ул. Баумана, 47';
  find('#bookTitle').textContent = 'Демозапись готова';
  form.hidden = true;
  result.hidden = false;
  find('#result button').focus();
};
find('#result button').onclick = () => booking.close();
booking.onclose = () => {
  form.reset();
  find('#result p').textContent = '';
};

const toggle = find('#toggle');
const menu = find('#menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.onclick = () => setMenu(!menu.classList.contains('open'));
document.addEventListener('click', (event) => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
menu.addEventListener('keydown', (event) => {
  if (event.key === 'Tab' && !event.shiftKey && event.target === menu.lastElementChild) setMenu(false);
});
toggle.addEventListener('keydown', (event) => {
  if (event.key === 'Tab' && menu.classList.contains('open')) {
    if (event.shiftKey) setMenu(false);
    else {
      event.preventDefault();
      menu.firstElementChild.focus();
    }
  }
});
