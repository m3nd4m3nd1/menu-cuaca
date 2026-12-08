/*
 * Ilustrasi kartun untuk tiap menu (SVG 200 × 200), gaya anime yang hangat.
 * Semua digambar dari nol. Senja.gambarMenu(item) → string <svg>.
 */
(function (root) {
  var OL = "#4a2e22";          // warna garis tepi
  var hitung = 0;

  // ---------- potongan umum ----------
  function bayangan(rx) {
    return '<ellipse cx="100" cy="182" rx="' + (rx || 64) + '" ry="9" fill="#3b2418" opacity="0.13"/>';
  }
  function kilau(x, y, s, warna) {
    return '<path class="kilau" d="M' + x + " " + (y - 8 * s) + " Q" + x + " " + y + " " + (x + 8 * s) + " " + y + " Q" + x + " " + y + " " + x + " " + (y + 8 * s) +
      " Q" + x + " " + y + " " + (x - 8 * s) + " " + y + " Q" + x + " " + y + " " + x + " " + (y - 8 * s) + 'Z" fill="' + (warna || "#ffffff") + '"/>';
  }
  function latarBulat(warna) {
    return '<circle cx="100" cy="104" r="88" fill="' + warna + '"/>' +
      kilau(30, 50, 1, "#fff8ea") + kilau(172, 64, 0.7, "#fff8ea") + kilau(164, 150, 0.55, "#fff8ea");
  }
  function uap(xs, atas) {
    var y = atas || 70;
    return xs.map(function (x, i) {
      return '<path class="uap" style="animation-delay:' + (-i * 0.9) + 's" d="M' + x + " " + y +
        ' c-10 -11 10 -19 0 -30 c-10 -11 10 -19 0 -28" stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.9"/>';
    }).join("");
  }
  function piring(cy, rx) {
    cy = cy || 160; rx = rx || 82;
    return '<ellipse cx="100" cy="' + cy + '" rx="' + rx + '" ry="' + Math.round(rx * 0.24) + '" fill="#fbf8f2" stroke="' + OL + '" stroke-width="3"/>' +
      '<ellipse cx="100" cy="' + (cy - 2) + '" rx="' + Math.round(rx * 0.72) + '" ry="' + Math.round(rx * 0.16) + '" fill="#f0e8da"/>' +
      '<ellipse cx="100" cy="' + cy + '" rx="' + (rx - 7) + '" ry="' + Math.round(rx * 0.24 - 5) + '" fill="none" stroke="#9cc3d6" stroke-width="2"/>';
  }

  // ---------- cangkir dengan tatakan ----------
  function cangkir(o) {
    var isi = o.busa
      ? '<ellipse cx="100" cy="100" rx="43" ry="9.5" fill="' + o.busa + '"/>' +
        (o.seni ? '<path d="M100 107 C90 101 88 95 94 93.5 C97.5 92.8 100 95 100 96.6 C100 95 102.5 92.8 106 93.5 C112 95 110 101 100 107Z" fill="' + o.seni + '"/>' : "")
      : '<ellipse cx="100" cy="100" rx="43" ry="9.5" fill="' + o.isi + '"/><ellipse cx="88" cy="98" rx="12" ry="3" fill="#ffffff" opacity="0.25"/>';
    return '<ellipse cx="100" cy="166" rx="74" ry="15" fill="' + o.cangkir + '" stroke="' + OL + '" stroke-width="3"/>' +
      '<ellipse cx="100" cy="163" rx="46" ry="8" fill="#000" opacity="0.08"/>' +
      '<path d="M146 112 C178 106 178 150 138 148" stroke="' + OL + '" stroke-width="13" fill="none" stroke-linecap="round"/>' +
      '<path d="M146 112 C178 106 178 150 138 148" stroke="' + o.cangkir + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M50 98 C52 130 58 152 70 162 Q100 172 130 162 C142 152 148 130 150 98Z" fill="' + o.cangkir + '" stroke="' + OL + '" stroke-width="3"/>' +
      (o.pita ? '<path d="M53 122 Q100 134 147 122 L145 132 Q100 144 55 132Z" fill="' + o.pita + '"/>' : "") +
      '<ellipse cx="100" cy="98" rx="50" ry="13" fill="' + o.cangkir + '" stroke="' + OL + '" stroke-width="3"/>' +
      isi + (o.taburan || "") +
      '<path d="M60 108 C62 128 66 144 74 154" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.55" fill="none"/>';
  }

  // ---------- mug ----------
  function mug(o) {
    return '<path d="M142 98 C178 94 178 146 138 142" stroke="' + OL + '" stroke-width="13" fill="none" stroke-linecap="round"/>' +
      '<path d="M142 98 C178 94 178 146 138 142" stroke="' + o.mug + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M56 82 L144 82 L140 160 Q100 172 60 160Z" fill="' + o.mug + '" stroke="' + OL + '" stroke-width="3"/>' +
      (o.motif || "") +
      '<ellipse cx="100" cy="82" rx="44" ry="11" fill="' + o.mug + '" stroke="' + OL + '" stroke-width="3"/>' +
      '<ellipse cx="100" cy="84" rx="38" ry="8" fill="' + o.isi + '"/>' +
      (o.atas || "") +
      '<path d="M66 94 L68 150" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.45"/>';
  }

  // ---------- gelas (es atau panas) ----------
  function gelas(o) {
    var id = "gl" + (++hitung);
    var T = o.T || 52, B = o.B || 166, a = o.a || 52, b = o.b || 38;
    function hw(y) { return a - (y - T) * ((a - b) / (B - T)); }
    var bentuk = "M" + (100 - a) + " " + T + " L" + (100 + a) + " " + T + " L" + (100 + b) + " " + B +
      " Q100 " + (B + 10) + " " + (100 - b) + " " + B + "Z";
    var y = B + 8, lapisan = "";
    o.lapisan.forEach(function (l) {
      y -= l.tinggi;
      lapisan += '<path d="M0 ' + y + " q25 -5 50 0 t50 0 t50 0 t50 0 V200 H0Z" + '" fill="' + l.warna + '"/>';
    });
    // lapisan digambar dari atas ke bawah supaya yang bawah menimpa; balik urutan
    var urut = [], yy = B + 8;
    o.lapisan.forEach(function (l) { yy -= l.tinggi; urut.push('<path d="M0 ' + yy + ' q25 -5 50 0 t50 0 t50 0 t50 0 V200 H0Z" fill="' + l.warna + '"/>'); });
    lapisan = urut.reverse().join("");
    var atas = y, rxAtas = hw(atas) - 2;
    var es = "";
    if (o.es) {
      [[72, atas - 4, -12], [104, atas + 6, 10], [126, atas - 8, -6], [86, atas + 26, 20], [116, atas + 34, -16]].forEach(function (p) {
        es += '<rect x="' + (p[0] - 13) + '" y="' + (p[1] - 12) + '" width="26" height="24" rx="6" transform="rotate(' + p[2] + " " + p[0] + " " + p[1] +
          ')" fill="#ffffff" fill-opacity="0.35" stroke="#ffffff" stroke-opacity="0.9" stroke-width="2"/>';
      });
    }
    return '<defs><clipPath id="' + id + '"><path d="' + bentuk + '"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + ')"><rect width="200" height="200" fill="#e8f5fb" opacity="0.55"/>' + lapisan +
      '<ellipse cx="100" cy="' + atas + '" rx="' + rxAtas + '" ry="7" fill="' + (o.permukaan || o.lapisan[o.lapisan.length - 1].warna) + '"/>' +
      (o.dalam || "") + es + "</g>" +
      (o.sedotan ? '<line x1="120" y1="150" x2="142" y2="18" stroke="' + o.sedotan + '" stroke-width="10" stroke-linecap="round"/>' +
        '<line x1="120" y1="150" x2="142" y2="18" stroke="#ffffff" stroke-width="10" stroke-dasharray="7 7" opacity="0.45"/>' : "") +
      '<path d="' + bentuk + '" fill="none" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="' + T + '" rx="' + a + '" ry="9" fill="#ffffff" fill-opacity="0.25" stroke="' + OL + '" stroke-width="3"/>' +
      '<path d="M' + (100 - a + 12) + " " + (T + 14) + " L" + (100 - b + 10) + " " + (B - 10) + '" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.7"/>' +
      (o.hiasan || "");
  }

  function irisanJeruk(x, y, r, kulit, daging) {
    var seg = "";
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3;
      seg += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + Math.cos(a) * r * 0.8).toFixed(1) + '" y2="' + (y + Math.sin(a) * r * 0.8).toFixed(1) + '" stroke="' + kulit + '" stroke-width="1.6"/>';
    }
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + kulit + '" stroke="' + OL + '" stroke-width="2.5"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r - 4) + '" fill="' + daging + '"/>' + seg;
  }
  function daunMint(x, y, rot, s) {
    s = s || 1;
    return '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ") scale(" + s + ')">' +
      '<path d="M0 0 C8 -14 26 -14 32 0 C26 12 8 12 0 0Z" fill="#5fb55a" stroke="' + OL + '" stroke-width="2"/>' +
      '<path d="M2 0 L28 0" stroke="#3f8c3c" stroke-width="1.6"/></g>';
  }
  function titikTitik(n, area, warna, r, seed) {
    var out = "", t = seed || 1;
    function rnd() { t = (t * 16807) % 2147483647; return t / 2147483647; }
    for (var i = 0; i < n; i++) {
      out += '<circle cx="' + (area[0] + rnd() * (area[1] - area[0])).toFixed(1) + '" cy="' + (area[2] + rnd() * (area[3] - area[2])).toFixed(1) +
        '" r="' + r + '" fill="' + warna + '"/>';
    }
    return out;
  }

  // ======================================================================
  var GAMBAR = {
    // ---------- KOPI ----------
    k01: function () { // Kopi Tubruk Senja + gula aren
      return '<g transform="translate(14 0)">' +
        gelas({ T: 78, B: 166, a: 42, b: 34, lapisan: [{ warna: "#24140c", tinggi: 18 }, { warna: "#4a2a1a", tinggi: 66 }], permukaan: "#6a4330",
          dalam: titikTitik(10, [70, 120, 88, 96], "#3a2216", 1.6, 7) }) + "</g>" +
        uap([104, 124]) +
        '<ellipse cx="46" cy="168" rx="30" ry="8" fill="#f5eadb" stroke="' + OL + '" stroke-width="2.5"/>' +
        '<path d="M32 164 l8 -12 h14 l6 12z" fill="#8a4f24" stroke="' + OL + '" stroke-width="2"/>' +
        '<path d="M44 158 l5 -8 h9 l4 8z" fill="#a8632e" stroke="' + OL + '" stroke-width="2"/>';
    },
    k02: function () { // Cappuccino Jingga
      return cangkir({ cangkir: "#ef8a4e", pita: "#f6c27d", busa: "#f5e1c6", seni: "#b47b50",
        taburan: titikTitik(14, [74, 126, 94, 104], "#a0603a", 1.1, 3) }) + uap([84, 104, 122]);
    },
    k03: function () { // V60 Gayo
      return gelas({ T: 104, B: 168, a: 46, b: 40, lapisan: [{ warna: "#8a4b25", tinggi: 40 }], permukaan: "#a8653a" }) +
        '<rect x="70" y="92" width="60" height="10" rx="4" fill="#f8f3ea" stroke="' + OL + '" stroke-width="2.5"/>' +
        '<path d="M56 38 L144 38 L114 92 L86 92Z" fill="#fbf7f0" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M60 38 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8" fill="#fffdf8" stroke="#d9cbb5" stroke-width="2"/>' +
        '<path d="M80 50 L94 88 M100 48 L100 88 M120 50 L106 88" stroke="#e7dccb" stroke-width="2"/>' +
        '<ellipse cx="100" cy="38" rx="44" ry="7" fill="#6b3e22"/>' +
        '<circle class="tetes" cx="100" cy="104" r="3.5" fill="#6b3a1c"/>';
    },
    k04: function () { // Kopi Jahe Merah
      return mug({ mug: "#c95a3e", isi: "#4a2a1a",
        motif: '<path d="M60 118 q10 -8 20 0 t20 0 t20 0 t20 0" stroke="#f3c7a6" stroke-width="4" fill="none"/>' }) +
        uap([86, 108], 62) +
        '<g transform="translate(150 160) rotate(-14)"><ellipse rx="20" ry="13" fill="#f0d79a" stroke="' + OL + '" stroke-width="2.5"/>' +
        '<ellipse rx="12" ry="7" fill="none" stroke="#d6b06a" stroke-width="2"/></g>' +
        '<path d="M28 168 c-4 -12 8 -20 18 -14 c6 -8 18 -4 16 6 c8 2 6 14 -4 14z" fill="#c4553a" stroke="' + OL + '" stroke-width="2.5"/>';
    },
    k05: function () { // Es Kopi Susu Senja
      return gelas({ es: true, sedotan: "#e0773d",
        lapisan: [{ warna: "#7a4824", tinggi: 18 }, { warna: "#f3e6d3", tinggi: 42 }, { warna: "#c49568", tinggi: 22 }, { warna: "#6b4026", tinggi: 14 }],
        permukaan: "#86533a" });
    },
    k06: function () { // Cold Brew Tonic
      return gelas({ es: true,
        lapisan: [{ warna: "#eaf4ee", tinggi: 54 }, { warna: "#b0703e", tinggi: 10 }, { warna: "#7d421d", tinggi: 26 }],
        dalam: titikTitik(16, [66, 134, 120, 168], "#ffffff", 2.2, 11) }) +
        irisanJeruk(146, 54, 18, "#7cbf45", "#d8f0a6");
    },
    k07: function () { // Es Kopi Kelapa
      return gelas({ es: true, sedotan: "#69b36a",
        lapisan: [{ warna: "#f1f6e8", tinggi: 58 }, { warna: "#c89a72", tinggi: 10 }, { warna: "#8a5a35", tinggi: 20 }],
        dalam: '<path d="M70 150 q10 -10 20 0 M96 160 q10 -12 22 -2 M110 140 q8 -8 18 0" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round"/>' }) +
        '<path d="M36 176 A28 26 0 0 1 92 176Z" fill="#7b4f2e" stroke="' + OL + '" stroke-width="2.5"/>' +
        '<path d="M42 176 A22 20 0 0 1 86 176Z" fill="#fbfaf3"/>';
    },
    k08: function () { // Iced Caramel Latte
      return gelas({ es: true, sedotan: "#a66a2c",
        lapisan: [{ warna: "#c98a3a", tinggi: 14 }, { warna: "#f2e3cc", tinggi: 46 }, { warna: "#c79a6b", tinggi: 26 }],
        hiasan: '<path d="M56 50 C56 22 144 22 144 50Z" fill="#fffaf1" stroke="' + OL + '" stroke-width="3"/>' +
          '<path d="M72 34 C80 24 92 24 100 18 C108 24 120 24 128 34" fill="#fffaf1" stroke="' + OL + '" stroke-width="3"/>' +
          '<path d="M64 44 l10 -10 l10 10 l10 -12 l10 12 l10 -10 l10 10 l10 -8" stroke="#c98a3a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' });
    },

    // ---------- NON-KOPI ----------
    n01: function () { // Wedang Uwuh
      return gelas({ T: 74, B: 166, a: 46, b: 36, lapisan: [{ warna: "#8e1f22", tinggi: 30 }, { warna: "#b8352f", tinggi: 54 }], permukaan: "#c84a3c",
        dalam: '<rect x="76" y="120" width="22" height="7" rx="2" fill="#6e1b14" transform="rotate(-20 87 123)"/>' +
          '<rect x="104" y="140" width="20" height="6" rx="2" fill="#6e1b14" transform="rotate(25 114 143)"/>' +
          '<circle cx="118" cy="112" r="4" fill="#3b1f12"/><circle cx="84" cy="150" r="3.5" fill="#3b1f12"/>' }) +
        '<rect x="112" y="40" width="10" height="60" rx="4" fill="#9a5b32" stroke="' + OL + '" stroke-width="2.5" transform="rotate(18 117 70)"/>' +
        daunMint(66, 74, -20, 0.8) + uap([86, 104], 58);
    },
    n02: function () { // Cokelat Panas Senja
      return mug({ mug: "#eaa9a2", isi: "#5a3020",
        motif: '<circle cx="80" cy="124" r="5" fill="#fff3ef"/><circle cx="100" cy="134" r="5" fill="#fff3ef"/><circle cx="120" cy="124" r="5" fill="#fff3ef"/>',
        atas: '<g stroke="' + OL + '" stroke-width="2">' +
          '<rect x="72" y="70" width="18" height="16" rx="5" fill="#fffaf3" transform="rotate(-12 81 78)"/>' +
          '<rect x="94" y="66" width="18" height="16" rx="5" fill="#fffaf3" transform="rotate(8 103 74)"/>' +
          '<rect x="112" y="72" width="16" height="14" rx="5" fill="#fffaf3" transform="rotate(20 120 79)"/></g>' +
          '<path d="M74 72 h14 M96 68 h14 M114 75 h12" stroke="#d99a5c" stroke-width="5" stroke-linecap="round"/>' }) +
        uap([82, 118], 58);
    },
    n03: function () { // Teh Tarik Rempah
      return gelas({ T: 60, B: 166, a: 42, b: 34, lapisan: [{ warna: "#c48a52", tinggi: 72 }, { warna: "#f3e2c8", tinggi: 24 }], permukaan: "#f8ecd8",
        dalam: titikTitik(10, [64, 136, 82, 96], "#ffffff", 2.5, 5) }) +
        uap([90, 110], 48) +
        '<g fill="#8db56b" stroke="' + OL + '" stroke-width="2"><ellipse cx="38" cy="170" rx="9" ry="6" transform="rotate(-20 38 170)"/>' +
        '<ellipse cx="160" cy="172" rx="9" ry="6" transform="rotate(25 160 172)"/><ellipse cx="172" cy="162" rx="8" ry="5"/></g>';
    },
    n04: function () { // Es Teh Leci Mint
      return gelas({ es: true, sedotan: "#f28cab",
        lapisan: [{ warna: "#e39b3c", tinggi: 40 }, { warna: "#efb55a", tinggi: 42 }],
        dalam: '<circle cx="80" cy="150" r="11" fill="#fff8f3" stroke="#f3c9cf" stroke-width="2"/><circle cx="114" cy="158" r="10" fill="#fff8f3" stroke="#f3c9cf" stroke-width="2"/>' }) +
        '<circle cx="146" cy="48" r="13" fill="#e0606e" stroke="' + OL + '" stroke-width="2.5"/>' + titikTitik(8, [138, 154, 40, 56], "#b63c4c", 1.3, 9) +
        daunMint(62, 46, -30) + daunMint(70, 44, -150, 0.8);
    },
    n05: function () { // Matcha Latte Dingin
      return gelas({ es: true, sedotan: "#3f7d43",
        lapisan: [{ warna: "#f6f1e4", tinggi: 40 }, { warna: "#c7d996", tinggi: 14 }, { warna: "#7faf4e", tinggi: 30 }], permukaan: "#8fbe5c" }) +
        kilau(150, 120, 0.7, "#ffffff");
    },
    n06: function () { // Es Jeruk Selasih
      return gelas({ es: true, sedotan: "#ffd23f",
        lapisan: [{ warna: "#f08a24", tinggi: 40 }, { warna: "#f6a83c", tinggi: 44 }],
        dalam: titikTitik(26, [66, 134, 92, 166], "#2b1d14", 2, 21) }) +
        irisanJeruk(148, 54, 19, "#f39c26", "#ffd27a");
    },

    // ---------- MAKANAN ----------
    m01: function () { // Pisang Goreng Keju
      function pisang(x, y, rot) {
        return '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ')">' +
          '<path d="M-44 0 C-40 -22 40 -24 46 -4 C48 12 -40 18 -44 0Z" fill="#e3a23e" stroke="' + OL + '" stroke-width="3"/>' +
          '<path d="M-30 -8 c6 -4 10 2 16 -2 M0 -12 c6 -4 10 2 16 -2 M-18 4 c6 -4 10 2 16 -2 M14 2 c6 -4 10 2 14 -2" stroke="#b9701f" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>';
      }
      var keju = "";
      [[70, 112], [84, 104], [100, 110], [116, 102], [130, 112], [92, 120], [110, 124], [78, 126], [124, 126], [102, 98]].forEach(function (p, i) {
        keju += '<rect x="' + p[0] + '" y="' + p[1] + '" width="14" height="4" rx="2" fill="#ffd84d" stroke="#d9a520" stroke-width="1" transform="rotate(' + (i * 37 % 90 - 45) + " " + p[0] + " " + p[1] + ')"/>';
      });
      return piring(156) + pisang(74, 146, -10) + pisang(128, 146, 8) + pisang(100, 124, -4) + keju +
        '<path d="M66 116 q14 10 22 -2 q10 12 22 0 q10 12 24 -2" stroke="#fffaf0" stroke-width="4" fill="none" stroke-linecap="round"/>';
    },
    m02: function () { // Indomie Rebus Telur Kornet
      var id = "mk" + (++hitung);
      var mi = "";
      for (var i = 0; i < 7; i++) mi += '<path d="M' + (36 + i * 4) + " " + (94 + i * 3) + " q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" + '" stroke="#f5cf63" stroke-width="4" fill="none"/>';
      return '<defs><clipPath id="' + id + '"><ellipse cx="100" cy="102" rx="68" ry="18"/></clipPath></defs>' +
        '<ellipse cx="100" cy="102" rx="74" ry="22" fill="#f6f1e6" stroke="' + OL + '" stroke-width="3"/>' +
        '<g clip-path="url(#' + id + ')"><rect x="20" y="80" width="160" height="50" fill="#e8a65a"/>' + mi +
        '<ellipse cx="80" cy="98" rx="18" ry="9" fill="#ffffff" stroke="#eee3cf"/><circle cx="82" cy="97" r="6.5" fill="#f6a623"/>' +
        '<path d="M110 92 c6 -6 14 -2 12 4 c4 4 -2 10 -8 8 c-6 2 -10 -6 -4 -12z" fill="#b86b5a"/><path d="M128 102 c4 -5 12 -2 10 4 c-2 6 -10 4 -10 -4z" fill="#b86b5a"/>' +
        titikTitik(9, [70, 140, 92, 114], "#5daa4a", 2.6, 4) + '<path d="M96 112 l10 -3" stroke="#e23b2e" stroke-width="4" stroke-linecap="round"/></g>' +
        '<path d="M26 102 C30 150 66 172 100 172 C134 172 170 150 174 102 C160 118 40 118 26 102Z" fill="#f6f1e6" stroke="' + OL + '" stroke-width="3"/>' +
        '<path d="M40 132 q15 8 30 0 t30 0 t30 0 t30 0" stroke="#d9534a" stroke-width="4" fill="none"/>' +
        '<line x1="132" y1="60" x2="186" y2="108" stroke="#b07a46" stroke-width="5" stroke-linecap="round"/><line x1="122" y1="64" x2="180" y2="114" stroke="#b07a46" stroke-width="5" stroke-linecap="round"/>' +
        uap([76, 100, 124], 74);
    },
    m03: function () { // Roti Bakar Srikaya
      function roti(x, y, rot) {
        return '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ')">' +
          '<path d="M-40 30 L-40 -10 C-52 -14 -50 -40 -26 -40 C-16 -54 16 -54 26 -40 C50 -40 52 -14 40 -10 L40 30Z" fill="#c98a4a" stroke="' + OL + '" stroke-width="3"/>' +
          '<path d="M-33 24 L-33 -8 C-42 -14 -40 -32 -22 -32 C-12 -44 12 -44 22 -32 C40 -32 42 -14 33 -8 L33 24Z" fill="#f2d29a"/>' +
          '<path d="M-30 -18 L22 22 M-20 -30 L30 10 M-30 0 L4 26" stroke="#a8692f" stroke-width="4" opacity="0.6" stroke-linecap="round"/></g>';
      }
      return piring(158) + roti(84, 128, -8) +
        '<path d="M58 150 C70 158 98 160 124 150 C126 160 112 166 100 162 C88 168 66 164 58 150Z" fill="#8f9a3c"/>' +
        roti(116, 112, 10) +
        '<path d="M92 96 c10 -6 30 -6 44 2 c-4 8 -14 10 -22 8 c-8 4 -20 0 -22 -10z" fill="#9aa640" stroke="' + OL + '" stroke-width="2"/>' +
        '<rect x="104" y="80" width="20" height="14" rx="3" fill="#fff1a8" stroke="' + OL + '" stroke-width="2" transform="rotate(-8 114 87)"/>';
    },
    m04: function () { // Croissant Almond
      var almond = "";
      [[80, 100, -30], [96, 94, 10], [112, 98, 40], [126, 106, -10], [70, 110, 20], [104, 108, -40], [140, 116, 30], [58, 120, -20]].forEach(function (a) {
        almond += '<ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="7" ry="4" transform="rotate(' + a[2] + " " + a[0] + " " + a[1] + ')" fill="#fbe7c3" stroke="#c99a5a" stroke-width="1.5"/>';
      });
      return piring(160) +
        '<path d="M24 150 C18 122 52 90 100 86 C148 90 182 122 176 150 C166 156 156 146 146 140 C132 146 116 146 100 146 C84 146 68 146 54 140 C44 146 34 156 24 150Z" fill="#e39f45" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M54 108 C62 120 62 132 56 140 M78 92 C86 108 86 128 80 145 M122 92 C114 108 114 128 120 145 M146 108 C138 120 138 132 144 140" stroke="' + OL + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M86 96 C94 90 106 90 114 96" stroke="#f8d08a" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<path d="M36 132 C40 122 46 116 52 112 M164 132 C160 122 154 116 148 112" stroke="#f8d08a" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        almond + titikTitik(30, [50, 150, 88, 130], "#ffffff", 1.6, 13);
    },
    m05: function () { // Salad Buah Yogurt
      function stroberi(x, y, rot) {
        return '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ')"><path d="M0 -12 C12 -12 14 4 0 14 C-14 4 -12 -12 0 -12Z" fill="#e8434f" stroke="' + OL + '" stroke-width="2"/>' +
          '<path d="M-6 -12 l6 -6 l6 6" fill="#5aa84a"/>' + titikTitik(6, [-6, 6, -6, 8], "#ffe28a", 1, 2) + "</g>";
      }
      function kiwi(x, y) {
        return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#8fc44a" stroke="#6b4a2e" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="#f4f6dc"/>' +
          titikTitik(8, [x - 8, x + 8, y - 8, y + 8], "#2a2a1a", 1, x);
      }
      return '<path d="M24 104 C28 152 64 172 100 172 C136 172 172 152 176 104Z" fill="#c9e6ef" stroke="' + OL + '" stroke-width="3"/>' +
        '<path d="M40 130 q20 10 40 0 t40 0 t40 0" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.8"/>' +
        '<path d="M28 104 C40 70 160 70 172 104Z" fill="#fffdf8" stroke="' + OL + '" stroke-width="3"/>' +
        titikTitik(18, [44, 156, 92, 104], "#b77b3c", 2.2, 17) +
        stroberi(70, 88, -20) + kiwi(100, 80) + stroberi(128, 90, 25) +
        '<path d="M110 96 a12 8 0 0 1 24 0z" fill="#f7a33a" stroke="' + OL + '" stroke-width="2"/>' +
        '<circle cx="84" cy="98" r="6" fill="#4a5bb8" stroke="' + OL + '" stroke-width="1.5"/><circle cx="148" cy="100" r="5.5" fill="#4a5bb8" stroke="' + OL + '" stroke-width="1.5"/><circle cx="58" cy="100" r="5" fill="#4a5bb8" stroke="' + OL + '" stroke-width="1.5"/>' +
        daunMint(98, 66, -70, 0.7);
    },
    m06: function () { // Affogato Mini
      return gelas({ T: 96, B: 166, a: 50, b: 40, lapisan: [{ warna: "#5a3018", tinggi: 30 }, { warna: "#7a4526", tinggi: 10 }], permukaan: "#8b5430" }) +
        '<path d="M58 100 C58 54 142 54 142 100 C130 108 120 98 110 106 C100 98 90 108 80 100 C72 108 64 102 58 100Z" fill="#fbf1dc" stroke="' + OL + '" stroke-width="3"/>' +
        '<path d="M96 62 C92 76 104 80 100 96 C98 104 108 106 108 98 C110 86 100 78 104 64Z" fill="#6b3a1c"/>' +
        '<g fill="#5a3018" stroke="' + OL + '" stroke-width="2"><ellipse cx="34" cy="170" rx="9" ry="6"/><ellipse cx="166" cy="172" rx="9" ry="6" transform="rotate(30 166 172)"/></g>' +
        '<path d="M28 170 q6 -2 12 0 M160 170 q6 2 12 2" stroke="#2a160b" stroke-width="1.5" fill="none"/>';
    }
  };

  var LATAR = { "kopi": "#f8e1c8", "non-kopi": "#dff0d8", "makanan": "#fde4d8" };

  function gambarMenu(item) {
    var gambar = GAMBAR[item.id];
    var isi = gambar ? gambar() : cangkir({ cangkir: "#f7efe2", isi: "#5a3020" });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Ilustrasi ' + item.nama.replace(/"/g, "") + '">' +
      latarBulat(LATAR[item.kategori] || "#f8e1c8") + bayangan() + isi + "</svg>";
  }

  var api = { gambarMenu: gambarMenu, punyaGambar: function (id) { return !!GAMBAR[id]; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else { root.Senja = root.Senja || {}; root.Senja.gambarMenu = gambarMenu; }
})(this);
