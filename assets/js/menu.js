// Мобильное меню: бургер открывает и закрывает полноэкранную панель навигации.
// Скрипт подключается на шаге 06, когда появляется мобильная версия.

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');

  // Если на странице нет шапки — молча выходим, чтобы не ловить ошибку в консоли
  if (!burger || !nav) return;

  const setMenu = (open) => {
    burger.classList.toggle('active', open);
    nav.classList.toggle('active', open);
    document.body.classList.toggle('no-scroll', open);
    burger.setAttribute('aria-expanded', String(open));
  };

  burger.addEventListener('click', () => {
    setMenu(!burger.classList.contains('active'));
  });

  // По клику на пункт меню панель закрывается
  document.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
});
