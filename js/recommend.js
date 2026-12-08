/*
 * Logika rekomendasi Kedai Kopi Senja.
 * Dipakai di browser (window.Senja) dan di Node (module.exports) untuk tes.
 */
(function (root) {
  // Kategori cuaca yang dipakai aplikasi.
  var CUACA = {
    panas:   { label: "Panas Terik", ikon: "☀️", pesan: "Gerah banget! Saatnya yang dingin dan segar." },
    cerah:   { label: "Cerah",       ikon: "🌤️", pesan: "Cuaca cerah, enak buat nongkrong santai." },
    berawan: { label: "Berawan",     ikon: "☁️", pesan: "Mendung tipis, pas buat kopi yang kalem." },
    hujan:   { label: "Hujan",       ikon: "🌧️", pesan: "Hujan turun, waktunya yang hangat-hangat." },
    badai:   { label: "Badai Petir", ikon: "⛈️", pesan: "Di luar badai, mending di sini dulu sambil yang hangat." },
    sejuk:   { label: "Sejuk",       ikon: "🌬️", pesan: "Udara adem, cocok minuman hangat dan camilan." }
  };

  /*
   * Ubah data Open-Meteo (WMO weather code + suhu °C) ke kategori cuaca.
   * Referensi kode WMO: https://open-meteo.com/en/docs (bagian "WMO Weather interpretation codes").
   */
  function klasifikasiCuaca(kode, suhu) {
    if (kode >= 95) return "badai";                                   // thunderstorm
    if ((kode >= 51 && kode <= 67) || (kode >= 80 && kode <= 82)) return "hujan"; // drizzle/rain/showers
    if ((kode >= 71 && kode <= 77) || kode === 85 || kode === 86) return "sejuk"; // salju (jaga-jaga)
    if (typeof suhu === "number") {
      if (suhu < 22) return "sejuk";
      if (suhu >= 31) return "panas";
    }
    if (kode <= 1) return "cerah";                                    // clear / mainly clear
    return "berawan";                                                 // 2, 3, 45, 48 (berawan/kabut)
  }

  // PRNG kecil (mulberry32) supaya urutan seri stabil per hari, tapi bergilir antar hari.
  function acak(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6d2b79f5;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seedHariIni(tanggal) {
    var d = tanggal || new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }

  /*
   * Pilih 3 rekomendasi: idealnya 1 kopi, 1 non-kopi, 1 makanan,
   * masing-masing yang skornya tertinggi untuk cuaca tersebut.
   * Kalau satu kategori tidak punya menu yang cocok, slotnya diisi menu
   * terbaik lain yang belum terpilih. Skor sama → diundi dengan seed harian.
   */
  function rekomendasi(menu, cuaca, opsi) {
    if (!CUACA[cuaca]) throw new Error("Kategori cuaca tidak dikenal: " + cuaca);
    var jumlah = (opsi && opsi.jumlah) || 3;
    var rnd = acak((opsi && opsi.seed) != null ? opsi.seed : seedHariIni());

    var berskor = menu
      .map(function (item) {
        return { item: item, skor: (item.cocok && item.cocok[cuaca]) || 0, undian: rnd() };
      })
      .filter(function (x) { return x.skor > 0; })
      .sort(function (a, b) { return b.skor - a.skor || a.undian - b.undian; });

    var hasil = [];
    var dipakai = {};
    ["kopi", "non-kopi", "makanan"].forEach(function (kat) {
      if (hasil.length >= jumlah) return;
      for (var i = 0; i < berskor.length; i++) {
        if (berskor[i].item.kategori === kat && !dipakai[berskor[i].item.id]) {
          hasil.push(berskor[i]);
          dipakai[berskor[i].item.id] = true;
          return;
        }
      }
    });
    for (var j = 0; j < berskor.length && hasil.length < jumlah; j++) {
      if (!dipakai[berskor[j].item.id]) {
        hasil.push(berskor[j]);
        dipakai[berskor[j].item.id] = true;
      }
    }
    return hasil.map(function (x) { return x.item; });
  }

  function formatRupiah(n) {
    return "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  var api = {
    CUACA: CUACA,
    klasifikasiCuaca: klasifikasiCuaca,
    rekomendasi: rekomendasi,
    seedHariIni: seedHariIni,
    formatRupiah: formatRupiah
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Senja = api;
})(this);
