// libur.js - Tanggal merah nasional Indonesia (SKB 3 Menteri)
// Taruh file ini sejajar dengan index.html, sama seperti firebase.js / yasin.ttf
// Cara pakai di index.html, tambahkan sebelum script utama:
//   <script src="libur.js"></script>
// Lalu di kode kalender tinggal cek:
//   window.TANGGAL_MERAH["2026-01-01"] -> "Tahun Baru Masehi"
// Minggu TIDAK perlu ada di file ini, karena Minggu dihitung langsung
// di kalender pakai getDay() === 0.
//
// Format key: "YYYY-MM-DD" -> "Nama libur"
// 2026: 17 libur nasional + 8 cuti bersama
// 2027: 18 libur nasional + 8 cuti bersama
// Kalau ada revisi SKB, edit file ini saja, tidak perlu utak-atik index.html.

window.HARI_LIBUR = {
  // ===== 2026 - Libur Nasional =====
  "2026-01-01": "Tahun Baru Masehi",
  "2026-01-16": "Isra Mikraj Nabi Muhammad SAW",
  "2026-02-17": "Tahun Baru Imlek 2577 Kongzili",
  "2026-03-19": "Hari Suci Nyepi (Tahun Baru Saka 1948)",
  "2026-03-21": "Hari Raya Idul Fitri 1447 H",
  "2026-03-22": "Hari Raya Idul Fitri 1447 H",
  "2026-04-03": "Wafat Yesus Kristus",
  "2026-04-05": "Hari Kebangkitan Yesus Kristus (Paskah)",
  "2026-05-01": "Hari Buruh Internasional",
  "2026-05-14": "Kenaikan Yesus Kristus",
  "2026-05-27": "Hari Raya Idul Adha 1447 H",
  "2026-05-31": "Hari Raya Waisak 2570 BE",
  "2026-06-01": "Hari Lahir Pancasila",
  "2026-06-16": "Tahun Baru Islam 1448 H",
  "2026-08-17": "Hari Proklamasi Kemerdekaan RI",
  "2026-08-25": "Maulid Nabi Muhammad SAW",
  "2026-12-25": "Hari Raya Natal",

  // ===== 2027 - Libur Nasional =====
  "2027-01-01": "Tahun Baru Masehi",
  "2027-01-05": "Isra Mikraj Nabi Muhammad SAW",
  "2027-02-06": "Tahun Baru Imlek 2578 Kongzili",
  "2027-03-08": "Hari Suci Nyepi (Tahun Baru Saka 1949)",
  "2027-03-10": "Hari Raya Idul Fitri 1448 H",
  "2027-03-11": "Hari Raya Idul Fitri 1448 H",
  "2027-03-26": "Wafat Yesus Kristus",
  "2027-03-28": "Hari Kebangkitan Yesus Kristus (Paskah)",
  "2027-05-01": "Hari Buruh Internasional",
  "2027-05-06": "Kenaikan Yesus Kristus",
  "2027-05-17": "Hari Raya Idul Adha 1448 H",
  "2027-05-20": "Hari Raya Waisak 2571 BE",
  "2027-06-01": "Hari Lahir Pancasila",
  "2027-06-06": "Tahun Baru Islam 1449 H",
  "2027-08-15": "Maulid Nabi Muhammad SAW",
  "2027-08-17": "Hari Proklamasi Kemerdekaan RI",
  "2027-12-25": "Hari Raya Natal",
  "2027-12-26": "Isra Mikraj Nabi Muhammad SAW"
};

window.CUTI_BERSAMA = {
  // ===== 2026 - Cuti Bersama =====
  "2026-02-16": "Cuti Bersama - Tahun Baru Imlek",
  "2026-03-18": "Cuti Bersama - Hari Suci Nyepi",
  "2026-03-20": "Cuti Bersama - Idul Fitri",
  "2026-03-23": "Cuti Bersama - Idul Fitri",
  "2026-03-24": "Cuti Bersama - Idul Fitri",
  "2026-05-15": "Cuti Bersama - Kenaikan Yesus Kristus",
  "2026-05-28": "Cuti Bersama - Idul Adha",
  "2026-12-24": "Cuti Bersama - Natal",

  // ===== 2027 - Cuti Bersama =====
  "2027-02-05": "Cuti Bersama - Tahun Baru Imlek",
  "2027-03-09": "Cuti Bersama - Idul Fitri",
  "2027-03-12": "Cuti Bersama - Idul Fitri",
  "2027-03-15": "Cuti Bersama - Idul Fitri",
  "2027-03-25": "Cuti Bersama - Wafat Yesus Kristus",
  "2027-05-18": "Cuti Bersama - Idul Adha",
  "2027-05-19": "Cuti Bersama - Waisak",
  "2027-12-24": "Cuti Bersama - Natal"
};

// Gabungan, ini yang dipakai kalender untuk cek tanggal merah.
// Minggu tetap dicek terpisah pakai getDay() === 0.
window.TANGGAL_MERAH = Object.assign({}, window.HARI_LIBUR, window.CUTI_BERSAMA);
