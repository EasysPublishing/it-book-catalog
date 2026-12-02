// Top 버튼: 300px 이상 스크롤하면 표시, 클릭 시 맨 위로
(() => {
  const $top = document.getElementById('back-to-top');
  if (!$top) return;
  const toggle = () => $top.classList.toggle('visible', window.scrollY > 300);
  window.addEventListener('scroll', toggle, { passive: true });
  $top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  toggle();
})();
