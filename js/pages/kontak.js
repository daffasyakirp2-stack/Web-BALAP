(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.kontak = function () {
    const A = window.BALAPApp;
    return '<section class="card"><h2>' + A.ic('phone') + 'Kontak person</h2><p class="card-sub">Hubungi panitia sesuai keperluan.</p><div class="grid g3">' +
      A.D.kontak.map(k => '<div class="card person" style="box-shadow:none;border:1px solid var(--line)"><div class="avatar">' + A.ic('user', 24) + '</div><div><small>' + A.esc(k.peran) + '</small><strong>' + A.esc(k.nama) + '</strong><p>' + A.esc(k.wa) + '</p></div></div>').join('') + '</div></section>';
  };
})();
