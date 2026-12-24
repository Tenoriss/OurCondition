// Developer-editable archive data for CATATAN TERSEMBUNYI (Version 1 -> Version 2 bridge)
// Terhubung langsung dengan keempat ending sebagai empat sudut pandang terhadap satu persoalan besar.

export const HIDDEN_NOTES = [
  {
    id: 'arsip-01',
    archiveNo: 'ARSIP-01 / V1-INT',
    title: 'Evaluasi yang Tidak Terlampir',
    dateOrStatus: 'STATUS: TIDAK DIPUBLIKASIKAN',
    category: 'Evaluasi Internal',
    stamp: 'RAHASIA',
    restricted: false,
    body: [
      'Catatan ini seharusnya berada di halaman lampiran laporan akhir. Namun sebelum stempel dijatuhkan, halaman ini dilepas tanpa nomor pengganti.',
      'Pada ending "Laporan Hijau, Lapangan Sunyi", grafik di ruang rapat menampilkan garis naik sempurna dan satu bintang emas di pojok kanan atas. Tidak ada kolom yang mencatat bahwa pintu koperasi masih menghadap ke sawah kosong, dan belum ada satu pun warga yang datang sejak peresmian selesai difoto.',
      'Catatan kaki kecil di pojok bawah berbunyi: "Target tercapai tepat waktu. Pertanyaan tentang manfaatnya dipindahkan ke triwulan berikutnya."'
    ]
  },
  {
    id: 'arsip-02',
    archiveNo: 'ARSIP-02 / KOP-DS',
    title: 'Selisih Angka Koperasi & Desa',
    dateOrStatus: 'STATUS: CATATAN LAPANGAN',
    category: 'Koperasi & Warga',
    stamp: 'INTERNAL',
    restricted: false,
    body: [
      'Di atas kertas, koperasi tercatat aktif sejak hari pertama. Di lapangan, daftar nama yang muncul tidak pernah ditanyakan langsung kepada warga.',
      'Jika dibandingkan dengan ending "Lambat, Tapi Nyata", desa yang berjalan pelan justru memiliki buku catatan yang sederhana, pengurus yang dikenal warga, dan pintu yang terbuka setiap pagi. Sebaliknya, pada desa yang dikejar tenggat singkat, papan nama lebih dulu selesai daripada aturannya.',
      'Ada coretan pensil tipis di tepi dokumen: "Jika angka dikejar sebelum warga diajak bicara, siapa sebenarnya yang sedang dilayani?"'
    ]
  },
  {
    id: 'arsip-03',
    archiveNo: 'ARSIP-03 / LHN-PT',
    title: 'Peta yang Belum Pernah Diterbitkan',
    dateOrStatus: 'STATUS: MENUNGGU VERIFIKASI',
    category: 'Lahan & Perkebunan',
    stamp: 'TERTUNDA',
    restricted: false,
    body: [
      'Satu lembar peta dilipat dua dan diselipkan di balik map serah terima. Sebagian wilayah ditandai dengan garis putus-putus tanpa keterangan resmi.',
      'Pada jalur "Jalan Tengah yang Goyah", sebagian laporan menunjukkan kemajuan, sementara sebagian lain berhenti tanpa penjelasan. Di tengah kebun sawit yang diumumkan dengan angka raksasa, papan kepemilikan yang saling bertumpuk masih berdiri tanpa keputusan akhir.',
      'Di sudut kanan peta tertulis: "Perubahan status lahan dan perluasan mandat akan dibahas setelah semua laporan dianggap selesai."'
    ]
  },
  {
    id: 'arsip-04',
    archiveNo: 'ARSIP-04 / RPT-NN',
    title: 'Daftar Pertanyaan Tanpa Tanda Tangan',
    dateOrStatus: 'STATUS: TANPA NAMA PENGIRIM',
    category: 'Laporan vs Nyata',
    stamp: 'ANONIM',
    restricted: false,
    body: [
      'Seseorang meninggalkan daftar pertanyaan pendek di meja kerja sebelum ruangan dikunci. Tidak ada nama, tidak ada kop surat.',
      'Peristiwa dalam ending "Viral, Lalu Dicopot" membuktikan betapa cepatnya sebuah persoalan berganti nama: dari target bersama menjadi kesalahan "oknum". Namun berkas aslinya tetap tidak hilang — hanya dipindahkan ke laci lain.',
      'Pertanyaan terakhirnya digarisbawahi dua kali: "Jika keempat akhir cerita ini dilihat bersamaan, apakah laporan ini benar-benar selesai?"'
    ]
  },
  {
    id: 'arsip-05',
    archiveNo: 'ARSIP-05 / V2-PRE',
    title: 'Mandat Baru — Target Berikutnya',
    dateOrStatus: 'STATUS: AKSES TERBATAS',
    category: 'Jembatan Versi 2',
    stamp: 'AKSES TERBATAS',
    restricted: true,
    body: [
      'Dokumen ini tidak masuk ke dalam arsip Versi 1. Hanya dibuka setelah keempat sudut pandang (keempat ending) berhasil ditemukan.',
      'Satu meja yang tadinya hanya punya satu stempel kini mulai menerima map dari berbagai arah. Beberapa peran tidak lagi berada di balik bayangan — kali ini, bukan hanya Kiano yang harus memilih.',
      'Kalimat penutup yang tersisa hanya satu: "Tenggat 80.000 bukan akhir. Ini baru bab pertama."'
    ]
  }
];

export const SECRET_TEASER = {
  badge: 'SECRET POST-CREDIT TEASER',
  title: 'TENGGAT BERIKUTNYA SUDAH DIBUKA.',
  lines: [
    'Lampu ruangan kembali menyala.',
    'Di atas meja, sebuah map baru sudah menunggu — tanpa nama, dengan stempel yang masih basah.',
    'Dan kali ini, bukan hanya satu orang yang bisa memegang pena itu.'
  ],
  footer: 'TENGGAT 80.000 — VERSI 2 [DALAM PERSIAPAN]'
};
