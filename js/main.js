// mobile menu
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu');
  const menuLinks = document.querySelectorAll('.menu__link');

  // Переключення мобільного меню
  menuToggle.addEventListener('click', function() {
    menuToggle.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });

  // Закриття меню при кліку на посилання
  menuLinks.forEach(link => {
    link.addEventListener('click', function() {
      menuToggle.classList.remove('active');
      menu.classList.remove('active');
      document.body.classList.remove('menu-open');
    });
  });

  // Закриття меню при кліку поза ним
  document.addEventListener('click', function(e) {
    if (!menu.contains(e.target) && !menuToggle.contains(e.target)) {
      menuToggle.classList.remove('active');
      menu.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  });

  // Плавна прокрутка для якорних посилань
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Анімація при скролі
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Спостерігаємо за елементами для анімації
  const animatedElements = document.querySelectorAll('.about__achievement, .products__item, .blog_item-big, .blog_item-small');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});