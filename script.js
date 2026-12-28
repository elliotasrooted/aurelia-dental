const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
    menuButton.focus();
  }
});

const reviews = [
  { quote: '«Наконец нашла клинику, где не страшно задавать вопросы. Всё объяснили, показали план и никуда не торопили. Очень внимательное отношение.»', name: 'Анна К.', type: 'Профилактический приём', initial: 'А' },
  { quote: '«Удивительно спокойный приём. Врач подробно рассказал про варианты и помог выбрать тот, который подходит мне. Вышла с ощущением, что всё под контролем.»', name: 'Мария С.', type: 'Консультация ортодонта', initial: 'М' },
  { quote: '«Очень светлое пространство и чуткая команда. Отдельно понравилось, что каждый этап заранее проговорили — это правда помогает расслабиться.»', name: 'Ирина Д.', type: 'Эстетическая стоматология', initial: 'И' }
];
let reviewIndex = 0;
const card = document.querySelector('.review-card');
const dots = [...document.querySelectorAll('.review-dots i')];
function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  const review = reviews[reviewIndex];
  card.querySelector('blockquote').textContent = review.quote;
  card.querySelector('.review-author b').textContent = review.name;
  card.querySelector('.review-author small').textContent = review.type;
  card.querySelector('.review-avatar').textContent = review.initial;
  dots.forEach((dot, i) => dot.classList.toggle('active', i === reviewIndex));
}
document.querySelector('.prev').addEventListener('click', () => showReview(reviewIndex - 1));
document.querySelector('.next').addEventListener('click', () => showReview(reviewIndex + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showReview(i)));

const form = document.querySelector('#booking-form');
const success = document.querySelector('.form-success');
const phoneField = form.elements.namedItem('phone');
const nameField = form.elements.namedItem('name');
phoneField.addEventListener('input', event => {
  let digits = event.target.value.replace(/\D/g, '').slice(0, 11);
  if (digits.startsWith('8')) digits = `7${digits.slice(1)}`;
  if (digits.startsWith('7')) {
    const d = digits.slice(1);
    event.target.value = `+7${d.length ? ` (${d.slice(0, 3)}` : ''}${d.length >= 3 ? ')' : ''}${d.length > 3 ? ` ${d.slice(3, 6)}` : ''}${d.length > 6 ? `-${d.slice(6, 8)}` : ''}${d.length > 8 ? `-${d.slice(8, 10)}` : ''}`;
  } else event.target.value = digits ? `+${digits}` : '';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  success.querySelector('i').textContent = nameField.value.trim();
  success.classList.add('show');
  form.reset();
});
success.querySelector('button').addEventListener('click', () => success.classList.remove('show'));

const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('a[href="#contacts"]').forEach(link => {
  if (link.textContent.trim() === 'Политика конфиденциальности' || link.closest('.socials')) link.addEventListener('click', event => {
    event.preventDefault();
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  });
});
