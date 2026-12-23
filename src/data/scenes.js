export const SCENES = [
  {
    act: 'BABAK 1: KOPERASI DESA',
    title: '1. Tenggat Agustus',
    setupScene: 'office',
    opening: [
      { who: 'bos', name: 'Pak Ilham', text: 'Bulan Agustus harus 20.000 koperasi berdiri. Total 80.000. Titik lokasi baru 3.200!' },
      { who: 'kamu', name: 'Kiano', text: 'Pak, tanahnya mana?' },
      { who: 'bos', name: 'Pak Ilham', text: 'Itu urusan teknis. Angkanya dulu.' }
    ],
    choices: [
      {
        key: 'A', label: 'Survei dulu, tanya warga', delta: [4, 14, 10],
        scene: 'coop_village', sfx: 'TOK TOK',
        result: 'Hanya 3.200 titik masuk laporan, atasan murung, tapi warga ikut menentukan lokasi.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Di sini saja, Mas. Dekat jalan dan pasar.' },
          { who: 'bos', name: 'Pak Ilham', text: 'Kok pelan sekali...' }
        ]
      },
      {
        key: 'B', label: 'Pakai tanah kosong terdekat', delta: [18, -12, -6],
        scene: 'coop_forest', sfx: 'WUSSS!',
        result: 'Angka melesat, bangunan berdiri di tengah hutan.',
        react: [
          { who: 'bos', name: 'Pak Ilham', text: 'Lihat grafiknya! Naik terus!' },
          { who: 'kamu', name: 'Kiano', text: 'Pak, ini hutan...' }
        ]
      },
      {
        key: 'C', label: 'Bangun di mana saja: tepi jurang, sebelah kuburan', delta: [22, -20, -10],
        scene: 'coop_graveyard', sfx: 'HAH?!',
        result: 'Laporan hijau, anggota DPR bertanya kenapa koperasi di hutan hingga kuburan.',
        react: [
          { who: 'bos', name: 'Pak Ilham', text: 'Strategis! Tenang, ada yang jaga.' },
          { who: 'kamu', name: 'Kiano', text: 'Yang jaga... penghuni sebelah?' }
        ]
      }
    ]
  },
  {
    act: 'BABAK 1: KOPERASI DESA',
    title: '2. Siapa Pengurusnya?',
    setupScene: 'village_hall',
    opening: [
      { who: 'kades', name: 'Pak Kades', text: 'Rapat anggota makan waktu berminggu-minggu, Mas.' },
      { who: 'kamu', name: 'Kiano', text: 'Lalu bagaimana, Pak?' }
    ],
    choices: [
      {
        key: 'A', label: 'Rapat terbuka libatkan BPD', delta: [3, 14, 14],
        scene: 'meeting_circle', sfx: 'RAMAI!',
        result: 'Lambat dan riuh, tapi pengurusnya dikenal warga.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Saya usul Bu Ratmi, jujur orangnya.' },
          { who: 'kades', name: 'Pak Kades', text: 'Baik, kita voting.' }
        ]
      },
      {
        key: 'B', label: 'Kades tunjuk ketua sekaligus pengawas, aklamasi lima menit', delta: [16, -10, -14],
        scene: 'sign_kades', sfx: 'SAH!',
        result: 'Selesai sebelum kopi dingin, warga baru tahu desanya punya koperasi dari papan nama.',
        react: [
          { who: 'kades', name: 'Pak Kades', text: 'Setuju semua? Tidak ada? Aklamasi.' },
          { who: 'sari', name: 'Bu Sari', text: 'Koperasi apa, Pak?' }
        ]
      },
      {
        key: 'C', label: 'Salin daftar anggota dari kelompok tani lama', delta: [14, -14, -8],
        scene: 'sign_100', sfx: 'CTRL+C',
        result: 'Anggota 100 orang, separuhnya perangkat desa.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Nama saya ada? Saya tidak pernah daftar.' },
          { who: 'kades', name: 'Pak Kades', text: 'Formalitas, Bu.' }
        ]
      }
    ]
  },
  {
    act: 'BABAK 1: KOPERASI DESA',
    title: '3. Uang dan Jaminan',
    setupScene: 'bank',
    opening: [
      { who: 'bos', name: 'Pak Ilham', text: 'Bank mau cair, asal ada jaminan.' },
      { who: 'kamu', name: 'Kiano', text: 'Jaminannya apa, Pak?' },
      { who: 'bos', name: 'Pak Ilham', text: 'Dana Desa kan ada.' }
    ],
    choices: [
      {
        key: 'A', label: 'Dana Desa jadi jaminan', delta: [20, -12, -12],
        scene: 'coins_broken_bridge', sfx: 'KRAKK!',
        result: 'Modal cair, kalau macet yang menanggung anggaran jalan, jembatan, sekolah desa.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Jembatannya kapan diperbaiki?' },
          { who: 'bos', name: 'Pak Ilham', text: 'Nanti, setelah koperasi untung.' }
        ]
      },
      {
        key: 'B', label: 'Mulai kecil dari simpanan anggota', delta: [4, 12, 10],
        scene: 'coins_good_bridge', sfx: 'CRING',
        result: 'Modal kecil tapi tiap rupiah punya pemilik.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Uang saya jelas dipakai apa.' },
          { who: 'bos', name: 'Pak Ilham', text: 'Ini tidak bisa dipamerkan...' }
        ]
      },
      {
        key: 'C', label: 'Minta tambahan anggaran, jaminan dibahas belakangan', delta: [10, -6, -4],
        scene: 'sign_followup', sfx: 'STEMPEL',
        result: 'Anggaran disetujui, soal jaminan dicatat sebagai "tindak lanjut".',
        react: [
          { who: 'bos', name: 'Pak Ilham', text: 'Masalah selesai, tinggal dicatat.' },
          { who: 'kamu', name: 'Kiano', text: 'Dicatat di mana?' }
        ]
      }
    ]
  },
  {
    act: 'BABAK 1: KOPERASI DESA',
    title: '4. Hari Peresmian',
    setupScene: 'coop_village',
    opening: [
      { who: 'bos', name: 'Pak Ilham', text: 'Foto harus cantik. Sudut kamera dari kiri.' },
      { who: 'kamu', name: 'Kiano', text: 'Isinya belum ada, Pak.' }
    ],
    choices: [
      {
        key: 'A', label: 'Cat merah putih, spanduk raksasa', delta: [18, -12, -6],
        scene: 'banner_backwards', sfx: 'CEKREK!',
        result: 'Foto indah, pintu membelakangi jalan, tidak ada yang mampir.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Pintunya kok ke sawah?' },
          { who: 'bos', name: 'Pak Ilham', text: 'Itu konsep.' }
        ]
      },
      {
        key: 'B', label: 'Tunda sampai ada stok, manajer, pembeli', delta: [-2, 14, 8],
        scene: 'coop_queue', sfx: 'NGANTRI',
        result: 'Atasan kecewa, esok harinya ibu-ibu benar-benar belanja.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Minyaknya ada, berasnya ada.' },
          { who: 'bos', name: 'Pak Ilham', text: 'Fotonya kurang meriah...' }
        ]
      },
      {
        key: 'C', label: 'Kirim calon manajer ke pelatihan bergaya barak', delta: [10, -8, -12],
        scene: 'barracks', sfx: 'SIAP!',
        result: 'Calon pengelola koperasi berbaris pagi hari.',
        react: [
          { who: 'manajer', name: 'Calon Manajer', text: 'Siap! Hitung harga beras, Pak!' },
          { who: 'kamu', name: 'Kiano', text: 'Ini kursus koperasi apa baris-berbaris?' }
        ]
      }
    ]
  },
  {
    act: 'BABAK 2: LAHAN SITAAN',
    title: '5. Serah Terima Jutaan Hektare',
    setupScene: 'palm_field',
    opening: [
      { who: 'bos', name: 'Pak Ilham', text: 'Seluruhnya diserahkan ke PT Palma Nusa Raya, BUMAG kita.' },
      { who: 'kamu', name: 'Kiano', text: 'Berapa hektare, Pak?' },
      { who: 'bos', name: 'Pak Ilham', text: 'Banyak. Sekali.' }
    ],
    choices: [
      {
        key: 'A', label: 'Umumkan "4,2 juta hektare!", verifikasi menyusul', delta: [20, -12, -8],
        scene: 'palm_barren_sign', sfx: 'WOW!',
        result: 'Dari 1,7 juta ha yang terverifikasi baru sekitar 43% yang benar-benar kebun sawit.',
        react: [
          { who: 'kamu', name: 'Kiano', text: 'Sisanya ladang kosong, Pak.' },
          { who: 'bos', name: 'Pak Ilham', text: "Itu 'potensi'." }
        ]
      },
      {
        key: 'B', label: 'Verifikasi per bidang, publikasikan daftar dan peta', delta: [4, 14, 12],
        scene: 'palm_flags', sfx: 'CENTANG',
        result: 'Angka mengecil dan jujur, bisa diperiksa publik.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Akhirnya ada petanya.' },
          { who: 'bos', name: 'Pak Ilham', text: 'Kecil sekali angkanya...' }
        ]
      },
      {
        key: 'C', label: 'Serahkan hampir semuanya ke BUMAG tanpa lelang', delta: [18, -16, -12],
        scene: 'palm_dense_bumn', sfx: 'SIKAT',
        result: 'Sekitar dua pertiga ke BUMAG, sekitar seperlima untuk dipulihkan.',
        react: [
          { who: 'kamu', name: 'Kiano', text: 'Yang dipulihkan cuma segini?' },
          { who: 'bos', name: 'Pak Ilham', text: 'Itu tahap awal.' }
        ]
      }
    ]
  },
  {
    act: 'BABAK 2: LAHAN SITAAN',
    title: '6. Dasar Hukumnya Mana?',
    setupScene: 'palm_truck',
    opening: [
      { who: 'kamu', name: 'Kiano', text: 'Pak, panennya jalan. Peraturannya belum ada.' },
      { who: 'bos', name: 'Pak Ilham', text: 'Aturan itu bisa menyusul.' }
    ],
    choices: [
      {
        key: 'A', label: 'Hentikan sampai dasar hukum lengkap', delta: [-2, 14, 8],
        scene: 'palm_permit_ok', sfx: 'STOP',
        result: 'Panen tertunda, auditor tidur nyenyak.',
        react: [
          { who: 'bos', name: 'Pak Ilham', text: 'Kamu bikin target mundur!' },
          { who: 'kamu', name: 'Kiano', text: 'Tapi aman, Pak.' }
        ]
      },
      {
        key: 'B', label: 'Jalan terus, aturan terbit belakangan', delta: [16, -12, -10],
        scene: 'palm_pp_later', sfx: 'BRUUM',
        result: 'Aturan eksplisit terbit berbulan-bulan setelah penyerahan berjalan.',
        react: [
          { who: 'bos', name: 'Pak Ilham', text: 'Sudah ada dasar hukumnya, kan?' },
          { who: 'kamu', name: 'Kiano', text: 'Sekarang, ya. Tadi belum.' }
        ]
      },
      {
        key: 'C', label: 'Terbitkan penugasan baru yang memperluas mandat', delta: [12, -8, -4],
        scene: 'palm_food_mandate', sfx: 'PLOP!',
        result: 'Mandat melebar ke pangan dan bioetanol di lahan sitaan.',
        react: [
          { who: 'bos', name: 'Pak Ilham', text: 'Sekalian bioetanol!' },
          { who: 'kamu', name: 'Kiano', text: 'Tadi katanya pemulihan hutan...' }
        ]
      }
    ]
  },
  {
    act: 'BABAK 2: LAHAN SITAAN',
    title: '7. Papan di Tengah Kebun',
    setupScene: 'palm_flags',
    opening: [
      { who: 'sari', name: 'Bu Sari', text: 'Kebun ini punya kakek saya, Mas.' },
      { who: 'kamu', name: 'Kiano', text: 'Di sini ada papan BUMAG dan papan satgas...' }
    ],
    choices: [
      {
        key: 'A', label: 'Duduk bersama warga, petakan klaim ulayat', delta: [2, 16, 16],
        scene: 'meeting_palm', sfx: 'MUFAKAT',
        result: 'Pemetaan lama, tapi warga untuk pertama kali ditanya.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Batas kebunnya di sini, Mas.' },
          { who: 'kamu', name: 'Kiano', text: 'Kita catat dan tandai bersama.' }
        ]
      },
      {
        key: 'B', label: 'Pasang papan tambahan (BUMAG, satgas, koperasi mitra)', delta: [14, -10, -12],
        scene: 'four_signs', sfx: 'JEDUG!',
        result: 'Satu kebun, tiga papan, tiga angka luas.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Papannya makin banyak, kebunnya makin jauh.' },
          { who: 'kamu', name: 'Kiano', text: 'Maaf, Bu.' }
        ]
      },
      {
        key: 'C', label: 'Kerja sama operasi dengan mitra swasta, warga disuruh berunding', delta: [16, -12, -14],
        scene: 'kso_truck', sfx: 'HEI!',
        result: 'Warga berunding dari nol, sebagian memanen buah di lahan sengketa.',
        react: [
          { who: 'bos', name: 'Pak Ilham', text: 'Silakan bernegosiasi dengan mitra baru.' },
          { who: 'sari', name: 'Bu Sari', text: 'Kenapa selalu mulai dari awal?' }
        ]
      }
    ]
  },
  {
    act: 'BABAK 2: LAHAN SITAAN',
    title: '8. Koperasi Masuk Sawit',
    setupScene: 'factory_one',
    opening: [
      { who: 'bos', name: 'Pak Ilham', text: 'Delapan belas pabrik koperasi! Minyak goreng sendiri!' },
      { who: 'kamu', name: 'Kiano', text: 'Bahan bakunya dari mana, Pak?' },
      { who: 'bos', name: 'Pak Ilham', text: 'Dari... sawit.' }
    ],
    choices: [
      {
        key: 'A', label: 'Umumkan 18 pabrik koperasi, sebut "hilirisasi"', delta: [20, -14, -8],
        scene: 'factory_three', sfx: 'KEPUL!',
        result: 'Petani swadaya bertanya apakah pabrik koperasi berebut buah dengan mereka.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Buah saya dijual ke mana nanti?' },
          { who: 'bos', name: 'Pak Ilham', text: 'Ke pabrik kita. Insya Allah.' }
        ]
      },
      {
        key: 'B', label: 'Mulai satu koperasi sehat bermitra dengan petani, evaluasi terbuka', delta: [4, 14, 12],
        scene: 'factory_one', sfx: 'PAS!',
        result: 'Hanya satu pabrik kecil, petani tahu persis hitungannya.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Hitungannya terbuka, kami boleh lihat.' },
          { who: 'bos', name: 'Pak Ilham', text: 'Cuma satu pabrik?' }
        ]
      },
      {
        key: 'C', label: 'Tempel logo koperasi di semua truk dulu, izin menyusul', delta: [12, -10, -8],
        scene: 'kopdes_truck', sfx: 'TIIIN!',
        result: 'Truk berlogo koperasi mengangkut sawit padahal operasional resmi koperasi belum dimulai.',
        react: [
          { who: 'sari', name: 'Bu Sari', text: 'Itu truk koperasi? Koperasinya belum buka.' },
          { who: 'bos', name: 'Pak Ilham', text: 'Latihan.' }
        ]
      }
    ]
  }
];

export const FACTS = [
  'Target 80.000 koperasi; kritik soal Dana Desa sebagai jaminan, lokasi di hutan dan dekat kuburan (DPR, Juni 2026), pengurus ditunjuk kades, pintu menghadap sawah, pelatihan manajer bergaya militer (YLBHI, Juli 2026).',
  'Dari lahan sitaan sekitar 6,2 juta ha, sekitar 68% (4,23 juta ha) ke BUMAG pengelola dan sekitar 18% (1,14 juta ha) ke kementerian kehutanan; dari 1,7 juta ha terverifikasi hingga Juli 2026, sekitar 730.000 ha (43%) terkonfirmasi kebun sawit.',
  'PP yang eksplisit mengatur penyerahan lahan ke BUMAG terbit tujuh bulan setelah penyitaan dan penyerahan berjalan; mandat meluas ke jagung, kedelai, singkong untuk bioetanol.',
  'Rencana 10 sampai 18 pabrik CPO koperasi pada 2027; truk berlogo koperasi mengangkut sawit di Rokan Hulu, Desember 2026, saat operasional koperasi setempat belum dimulai.'
];
