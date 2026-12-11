(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.posko = function () {
    const A = window.BALAPApp;
    const s = A.settingsLoad();
    return '<section class="grid g2"><div class="card"><h2>' + A.ic('pin') + (s.posko || A.D.posko.nama) + '</h2><dl class="kv"><dt>Alamat</dt><dd>' + (s.alamat || A.D.posko.alamat) + '</dd><dt>Jam buka</dt><dd>' + A.D.posko.jam + '</dd><dt>Hubungi</dt><dd>' + A.D.posko.kontak + '</dd><dt>WhatsApp</dt><dd>' + A.D.posko.wa + '</dd></dl></div>' +
      '<div class="card"><h2>' + A.ic('box') + 'Cara kirim barang</h2><ol class="steps"><li><span>Pilih barang yang masih layak pakai.</span></li><li><span>Hubungi penanggung jawab posko.</span></li><li><span>Antar barang ke posko BALAP.</span></li><li><span>Panitia memasukkan barang ke karung Pit Stop.</span></li></ol></div></section>';
  };
})();
