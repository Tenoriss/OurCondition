// Developer-editable archive data for CATATAN TERSEMBUNYI (Version 1 -> Version 2 bridge)
// Ganti teks `body` dengan cerita final kamu kapan saja tanpa perlu mengubah komponen UI.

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
      '[Tulis isi cerita final ARSIP-01 di sini — mis. evaluasi singkat mengenai angka yang sudah diumumkan sebelum kondisi lapangan selesai diperiksa.]',
      'Catatan kaki kecil di pojok bawah berbunyi: "Jika seluruh sudut pandang sudah terbaca, periksa arsip berikutnya."'
    ]
  },
  {
    id: 'arsip-02',
    archiveNo: 'ARSIP-02 / KOP-DS',
    title: 'Selisih Angka Koperasi & Desa',
    dateOrStatus: 'TANGGAL: [MENYUSUL]',
    category: 'Koperasi & Warga',
    stamp: 'INTERNAL',
    restricted: false,
    body: [
      'Di atas kertas, koperasi tercatat aktif sejak hari pertama. Di lapangan, daftar nama yang muncul tidak pernah ditanyakan langsung kepada warga.',
      '[Tulis isi cerita final ARSIP-02 di sini — mis. perbedaan pencatatan antara laporan pusat dan kondisi riil di balai desa.]',
      'Ada coretan pensil tipis di tepi dokumen: "Siapa sebenarnya yang mengusulkan target pertama?"'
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
      '[Tulis isi cerita final ARSIP-03 di sini — mis. petunjuk mengenai status lahan yang belum selesai atau perubahan mandat.]',
      'Di sudut kanan peta tertulis: "Perubahan status akan diumumkan pada putaran berikutnya."'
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
      '[Tulis isi cerita final ARSIP-04 di sini — mis. pihak-pihak yang mulai mempertanyakan hasil dari program Versi 1.]',
      'Pertanyaan terakhirnya digarisbawahi dua kali: "Apakah laporan ini benar-benar selesai?"'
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
      'Dokumen ini tidak masuk ke dalam arsip Versi 1. Hanya dibuka jika keempat sudut pandang (Keempat Ending) telah ditemukan.',
      '[Tulis petunjuk kuat menuju Versi 2 di sini — tanpa mengungkap seluruh konflik utamanya.]',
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
