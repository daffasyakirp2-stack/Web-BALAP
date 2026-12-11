(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.dashboard = function () {
    const A = window.BALAPApp;
    const rows = A.psRows();
    const terbaik = rows[0];
    const series = [
      { name: 'Hari 1', color: '#C5162E', values: A.psKode.map(k => A.D.pendapatanPS[k][0]) },
      { name: 'Hari 2', color: '#DFA43A', values: A.psKode.map(k => A.D.pendapatanPS[k][1]) }
    ];
    return '<section class="card welcome"><div><h2>Selamat datang di BALAP, <em>Panitia</em>!</h2><p>Ringkasan bazar tahun ' + A.D.tahunIni + '. Pantau stok karung, pendapatan, dan kas di sini.</p></div><a class="btn yellow" href="#/berita">' + A.ic('news', 18) + 'Tulis berita</a></section>' +
      A.bannerHtml() +
      '<section class="grid g4">' +
        A.stat('Total karung masuk', A.totalKarung(), 'box', '#4A141B', A.totalTerbuka() + ' karung sudah dibuka') +
        A.stat('Pendapatan ' + A.D.tahunIni, A.rp(A.totalPendapatan()), 'chart', '#C5162E', 'Penjualan dan donasi') +
        A.stat('Saldo kas', A.rp(A.saldoKas()), 'wallet', '#8E2836', 'Setelah operasional dan penyaluran') +
        A.stat('Dana disalurkan', A.rp(A.totalPenyaluran()), 'heart', '#DFA43A', A.pct(A.totalPenyaluran(), A.totalPendapatan()) + '% dari pendapatan') +
      '</section>' +
      '<section class="grid g4">' +
        A.statV('Pit Stop terlaris', terbaik.judul.match(/\((.*)\)/)[1], terbaik.warna, A.rp(terbaik.nilai)) +
        A.statV('Donasi QRIS', A.rp(A.D.donasiQris), '#8A3A42') +
        A.statV('Karung belum dibuka', A.totalKarung() - A.totalTerbuka(), '#8E2836', 'Siap ditata di tenda') +
        A.statV('Pertanyaan baru', '<span id="dashUnread">' + A.unread('panitia') + '</span>', '#C5162E', 'Dari pengunjung') +
      '</section>' +
      '<section class="grid g2"><div class="card"><h2>' + A.ic('trophy') + 'Pit Stop berdasarkan pendapatan</h2>' + A.rankRows(rows, rows[0].nilai) + '</div>' +
      '<div class="card"><h2>' + A.ic('chart') + 'Pendapatan per hari</h2>' + A.legend(series) + A.barChart(A.psKode, series, 'Pendapatan per Pit Stop') + '</div></section>' +
      '<section class="card"><h2>' + A.ic('news') + 'Berita terbaru</h2>' + A.beritaList(A.semuaBerita().slice(0, 3)) + '</section>';
  };
})();
