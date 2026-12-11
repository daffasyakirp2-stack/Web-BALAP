(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.beranda = function () {
    const A = window.BALAPApp;
    const s = A.settingsLoad();
    const logo = s.logo || 'assets/images/logo.jpg';
    return A.bannerHtml() +
      '<section class="card welcome"><div style="display:flex;align-items:center;gap:16px"><img class="welcome-logo" src="' + A.esc(logo) + '" alt="Logo BALAP" onerror="this.remove()"><div><h2>Selamat datang di <em>BALAP</em></h2><p>Bazar Amal Layak Pakai. Setahun sekali, dua hari. Lima Pit Stop menunggu kamu.</p></div></div><a class="btn yellow" href="#/pitstop">' + A.ic('flag', 18) + 'Lihat Pit Stop</a></section>' +
      '<section class="grid g3"><div class="card"><h2>' + A.ic('pin') + 'Waktu dan lokasi</h2><dl class="kv"><dt>Tanggal</dt><dd>' + A.D.info.tanggal + '</dd><dt>Jam</dt><dd>' + A.D.info.jam + '</dd><dt>Lokasi</dt><dd>' + A.D.info.lokasi + '</dd></dl></div>' +
      '<div class="card"><h2>' + A.ic('box') + 'Mau kirim barang?</h2><p>Antar barang layak pakai ke posko BALAP.</p><p style="margin-top:12px"><a class="btn ghost sm" href="#/posko">Info posko</a></p></div>' +
      '<div class="card"><h2>' + A.ic('qr') + 'Mau donasi?</h2><p>Donasi bisa lewat QRIS BALAP.</p><p style="margin-top:12px"><a class="btn ghost sm" href="#/donasi">Donasi QRIS</a></p></div></section>' +
      '<section class="grid g4">' + A.D.pitstops.map(p => '<a class="card ps-card" href="#/pitstop"><div class="ps-top' + (p.kode === 'PS3' ? ' dark' : '') + '" style="--c:' + p.warna + '"><small>' + p.nama + '</small><strong>' + p.kode + '</strong></div><div class="ps-body"><h3>' + p.isi + '</h3></div></a>').join('') + '</section>' +
      '<section class="card"><h2>' + A.ic('news') + 'Berita dan pengumuman</h2>' + A.beritaList(A.semuaBerita().slice(0, 4)) + '</section>';
  };
})();
