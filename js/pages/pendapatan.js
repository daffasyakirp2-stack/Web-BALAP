(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.pendapatan = function () {
    const A = window.BALAPApp;
    const tahun = A.D.pendapatanTahunLalu.concat([{ tahun: A.D.tahunIni, total: A.totalPendapatan() }]);
    const labels = tahun.map(t => String(t.tahun));
    const series = [{ name: 'Pendapatan', color: '#4A141B', colors: tahun.map((t, i) => i === tahun.length - 1 ? '#DFA43A' : '#4A141B'), values: tahun.map(t => t.total) }];
    const rows = A.psKode.map(k => ({ k, h1: A.D.pendapatanPS[k][0], h2: A.D.pendapatanPS[k][1], t: A.penjualanPS(k) }));
    return '<section class="grid g4">' + A.stat('Total pendapatan ' + A.D.tahunIni, A.rp(A.totalPendapatan()), 'chart', '#C5162E', 'Penjualan dan donasi') + A.stat('Penjualan lima PS', A.rp(A.totalPenjualan()), 'box', '#4A141B') + A.stat('Donasi QRIS', A.rp(A.D.donasiQris), 'qr', '#8A3A42') + A.stat('Rata-rata per PS', A.rp(Math.round(A.totalPenjualan() / A.psKode.length)), 'flag', '#8E2836') + '</section>' +
      '<section class="card"><h2>' + A.ic('chart') + 'Pendapatan tahunan</h2>' + A.barChart(labels, series, 'Pendapatan bazar tahunan') + '</section>' +
      '<section class="card"><h2>' + A.ic('flag') + 'Pendapatan per Pit Stop</h2><div class="table-wrap"><table><thead><tr><th>Pit Stop</th><th class="num">Hari 1</th><th class="num">Hari 2</th><th class="num">Total</th></tr></thead><tbody>' +
      rows.map(r => '<tr><td><strong>' + r.k + '</strong> ' + A.esc(A.psMap[r.k].isi) + '</td><td class="num">' + A.rp(r.h1) + '</td><td class="num">' + A.rp(r.h2) + '</td><td class="num"><strong>' + A.rp(r.t) + '</strong></td></tr>').join('') +
      '<tr><td><strong>Jumlah</strong></td><td class="num">' + A.rp(A.sum(rows.map(r => r.h1))) + '</td><td class="num">' + A.rp(A.sum(rows.map(r => r.h2))) + '</td><td class="num"><strong>' + A.rp(A.totalPenjualan()) + '</strong></td></tr></tbody></table></div></section>';
  };
})();
