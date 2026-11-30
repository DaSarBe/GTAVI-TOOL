(function () {
  var hs = document.querySelectorAll('.post-body h2');
  var boxes = document.querySelectorAll('[data-toc]');
  if (hs.length < 2) { boxes.forEach(function (b) { (b.closest('details') || b.closest('aside') || b).style.display = 'none'; }); return; }
  var html = '<b>本文目錄</b><ol>';
  hs.forEach(function (h, i) {
    if (!h.id || /^section/.test(h.id)) h.id = 'sec-' + (i + 1);
    html += '<li><a href="#' + h.id + '">' + h.textContent.replace(/[<>&]/g, '') + '</a></li>';
  });
  html += '</ol>';
  boxes.forEach(function (b) { b.innerHTML = html; });
  if (!('IntersectionObserver' in window)) return;
  var links = document.querySelectorAll('.post-aside .toc a');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-80px 0px -70% 0px' });
  hs.forEach(function (h) { io.observe(h); });
})();
