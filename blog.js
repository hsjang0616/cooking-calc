/* 모든 페이지가 <head>에서 함께 쓴다. 블로그 주소를 적어 두지 않고, 독자가 온 네이버 글로 돌려보낸다.
   어느 글에서 왔는지 모르면 [data-blog] 링크는 숨은 채로 둔다. */
(function () {
  // 글에서 주소 뒤에 】 ] 가 딸려 들어온 링크를 바로잡는다. 계산기가 값을 읽기 전에 해야 한다
  var TAIL = /(?:%E3%80%91|%5D|[】\]])+$/i;
  var url = location.pathname + location.search;

  var post = '';
  try {
    var ref = new URL(document.referrer);
    if (/^(m\.)?blog\.naver\.com$/.test(ref.hostname)) {
      var path = ref.pathname.match(/^\/([\w-]+)(?:\/(\d+))?\/?$/) || [];
      var id = ref.searchParams.get('blogId') || path[1] || '';
      var no = ref.searchParams.get('logNo') || path[2] || '';
      if (/^[\w-]+$/.test(id)) post = 'https://' + ref.hostname + '/' + id + (/^\d+$/.test(no) ? '/' + no : '');
    }
  } catch (e) {}
  // 같은 탭에서 다른 계산기로 옮겨 가도 온 글을 기억한다
  try {
    if (post) sessionStorage.setItem('blog-post', post);
    else post = sessionStorage.getItem('blog-post') || '';
  } catch (e) {}

  if (TAIL.test(url)) {
    url = url.replace(TAIL, '');
    if (document.documentElement.hasAttribute('data-missing')) return location.replace(url);
    history.replaceState(null, '', url);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!/^https:\/\/(m\.)?blog\.naver\.com\//.test(post)) return;
    document.querySelectorAll('[data-blog]').forEach(function (el) {
      (el.matches('a') ? el : el.querySelector('a')).href = post;
      el.hidden = false;
    });
  });
})();
