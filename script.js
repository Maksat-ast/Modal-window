
const openBtn = document.querySelector('.main__btn');
const modal = document.querySelector('#modal');
const overlay = document.querySelector('.modal__overlay');
const content = document.querySelector('.modal__content');
const closeBtn = document.querySelector('.modal__close');

openBtn.addEventListener('click', () => {
  modal.classList.add('active');
});

overlay.addEventListener('click', () => {
  modal.classList.remove('active');
});

content.addEventListener('click', (event) => {
  event.stopPropagation();
});

closeBtn.addEventListener('click', () => {
  modal.classList.remove('active');
});
