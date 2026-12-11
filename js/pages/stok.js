(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.stok = function () {
    const A = window.BALAPApp;
    const filter = A.getStokFilter();
    const cards = A.psKode.map(k => '<div class="card stat" style="--c:' + A.psMap[k].warna + '"><div><div class="stat-label">' + A.psMap[k].nama + ' (' + k + ')</div><div class="stat-value">' + A.D.karung[k].masuk + ' karung</div><div class="stat-note">' + A.D.karung[k].terbuka + ' dibuka, ' + (A.D.karung[k].masuk - A.D.karung[k].terbuka) + ' belum</div></div></div>').join('');
    let rows = '';
    A.psKode.forEach(k => {
      if (filter !== 'Semua' && filter !== k) return;
      for (let i = 1; i <= A.D.karung[k].masuk; i++) {
        const buka = i <= A.D.karung[k].terbuka;
        rows += '<tr><td><strong>' + k + '-' + String(i).padStart(2, '0') + '</strong></td><td>' + A.psMap[k].nama + '</td><td>' + A.psMap[k].isi + '</td><td><span class="pill ' + (buka ? 'g' : 'y') + '">' + (buka ? 'Sudah dibuka' : 'Belum dibuka') + '</span></td></tr>';
      }
    });
    const history = A.stockHistory();
    return '<section class="card"><h2>' + A.ic('box') + 'Stok karung per Pit Stop</h2><p class="card-sub">Pendataan berdasarkan jumlah karung, bukan jumlah barang.</p><div class="grid g4">' + cards + '</div></section>' +
      '<section class="card"><h2>' + A.ic('plus') + 'Tambah karung</h2><form class="form" id="karungForm"><div class="field"><label for="kPS">Pit Stop</label><select id="kPS">' + A.psKode.map(k => '<option>' + k + '</option>').join('') + '</select></div><div class="field"><label for="kJml">Jumlah karung</label><input id="kJml" type="number" min="1" max="200" value="1" required></div><button class="btn" type="submit">' + A.ic('plus', 18) + 'Tambah</button></form></section>' +
      '<section class="card"><h2>' + A.ic('receipt') + 'Daftar karung</h2><div class="tabs" style="margin-bottom:16px">' + ['Semua'].concat(A.psKode).map(f => '<button class="tab" data-action="stok-filter" data-f="' + f + '" aria-pressed="' + (f === filter) + '">' + f + '</button>').join('') + '</div><div class="table-wrap"><table><thead><tr><th>Nama karung</th><th>Pit Stop</th><th>Isi</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>' +
      '<section class="card"><h2>' + A.ic('receipt') + 'Riwayat perubahan stok</h2>' + (history.length ? '<div class="table-wrap"><table><thead><tr><th>Waktu</th><th>Pit Stop</th><th>Perubahan</th><th>Stok setelah</th><th>Petugas</th></tr></thead><tbody>' + history.slice().reverse().map(h => '<tr><td>' + A.esc(h.waktu) + '</td><td>' + A.esc(h.ps) + '</td><td><strong>+' + h.jumlah + ' karung</strong></td><td>' + h.setelah + ' karung</td><td>' + A.esc(h.petugas) + '</td></tr>').join('') + '</tbody></table></div>' : '<p class="empty">Belum ada perubahan stok.</p>') + '</section>';
  };
})();
