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
