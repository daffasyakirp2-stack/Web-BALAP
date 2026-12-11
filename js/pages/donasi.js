(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.donasi = function () {
    const A = window.BALAPApp, s = A.settingsLoad();
    return '<section class="grid g2"><div class="card"><h2>' + A.ic('qr') + 'Donasi lewat QRIS</h2><div class="qris"><img src="' + A.esc(s.qris || 'assets/images/qris/qris.png') + '" alt="QRIS BALAP" onerror="this.parentElement.textContent=\'Letakkan gambar QRIS di assets/images/qris/qris.png\'"></div></div>' +
      '<div class="card"><h2>' + A.ic('heart') + 'Donasi dipakai untuk apa</h2><p>Donasi masuk ke kas BALAP dan disalurkan untuk kegiatan amal.</p><p style="margin-top:12px"><a class="btn ghost sm" href="#/penyaluran">Lihat penyaluran dana</a></p><h2 style="margin-top:24px">' + A.ic('wallet') + 'Transfer bank</h2><dl class="kv"><dt>Atas nama</dt><dd>' + A.D.donasi.atasNama + '</dd><dt>Bank</dt><dd>' + A.D.donasi.bank + '</dd><dt>No. rekening</dt><dd>' + A.D.donasi.rekening + '</dd></dl></div></section>' +
      '<section class="card"><h2>' + A.ic('box') + 'Daftar donasi barang</h2><p class="card-sub">Isi formulir untuk mencatat donasi barang.</p><form class="form" id="donasiBarangForm"><div class="field"><label for="dNama">Nama donatur</label><input id="dNama" required></div><div class="field"><label for="dWa">WhatsApp</label><input id="dWa" required></div><div class="field"><label for="dBarang">Jenis barang</label><input id="dBarang" required></div><div class="field"><label for="dJumlah">Jumlah perkiraan</label><input id="dJumlah" required></div><div class="field" style="flex-basis:100%"><label for="dAlamat">Alamat / catatan</label><textarea id="dAlamat"></textarea></div><button class="btn" type="submit">Daftar donasi barang</button></form></section>';
  };
})();
