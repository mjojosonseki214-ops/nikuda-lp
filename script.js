// ヘッダー：スクロールで背景切り替え
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// スクロールアニメーション
const targets = document.querySelectorAll(
  '.story-item, .person-item, .review-item, .article-item, .craft-text-col, .ec-inner, .info-row'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.15 });

targets.forEach(t => observer.observe(t));
