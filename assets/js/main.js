/* OOTD Viral (sungailaut.my.id) — skrip kecil (tanpa dependensi).
   1) Tahun otomatis di footer. 2) Tandai tautan afiliasi keluar (rel + atribut). */
(function () {
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }

  // Semua tautan yang menuju shopee.* dianggap afiliasi: beri rel yang benar.
  var links = document.querySelectorAll('a[href*="shopee."]');
  for (var i = 0; i < links.length; i++) {
    var l = links[i];
    l.setAttribute('target', '_blank');
    l.setAttribute('rel', 'sponsored nofollow noopener');
  }
})();
