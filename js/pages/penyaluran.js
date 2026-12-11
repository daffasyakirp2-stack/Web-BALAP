(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.penyaluran = function () {
    const A = window.BALAPApp;
    const pend = A.totalPendapatan(), ops = A.totalOperasional(), sal = A.totalPenyaluran(), sisa = pend - ops - sal;
    return '<section class="card"><h2>' + A.ic('heart') + 'Uang hasil bazar dipakai untuk apa</h2><p class="card-sub">Dari pendapatan ' + A.rp(pend) + ' pada bazar ' + A.D.tahunIni + '.</p>' +
      '<div class="stack"><i style="--c:#DFA43A;width:' + A.pct(sal, pend) + '%"></i><i style="--c:#4A141B;width:' + A.pct(ops, pend) + '%"></i><i style="--c:#8E2836;width:' + (100 - A.pct(sal, pend) - A.pct(ops, pend)) + '%"></i></div></section>' +
      '<section class="grid g2"><div class="card"><h2>' + A.ic('heart') + 'Penerima dana</h2>' + A.rankRows(A.D.penyaluran.map(p => ({ judul: p.penerima, ket: p.ket, nilai: p.jumlah, warna: p.warna, dark: p.warna === '#DFA43A' })), Math.max.apply(null, A.D.penyaluran.map(p => p.jumlah))) + '</div>' +
      '<div class="card"><h2>' + A.ic('receipt') + 'Biaya kegiatan</h2><div class="table-wrap"><table><thead><tr><th>Waktu</th><th>Keterangan</th><th class="num">Jumlah</th></tr></thead><tbody>' + A.D.operasional.map(o => '<tr><td>' + A.esc(o.tgl) + '</td><td>' + A.esc(o.ket) + '</td><td class="num">' + A.rp(o.jumlah) + '</td></tr>').join('') + '<tr><td colspan="2"><strong>Jumlah</strong></td><td class="num"><strong>' + A.rp(ops) + '</strong></td></tr></tbody></table></div></div></section>';
  };
})();
