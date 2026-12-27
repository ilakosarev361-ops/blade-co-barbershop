const find = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const slides = [
  [21, 'Машинки и ножницы на столе барбера'],
  [12, 'Ножницы и расчёски на деревянной столешнице'],
  [18, 'Зал барбершопа с кирпичными стенами']
];
let slide = 0;
all('.slides button').forEach((button, index) => {
  button.onclick = () => {
    slide = (slide + (index ? 1 : -1) + slides.length) % slides.length;
    const [id, alt] = slides[slide];
    find('.cover').src = 'assets/' + id + '.webp';
    find('.cover').alt = alt;
    find('.slides b').textContent = '0' + (slide + 1);
    find('.slides i').style.setProperty('--progress', (slide+1)*100/slides.length+'%');
  };
});

const services = [
  ['Мужская стрижка', 60, 1900],
  ['Стрижка машинкой', 30, 1200],
  ['Оформление бороды', 30, 1100],
  ['Классическое бритьё', 45, 1500],
  ['Стрижка и борода', 90, 2700]
];
const team = [
  ['Артём',37,'Классические формы и удлинённые стрижки'],
  ['Анна',28,'Короткие стрижки и плавные переходы'],
  ['Тимур',30,'Моделирование бороды и бритьё']
];
const money = n => n.toLocaleString('ru-RU') + ' ₽';
find('#prices').innerHTML = services.map(([name,time,cost],i) =>
  `<button data-service="${i}" data-book><span>${name}<small>${time} мин</small></span><b>${money(cost)}</b><svg><use href="#go"/></svg></button>`).join('');
find('#people').innerHTML = team.map(([name,id,info],i) =>
  `<article><img src="assets/${id}.webp" loading="lazy" alt="Барбер за работой"><h3>${name}</h3><p>${info}</p><button data-person="${i}" data-book>Записаться ↗</button></article>`).join('');

const looks = [[39,'Классика'],[46,'Низкий фейд'],[42,'Кроп'],[34,'Помпадур']];
const photo = find('#photo');
let current;
function showLook(i) {
  current = (i + looks.length) % looks.length;
  const [id,name] = looks[current];
  find('#photo img').src = 'assets/'+id+'.webp';
  find('#photo img').alt = name;
  find('#photo span').textContent = name;
  if (!photo.open) photo.showModal();
}
looks.forEach(([id,name],i) => {
  const button = document.createElement('button');
  button.innerHTML = `<img loading="lazy" src="assets/${id}.webp" alt="">${name} ↗`;
  button.onclick = () => showLook(i);
  find('.looks').append(button);
});
all('#photo div button').forEach((btn,i) => btn.onclick = () => showLook(current+(i?1:-1)));
photo.onkeydown = e => {
  if(e.key==='ArrowRight') showLook(current+1);
  if(e.key==='ArrowLeft') showLook(current-1);
};
all('.close').forEach(btn => btn.onclick = () => btn.closest('dialog').close());
