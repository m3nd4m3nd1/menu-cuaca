/*
 * Data menu DUMMY Kedai Kopi Senja.
 * Ganti isi array ini dengan menu asli kalau sudah ada.
 *
 * Field:
 *   id        : unik
 *   nama      : nama menu
 *   kategori  : "kopi" | "non-kopi" | "makanan"
 *   suhu      : "panas" | "dingin" | "-" (untuk makanan)
 *   harga     : rupiah
 *   deskripsi : satu kalimat
 *   cocok     : daftar kategori cuaca yang cocok, dengan bobot 1–3
 *               (3 = paling cocok). Kategori cuaca ada di js/recommend.js.
 */
(function (root) {
  var MENU = [
    // ---------- KOPI PANAS ----------
    { id: "k01", nama: "Kopi Tubruk Senja", kategori: "kopi", suhu: "panas", harga: 15000,
      deskripsi: "Robusta Temanggung diseduh tubruk, pahit tegas, gula aren terpisah.",
      cocok: { hujan: 3, badai: 3, sejuk: 2, berawan: 1 } },
    { id: "k02", nama: "Cappuccino Jingga", kategori: "kopi", suhu: "panas", harga: 28000,
      deskripsi: "Espresso house blend dengan foam susu tebal dan taburan kayu manis.",
      cocok: { hujan: 2, sejuk: 3, berawan: 2 } },
    { id: "k03", nama: "V60 Single Origin Gayo", kategori: "kopi", suhu: "panas", harga: 32000,
      deskripsi: "Manual brew, rasa buah dan floral, cocok untuk yang suka kopi ringan.",
      cocok: { berawan: 3, sejuk: 2, cerah: 1 } },
    { id: "k04", nama: "Kopi Jahe Merah", kategori: "kopi", suhu: "panas", harga: 22000,
      deskripsi: "Kopi hitam dengan jahe merah bakar dan sedikit gula aren. Menghangatkan.",
      cocok: { hujan: 3, badai: 3, sejuk: 3 } },

    // ---------- KOPI DINGIN ----------
    { id: "k05", nama: "Es Kopi Susu Senja", kategori: "kopi", suhu: "dingin", harga: 22000,
      deskripsi: "Signature: espresso, susu segar, gula aren, es batu.",
      cocok: { cerah: 3, panas: 3, berawan: 2 } },
    { id: "k06", nama: "Cold Brew Tonic", kategori: "kopi", suhu: "dingin", harga: 30000,
      deskripsi: "Cold brew 18 jam dengan tonic dan irisan jeruk nipis. Segar dan sparkling.",
      cocok: { panas: 3, cerah: 3 } },
    { id: "k07", nama: "Es Kopi Kelapa", kategori: "kopi", suhu: "dingin", harga: 27000,
      deskripsi: "Espresso dituang di atas air kelapa muda dan daging kelapa.",
      cocok: { panas: 3, cerah: 2 } },
    { id: "k08", nama: "Iced Caramel Latte", kategori: "kopi", suhu: "dingin", harga: 30000,
      deskripsi: "Latte dingin dengan saus karamel buatan sendiri.",
      cocok: { cerah: 2, berawan: 2, panas: 2 } },

    // ---------- NON-KOPI ----------
    { id: "n01", nama: "Wedang Uwuh", kategori: "non-kopi", suhu: "panas", harga: 18000,
      deskripsi: "Rempah khas Imogiri: secang, jahe, cengkeh, kayu manis.",
      cocok: { hujan: 3, badai: 3, sejuk: 3 } },
    { id: "n02", nama: "Cokelat Panas Senja", kategori: "non-kopi", suhu: "panas", harga: 25000,
      deskripsi: "Cokelat pekat dengan marshmallow panggang.",
      cocok: { hujan: 3, sejuk: 3, badai: 2 } },
    { id: "n03", nama: "Teh Tarik Rempah", kategori: "non-kopi", suhu: "panas", harga: 20000,
      deskripsi: "Teh hitam ditarik dengan susu kental manis dan kapulaga.",
      cocok: { berawan: 2, hujan: 2, sejuk: 2 } },
    { id: "n04", nama: "Es Teh Leci Mint", kategori: "non-kopi", suhu: "dingin", harga: 20000,
      deskripsi: "Teh melati, buah leci, daun mint segar.",
      cocok: { panas: 3, cerah: 3 } },
    { id: "n05", nama: "Matcha Latte Dingin", kategori: "non-kopi", suhu: "dingin", harga: 28000,
      deskripsi: "Matcha Uji dengan susu oat, manis pas.",
      cocok: { cerah: 2, berawan: 2, panas: 2 } },
    { id: "n06", nama: "Es Jeruk Selasih", kategori: "non-kopi", suhu: "dingin", harga: 16000,
      deskripsi: "Jeruk peras segar dengan biji selasih.",
      cocok: { panas: 3, cerah: 2 } },

    // ---------- MAKANAN ----------
    { id: "m01", nama: "Pisang Goreng Keju Senja", kategori: "makanan", suhu: "-", harga: 18000,
      deskripsi: "Pisang kepok goreng renyah, keju parut, susu kental manis.",
      cocok: { hujan: 3, badai: 2, sejuk: 2, berawan: 1 } },
    { id: "m02", nama: "Indomie Rebus Telur Kornet", kategori: "makanan", suhu: "-", harga: 22000,
      deskripsi: "Comfort food wajib saat hujan, plus cabai rawit.",
      cocok: { hujan: 3, badai: 3, sejuk: 2 } },
    { id: "m03", nama: "Roti Bakar Srikaya", kategori: "makanan", suhu: "-", harga: 17000,
      deskripsi: "Roti tebal dibakar arang dengan selai srikaya dan mentega.",
      cocok: { berawan: 2, sejuk: 2, hujan: 1, cerah: 1 } },
    { id: "m04", nama: "Croissant Almond", kategori: "makanan", suhu: "-", harga: 26000,
      deskripsi: "Croissant butter dengan krim almond dan irisan almond panggang.",
      cocok: { cerah: 2, berawan: 2 } },
    { id: "m05", nama: "Salad Buah Yogurt", kategori: "makanan", suhu: "-", harga: 24000,
      deskripsi: "Buah segar musiman dengan yogurt dan granola.",
      cocok: { panas: 3, cerah: 2 } },
    { id: "m06", nama: "Es Krim Affogato Mini", kategori: "makanan", suhu: "-", harga: 23000,
      deskripsi: "Satu scoop es krim vanila disiram shot espresso.",
      cocok: { panas: 3, cerah: 2 } }
  ];

  if (typeof module !== "undefined" && module.exports) module.exports = MENU;
  else root.SENJA_MENU = MENU;
})(this);
