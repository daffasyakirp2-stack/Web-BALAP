(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.laporan = function () {
    const A = window.BALAPApp;
    const pilihan = A.getLapPilih();
    return '<section class="card"><h2>' + A.ic('file') + 'Unduh laporan</h2><p class="card-sub">Pilih laporan, lalu unduh sebagai PDF atau Word.</p><div class="tabs" style="margin-bottom:16px">' +
      A.LAP.map(l => '<button class="tab" data-action="lap-pilih" data-r="' + l[0] + '" aria-pressed="' + (l[0] === pilihan) + '">' + l[1] + '</button>').join('') +
      '</div><div class="form"><button class="btn" data-action="lap-pdf">' + A.ic('download', 18) + 'Unduh PDF</button><button class="btn ghost" data-action="lap-doc">' + A.ic('download', 18) + 'Unduh Word</button></div></section>' +
      '<section class="card"><h2>' + A.ic('receipt') + 'Pratinjau</h2><div class="paper">' + A.laporanHtml(pilihan, true) + '</div></section>';
  };
})();
