(function () {
  window.BALAPPages = window.BALAPPages || {};
  window.BALAPPages.donatur = function () {
    const A = window.BALAPApp, rows = A.barangDonasi();
    return '<section class="card"><h2>' + A.ic('heart') + 'Pendaftaran donasi barang</h2><form class="form" id="donasiBarangForm"><div class="field"><label for="dNama">Nama donatur</label><input id="dNama" required></div><div class="field"><label for="dWa">WhatsApp</label><input id="dWa" required></div><div class="field"><label for="dBarang">Jenis barang</label><input id="dBarang" required></div><div class="field"><label for="dJumlah">Jumlah perkiraan</label><input id="dJumlah" required></div><div class="field" style="flex-basis:100%"><label for="dAlamat">Alamat / catatan</label><textarea id="dAlamat"></textarea></div><button class="btn" type="submit">Daftarkan donasi</button></form></section>' +
      '<section class="card"><h2>' + A.ic('box') + 'Data donatur</h2>' + (rows.length ? '<div class="table-wrap"><table><thead><tr><th>Nama</th><th>WhatsApp</th><th>Barang</th><th>Jumlah</th><th>Status</th><th>Waktu</th></tr></thead><tbody>' + rows.map(d => '<tr><td><strong>' + A.esc(d.nama) + '</strong></td><td>' + A.esc(d.wa) + '</td><td>' + A.esc(d.barang) + '</td><td>' + A.esc(d.jumlah) + '</td><td><span class="pill ' + (d.status === 'Diterima' ? 'g' : 'y') + '">' + A.esc(d.status) + '</span></td><td>' + A.esc(d.waktu) + '</td></tr>').join('') + '</tbody></table></div>' : '<p class="empty">Belum ada donatur barang.</p>') + '</section>';
  };
})();
