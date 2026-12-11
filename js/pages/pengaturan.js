(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.pengaturan = function () {
    const A = window.BALAPApp;
    if (A.getSessionRole() !== 'admin') return '<section class="card"><h2>' + A.ic('x') + 'Akses ditolak</h2><p>Hanya akun admin yang dapat mengubah pengaturan website.</p></section>';
    const s = A.settingsLoad();
    const logo = s.logo || 'assets/images/logo.jpg';
    const banner = s.banner || 'assets/images/banner/banner.jpg';
    const qris = s.qris || 'assets/images/qris/qris.png';
    return '<section class="card"><h2>' + A.ic('plus') + 'Pengaturan website</h2><p class="card-sub">Admin dapat mengunggah atau mengganti logo, banner, dan QRIS.</p><form class="form" id="settingsForm">' +
      '<div class="image-settings">' +
        '<div class="image-setting"><div class="image-setting-head"><strong>Logo</strong><small>Maks. 1 MB</small></div><img id="logoPreview" src="' + A.esc(logo) + '" alt="Pratinjau logo"><input id="sLogoFile" type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml"><input id="sLogo" type="hidden" value="' + A.esc(logo) + '"></div>' +
        '<div class="image-setting"><div class="image-setting-head"><strong>Banner</strong><small>Maks. 1 MB</small></div><img id="bannerPreview" src="' + A.esc(banner) + '" alt="Pratinjau banner"><input id="sBannerFile" type="file" accept="image/jpeg,image/png,image/webp"><input id="sBanner" type="hidden" value="' + A.esc(banner) + '"></div>' +
        '<div class="image-setting"><div class="image-setting-head"><strong>QRIS</strong><small>Maks. 1 MB</small></div><img id="qrisPreview" src="' + A.esc(qris) + '" alt="Pratinjau QRIS"><input id="sQrisFile" type="file" accept="image/jpeg,image/png,image/webp"><input id="sQris" type="hidden" value="' + A.esc(qris) + '"></div>' +
      '</div>' +
      '<div class="field"><label for="sPosko">Nama posko</label><input id="sPosko" value="' + A.esc(s.posko || A.D.posko.nama) + '"></div><div class="field" style="flex-basis:100%"><label for="sAlamat">Alamat posko</label><input id="sAlamat" value="' + A.esc(s.alamat || A.D.posko.alamat) + '"></div>' +
      '<div class="field"><label for="sCp">Kontak person</label><input id="sCp" value="' + A.esc(s.cp || A.D.kontak[0].nama) + '"></div><div class="field"><label for="sWa">WhatsApp</label><input id="sWa" value="' + A.esc(s.wa || A.D.kontak[0].wa) + '"></div><button class="btn" type="submit">Simpan pengaturan</button></form></section>' +
      '<section class="card"><h2>' + A.ic('download') + 'Database dan cadangan</h2><p class="card-sub">Ekspor JSON sebagai cadangan data.</p><button class="btn" data-action="backup-data">Ekspor data JSON</button> <button class="btn ghost" data-action="print-backup-guide">Panduan database</button></section>';
  };
})();
