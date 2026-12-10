/* 中文 / 日本語 切替（2026-12-06 试作）
   切替链接本身是普通的 <a href>，不开 JS 也能用；
   这段只做一件事：点击时把"当前看到的小节"作为 #锚点带过去，两种语言的锚点完全一致。 */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[data-lang-switch]');
  if (!a) return;
  var id = '';
  var marks = document.querySelectorAll('main [id]');
  for (var i = 0; i < marks.length; i++) {
    if (marks[i].getBoundingClientRect().top <= 90) id = marks[i].id; else break;
  }
  if (!id && location.hash) id = location.hash.slice(1);
  a.href = a.getAttribute('href').split('#')[0] + (id ? '#' + id : '');
});
