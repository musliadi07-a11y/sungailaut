/* OOTD Viral (sungailaut.my.id) — skrip kecil (tanpa dependensi).
   1) Tahun otomatis di footer.
   2) Tombol produk (a[data-aff]) memakai tautan dari assets/js/affiliate-links.js bila terisi;
      kalau masih kosong, tetap memakai tautan pencarian Shopee yang ada di HTML.
   3) Tautan keluar ke Shopee diberi rel yang benar: sponsored untuk tautan afiliasi,
      nofollow untuk tautan lain. */
(function () {
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }

  var map = window.OOTD_AFF || {};
  var aff = document.querySelectorAll('a[data-aff]');
  for (var i = 0; i < aff.length; i++) {
    var a = aff[i], k = a.getAttribute('data-aff'), u = map[k];
    a.setAttribute('target', '_blank');
    if (typeof u === 'string' && /^https:\/\/[^\s"']+$/.test(u)) {
      a.setAttribute('href', u);
      a.setAttribute('rel', 'sponsored nofollow noopener');
      a.setAttribute('data-aff-on', '1');
    } else if (a.getAttribute('data-aff-on') !== '1') {
      a.setAttribute('rel', 'nofollow noopener');
    }
  }

  var others = document.querySelectorAll('a[href*="shopee."]:not([data-aff]), a[href*="shope.ee"]:not([data-aff])');
  for (var j = 0; j < others.length; j++) {
    others[j].setAttribute('target', '_blank');
    others[j].setAttribute('rel', 'nofollow noopener');
  }
})();
