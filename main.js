const header = document.getElementById("header");
const burger = document.getElementById("burger");
const menu = document.getElementById("mobileMenu");
const preloader = document.getElementById("preloader");
const scrollToTopBtn = document.getElementById("scrollToTop");

// PRELOADER - скрыть после загрузки страницы
window.addEventListener("load", () => {
  setTimeout(() => {
    preloader.classList.add("hidden");
  }, 500);
});

// Скрыть прелоадер если страница уже загружена
if (document.readyState === "complete") {
  preloader.classList.add("hidden");
}

// SCROLL TO TOP - показать/скрыть кнопку
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.add("show");
    header.classList.add("scrolled");
  } else {
    scrollToTopBtn.classList.remove("show");
    if (window.scrollY < 100) header.classList.remove("scrolled");
  }
});

// SCROLL TO TOP - клик по кнопке
scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Отслеживание скролла для изменения стиля хедера
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Открытие/закрытие мобильного меню
burger.addEventListener("click", () => {
  menu.classList.toggle("active");
  burger.classList.toggle("active");
});

// Закрытие меню при клике на ссылку
const menuLinks = menu.querySelectorAll("a");
menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
    burger.classList.remove("active");
  });
});

// Закрытие меню при клике вне его
document.addEventListener("click", (e) => {
  if (
    !menu.contains(e.target) &&
    !burger.contains(e.target) &&
    menu.classList.contains("active")
  ) {
    menu.classList.remove("active");
    burger.classList.remove("active");
  }
});

// Плавная прокрутка к якорям
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});