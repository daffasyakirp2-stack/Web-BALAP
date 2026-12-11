/* BALAP - data contoh
   Semua angka di sini hanya CONTOH untuk tampilan.
   Nanti diganti dengan data dari database.
   Teks dalam kurung siku [ ] adalah isian yang belum diketahui. */

const BALAP = {
  /* Nama penyelenggara diambil dari logo BALAP. Ubah kalau kurang tepat. */
  organisasi: 'Jannah Racer',
  slogan: 'High Quality Moms',
  /* Ubah ke false kalau data sudah asli. Laporan PDF dan Word memuat catatan "data contoh" selama ini true. */
  dataContoh: true,

  info: {
    tanggal: '[TANGGAL BAZAR]',
    lokasi: '[NAMA LOKASI]',
    jam: '[JAM BUKA] sampai [JAM TUTUP]'
  },

  pitstops: [
    { kode: 'PS1', nama: 'Pit Stop 1', isi: 'Pakaian', warna: '#B3001B', deskripsi: 'Tenda pakaian pertama.' },
    { kode: 'PS2', nama: 'Pit Stop 2', isi: 'Pakaian', warna: '#0B4EA2', deskripsi: 'Tenda pakaian kedua.' },
    { kode: 'PS3', nama: 'Pit Stop 3', isi: 'Pakaian', warna: '#F2B800', deskripsi: 'Tenda pakaian ketiga.' },
    { kode: 'PS4', nama: 'Pit Stop 4', isi: 'Barang lain-lain', warna: '#15171A', deskripsi: 'Mainan, buku, alat masak, pecah belah, tas, sepatu, dan pernak-pernik acak.' },
    { kode: 'PS5', nama: 'Pit Stop 5', isi: 'Barang khusus', warna: '#1C7C45', deskripsi: 'Barang khusus, aneka kebutuhan, dan kategori tambahan.' }
  ],

  kategoriPS4: ['Mainan', 'Buku', 'Alat masak', 'Pecah belah', 'Tas', 'Sepatu', 'Pernak-pernik acak'],

  /* Stok dihitung per karung, bukan per barang.
     masuk = jumlah karung yang diterima, terbuka = karung yang sudah dibuka di tenda. */
  karung: {
    PS1: { masuk: 42, terbuka: 30 },
    PS2: { masuk: 38, terbuka: 28 },
    PS3: { masuk: 40, terbuka: 31 },
    PS4: { masuk: 26, terbuka: 18 },
    PS5: { masuk: 20, terbuka: 12 }
  },

  /* Pendapatan penjualan tahun ini: [hari 1, hari 2] */
  pendapatanPS: {
    PS1: [3100000, 2400000],
    PS2: [2800000, 2100000],
    PS3: [3300000, 2600000],
    PS4: [1900000, 1500000],
    PS5: [1200000, 900000]
  },

  donasiQris: 1250000,
  saldoAwal: 3000000,

  /* Pendapatan tahun-tahun sebelumnya. Tahun berjalan dihitung dari data di atas. */
  pendapatanTahunLalu: [
    { tahun: 2022, total: 9800000 },
    { tahun: 2023, total: 12400000 },
    { tahun: 2024, total: 14100000 },
    { tahun: 2025, total: 16900000 }
  ],
  tahunIni: 2026,

  operasional: [
    { tgl: 'Persiapan', ket: 'Sewa tenda dan perlengkapan', jumlah: 1800000 },
    { tgl: 'Persiapan', ket: 'Cetak banner dan spanduk', jumlah: 600000 },
    { tgl: 'Persiapan', ket: 'Karung dan label nama Pit Stop', jumlah: 350000 },
    { tgl: 'Hari 1', ket: 'Konsumsi relawan', jumlah: 475000 },
    { tgl: 'Hari 2', ket: 'Konsumsi relawan', jumlah: 475000 }
  ],

  penyaluran: [
    { penerima: 'Panti asuhan [NAMA PANTI]', jumlah: 8000000, ket: 'Kebutuhan sehari-hari anak asuh', warna: '#B3001B' },
    { penerima: 'Beasiswa anak [NAMA SEKOLAH]', jumlah: 4000000, ket: 'Biaya sekolah', warna: '#0B4EA2' },
    { penerima: 'Bantuan korban bencana [NAMA LOKASI]', jumlah: 3000000, ket: 'Bantuan logistik', warna: '#F2B800' },
    { penerima: 'Kegiatan sosial lingkungan', jumlah: 1750000, ket: 'Kegiatan sosial [NAMA KEGIATAN]', warna: '#15171A' }
  ],

  berita: [
    { id: 1, label: 'Pengumuman', judul: 'Posko penerimaan barang dibuka', isi: 'Barang layak pakai bisa diantar ke posko BALAP. Lihat menu Posko dan Kirim Barang untuk alamat dan kontaknya.', tanggal: '[TANGGAL]' },
    { id: 2, label: 'Info', judul: 'Pembagian lima Pit Stop', isi: 'PS1 sampai PS3 untuk pakaian. PS4 dan PS5 untuk barang lain-lain dan kategori khusus.', tanggal: '[TANGGAL]' },
    { id: 3, label: 'Penting', judul: 'Rapat panitia persiapan bazar', isi: 'Seluruh koordinator Pit Stop diharapkan hadir pada [JAM] di [TEMPAT RAPAT].', tanggal: '[TANGGAL]' },
    { id: 4, label: 'Info', judul: 'Karung stok diberi nama Pit Stop', isi: 'Setiap karung ditulis nama Pit Stop-nya supaya tidak tertukar saat penataan di tenda.', tanggal: '[TANGGAL]' }
  ],

  kontak: [
    { nama: '[NAMA KETUA PANITIA]', peran: 'Ketua panitia', wa: '[NOMOR WHATSAPP]' },
    { nama: '[NAMA BENDAHARA]', peran: 'Bendahara', wa: '[NOMOR WHATSAPP]' },
    { nama: '[NAMA KOORDINATOR PS1]', peran: 'Koordinator PS1', wa: '[NOMOR WHATSAPP]' },
    { nama: '[NAMA KOORDINATOR PS2]', peran: 'Koordinator PS2', wa: '[NOMOR WHATSAPP]' },
    { nama: '[NAMA KOORDINATOR PS3]', peran: 'Koordinator PS3', wa: '[NOMOR WHATSAPP]' },
    { nama: '[NAMA KOORDINATOR PS4]', peran: 'Koordinator PS4', wa: '[NOMOR WHATSAPP]' },
    { nama: '[NAMA KOORDINATOR PS5]', peran: 'Koordinator PS5', wa: '[NOMOR WHATSAPP]' }
  ],

  posko: {
    nama: 'Posko BALAP',
    alamat: '[ALAMAT POSKO]',
    jam: '[HARI DAN JAM POSKO BUKA]',
    kontak: '[NAMA PENANGGUNG JAWAB POSKO]',
    wa: '[NOMOR WHATSAPP POSKO]'
  },

  donasi: {
    atasNama: '[NAMA REKENING BALAP]',
    bank: '[NAMA BANK]',
    rekening: '[NOMOR REKENING]'
  }
};