(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.berita = function () {
    const A = window.BALAPApp;
    return '<section class="card"><h2>' + A.ic('plus') + 'Tulis berita</h2><p class="card-sub">Berita muncul di dashboard panitia dan beranda pengunjung.</p>' +
      '<form class="form" id="beritaForm"><div class="field"><label for="bJudul">Judul</label><input id="bJudul" required maxlength="80"></div>' +
      '<div class="field" style="flex:0 1 200px"><label for="bLabel">Label</label><select id="bLabel"><option>Info</option><option>Pengumuman</option><option>Penting</option></select></div>' +
      '<div class="field" style="flex:1 1 100%"><label for="bIsi">Isi berita</label><textarea id="bIsi" required maxlength="400"></textarea></div>' +
      '<button class="btn" type="submit">' + A.ic('send', 18) + 'Terbitkan</button></form></section>' +
      '<section class="card"><h2>' + A.ic('news') + 'Semua berita</h2>' + A.beritaList(A.semuaBerita()) + '</section>';
  };
})();
