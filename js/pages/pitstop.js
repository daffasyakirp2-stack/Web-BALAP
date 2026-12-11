(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.pitstop = function () {
    const A = window.BALAPApp;
    return '<section class="card welcome"><div><h2>Lima <em>Pit Stop</em></h2><p>Tiga tenda pertama berisi pakaian. PS4 dan PS5 berisi kategori barang lain-lain.</p></div></section>' +
      '<section class="grid g4">' + A.D.pitstops.map(p => '<article class="card ps-card"><div class="ps-top' + (p.kode === 'PS3' ? ' dark' : '') + '" style="--c:' + p.warna + '"><small>' + p.nama + '</small><strong>' + p.kode + '</strong></div><div class="ps-body"><h3>' + p.isi + '</h3><p>' + A.esc(p.deskripsi) + '</p>' + (p.kode === 'PS4' ? '<div class="chips">' + A.D.kategoriPS4.map(c => '<span class="chip">' + c + '</span>').join('') + '</div>' : '') + (A.getRole() === 'panitia' ? '<p><span class="pill">' + A.D.karung[p.kode].masuk + ' karung</span></p>' : '') + '</div></article>').join('') + '</section>' +
      '<section class="card"><h2>' + A.ic('box') + 'Soal jumlah barang</h2><p>Stok disimpan dalam karung dan dihitung per karung untuk tiap Pit Stop.</p></section>';
  };
})();
