/*
 * Latar pemandangan untuk tiap cuaca, digambar sebagai SVG (1600 × 900).
 * Gaya: ilustrasi anime yang lembut dan whimsical. Semua gambar dibuat dari
 * nol di file ini; animasinya diatur oleh class di css/style.css.
 *
 * Senja.latar(cuaca) → { svg: string, fokusX: number }
 *   fokusX = titik x yang sebaiknya tetap terlihat di layar sempit (HP).
 */
(function (root) {
  var W = 1600, H = 900;
  var hitungUid = 0;

  // ---------- util ----------
  function rng(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6d2b79f5;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }
  function antara(r, a, b) { return a + (b - a) * r(); }
  function pilih(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function f(n) { return Math.round(n * 10) / 10; }

  function gradienV(id, stops) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      stops.map(function (s) {
        return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' +
          (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + "/>";
      }).join("") + "</linearGradient>";
  }
  function gradienR(id, stops) {
    return '<radialGradient id="' + id + '">' +
      stops.map(function (s) {
        return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '" stop-opacity="' + (s[2] == null ? 1 : s[2]) + '"/>';
      }).join("") + "</radialGradient>";
  }
  function blur(id, d) {
    return '<filter id="' + id + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="' + d + '"/></filter>';
  }

  // Awan kumulus empuk: bayangan di bawah, sorot di atas.
  function awan(x, y, s, atas, bawah, kelas, gaya) {
    var bulatan = [[0, 0, 60], [70, -32, 78], [150, -8, 64], [215, 12, 46], [-62, 16, 42], [100, 18, 60]];
    function lapis(dx, dy, warna, skala) {
      return bulatan.map(function (b) {
        return '<circle cx="' + f(x + (b[0] + dx) * s) + '" cy="' + f(y + (b[1] + dy) * s) + '" r="' + f(b[2] * s * skala) + '" fill="' + warna + '"/>';
      }).join("");
    }
    return '<g class="' + (kelas || "") + '"' + (gaya ? ' style="' + gaya + '"' : "") + ">" +
      '<ellipse cx="' + f(x + 78 * s) + '" cy="' + f(y + 40 * s) + '" rx="' + f(150 * s) + '" ry="' + f(30 * s) + '" fill="' + bawah + '"/>' +
      lapis(0, 14, bawah, 1) + lapis(-4, -4, atas, 0.92) +
      "</g>";
  }

  // Rumput depan yang bergoyang (dikelompokkan supaya bergelombang).
  function rumput(r, o) {
    var out = "", kelompok = o.kelompok || 8, lebarK = (o.xMax - o.xMin) / kelompok;
    for (var k = 0; k < kelompok; k++) {
      var g = "";
      for (var x = o.xMin + k * lebarK; x < o.xMin + (k + 1) * lebarK; x += antara(r, o.step * 0.6, o.step * 1.3)) {
        var h = antara(r, o.hMin, o.hMax), w = antara(r, 6, 11), tekuk = (r() - 0.35) * h * 0.4;
        g += '<path d="M' + f(x) + " " + o.y + " Q" + f(x + tekuk * 0.3 + w * 0.2) + " " + f(o.y - h * 0.55) + " " +
          f(x + tekuk) + " " + f(o.y - h) + " Q" + f(x + w * 0.6 + tekuk * 0.25) + " " + f(o.y - h * 0.5) + " " +
          f(x + w) + " " + o.y + 'Z" fill="' + pilih(r, o.warna) + '"/>';
      }
      out += '<g class="goyang" style="animation-delay:' + f(-k * 0.35) + 's;animation-duration:' + f(antara(r, 3.2, 4.2)) + 's">' + g + "</g>";
    }
    return out;
  }

  // Garis hujan yang jatuh terus-menerus (dua salinan ditumpuk vertikal).
  function hujan(r, o) {
    var garis = "";
    for (var i = 0; i < o.jumlah; i++) {
      var x = antara(r, -300, W + 300), y = antara(r, 0, H), p = antara(r, o.panjang * 0.6, o.panjang * 1.2);
      garis += '<line x1="' + f(x) + '" y1="' + f(y) + '" x2="' + f(x + o.miring * p) + '" y2="' + f(y + p) +
        '" stroke-opacity="' + f(antara(r, 0.35, 0.9)) + '"/>';
    }
    var g = '<g stroke="' + o.warna + '" stroke-width="' + o.tebal + '" stroke-linecap="round">' + garis + "</g>";
    return '<g class="hujan-jatuh" style="--dx:' + f(o.miring * H) + "px;animation-duration:" + o.durasi + 's">' +
      g + '<g transform="translate(' + f(-o.miring * H) + ' -900)">' + g + "</g></g>";
  }

  function kelopakJatuh(r, n, area, warna, bentuk) {
    var out = "";
    for (var i = 0; i < n; i++) {
      var x = antara(r, area[0], area[1]), y = antara(r, area[2], area[3]);
      var gaya = "--dx:" + f(antara(r, -260, -60)) + "px;--dy:" + f(antara(r, 260, 480)) + "px;animation-duration:" +
        f(antara(r, 7, 12)) + "s;animation-delay:" + f(-antara(r, 0, 12)) + "s";
      var c = pilih(r, warna);
      var isi = bentuk === "daun"
        ? '<path d="M' + f(x) + " " + f(y) + " q8 -9 16 0 q-8 9 -16 0Z" + '" fill="' + c + '"/>'
        : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="5" ry="3" fill="' + c + '"/>';
      out += '<g class="melayang-jatuh" style="' + gaya + '">' + isi + "</g>";
    }
    return out;
  }

  // ======================================================================
  // PANAS TERIK — padang pasir luas, matahari besar menyilaukan
  // ======================================================================
  function panas(u) {
    var r = rng(11), d = "", sinar = "";
    for (var i = 0; i < 14; i++) {
      var a = (i / 14) * Math.PI * 2, a1 = a - 0.05, a2 = a + 0.05;
      sinar += '<polygon points="800,210 ' + f(800 + Math.cos(a1) * 900) + "," + f(210 + Math.sin(a1) * 900) + " " +
        f(800 + Math.cos(a2) * 900) + "," + f(210 + Math.sin(a2) * 900) + '" fill="#fffbe0" opacity="0.16"/>';
    }
    function kaktus(x, y, s, c) {
      return '<g fill="' + c + '">' +
        '<rect x="' + f(x - 9 * s) + '" y="' + f(y - 80 * s) + '" width="' + f(18 * s) + '" height="' + f(80 * s) + '" rx="' + f(9 * s) + '"/>' +
        '<path d="M' + f(x - 8 * s) + " " + f(y - 34 * s) + " h" + f(-16 * s) + " v" + f(-24 * s) + '" stroke="' + c + '" stroke-width="' + f(11 * s) + '" stroke-linecap="round" fill="none"/>' +
        '<path d="M' + f(x + 8 * s) + " " + f(y - 46 * s) + " h" + f(16 * s) + " v" + f(-20 * s) + '" stroke="' + c + '" stroke-width="' + f(11 * s) + '" stroke-linecap="round" fill="none"/>' +
        "</g>";
    }
    var riak = "";
    for (var j = 0; j < 9; j++) {
      var yy = 790 + j * 13, xx = antara(r, -100, 300);
      riak += '<path d="M' + f(xx) + " " + yy + " q60 -10 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" +
        '" fill="none" stroke="#f3c584" stroke-width="3" opacity="0.6"/>';
    }
    var debu = "";
    for (var k = 0; k < 26; k++) {
      debu += '<circle class="debu" cx="' + f(antara(r, 0, W)) + '" cy="' + f(antara(r, 600, 880)) + '" r="' + f(antara(r, 1.5, 3.5)) +
        '" fill="#fff4d6" style="animation-delay:' + f(-antara(r, 0, 9)) + "s;animation-duration:" + f(antara(r, 7, 12)) + 's"/>';
    }
    d += "<defs>" +
      gradienV("langit" + u, [[0, "#2f9ad6"], [0.45, "#8fd3f0"], [0.68, "#fff0c2"], [1, "#ffe2a0"]]) +
      gradienR("silau" + u, [[0, "#ffffff", 1], [0.18, "#fff8d2", 0.95], [0.45, "#ffe9a0", 0.45], [1, "#ffe9a0", 0]]) +
      gradienV("bayang" + u, [[0, "#c9813f", 0.55], [1, "#c9813f", 0]]) +
      blur("kabur" + u, 14) +
      "</defs>" +
      '<rect width="1600" height="900" fill="url(#langit' + u + ')"/>' +
      '<g class="putar-lambat" style="transform-origin:800px 210px">' + sinar + "</g>" +
      '<circle cx="800" cy="210" r="430" fill="url(#silau' + u + ')"/>' +
      '<circle class="denyut-matahari" cx="800" cy="210" r="92" fill="#fffdf0"/>' +
      awan(140, 170, 0.55, "#ffffff", "#e3f2fa", "melayang", "animation-duration:38s") +
      awan(1300, 130, 0.45, "#ffffff", "#e3f2fa", "melayang", "animation-duration:44s;animation-delay:-10s") +
      // mesa dan bukit pasir jauh
      '<path d="M0 575 L90 575 L110 520 L250 520 L270 575 L1220 575 L1240 530 L1330 530 L1345 500 L1440 500 L1460 575 L1600 575 L1600 900 L0 900Z" fill="#efc596" opacity="0.75"/>' +
      '<path d="M0 605 C200 548 380 566 520 594 C700 530 900 545 1080 586 C1250 536 1420 552 1600 580 L1600 900 L0 900Z" fill="#f7dba4"/>' +
      '<g class="fatamorgana" filter="url(#kabur' + u + ')"><rect x="-100" y="565" width="1800" height="40" fill="#fff6dc" opacity="0.55"/></g>' +
      kaktus(330, 640, 0.6, "#7fa35f") + kaktus(1330, 612, 0.45, "#8bab69") +
      // bukit pasir tengah dengan sisi bayangan
      '<path d="M0 700 C180 628 330 616 470 656 C620 604 780 594 920 646 C1080 612 1250 604 1600 668 L1600 900 L0 900Z" fill="#f0c27b"/>' +
      '<path d="M0 700 C180 628 330 616 470 656 C620 604 780 594 920 646 C1080 612 1250 604 1600 668" fill="none" stroke="#fde6b8" stroke-width="4"/>' +
      kaktus(1120, 690, 0.9, "#6b9150") +
      // bukit pasir depan
      '<path d="M0 805 C200 722 420 720 600 772 C800 700 1100 690 1300 760 C1420 730 1520 728 1600 748 L1600 900 L0 900Z" fill="#e5a862"/>' +
      '<path d="M0 805 C200 722 420 720 600 772 C800 700 1100 690 1300 760 C1420 730 1520 728 1600 748" fill="none" stroke="#f6cf92" stroke-width="5"/>' +
      riak + debu;
    return { svg: d, fokusX: 800 };
  }

  // ======================================================================
  // CERAH — padang rumput tertiup angin, satu pohon besar berbunga putih
  // ======================================================================
  function cerah(u) {
    var r = rng(22);
    var blob = [[1250, 430, 150], [1115, 472, 112], [1385, 472, 116], [1168, 356, 112], [1332, 356, 112],
      [1250, 292, 112], [1052, 528, 72], [1448, 528, 74], [1250, 520, 125]];
    function lapis(dx, dy, sk, warna, op) {
      return blob.map(function (b) {
        return '<circle cx="' + (b[0] + dx) + '" cy="' + (b[1] + dy) + '" r="' + f(b[2] * sk) + '" fill="' + warna + '"' + (op ? ' opacity="' + op + '"' : "") + "/>";
      }).join("");
    }
    var bunga = "";
    for (var i = 0; i < 150; i++) {
      var b = pilih(r, blob), a = antara(r, 0, Math.PI * 2), rr = Math.sqrt(r()) * b[2] * 0.88;
      var x = b[0] + Math.cos(a) * rr, y = b[1] + Math.sin(a) * rr, s = antara(r, 0.6, 1.15);
      bunga += '<use href="#bunga' + u + '" transform="translate(' + f(x) + " " + f(y) + ") scale(" + f(s) + ')"/>';
    }
    var bungaLiar = "";
    for (var j = 0; j < 90; j++) {
      bungaLiar += '<circle cx="' + f(antara(r, 0, W)) + '" cy="' + f(antara(r, 720, 880)) + '" r="' + f(antara(r, 2.5, 5)) +
        '" fill="' + pilih(r, ["#fffaf0", "#ffe27a", "#ffc2d4", "#fffaf0"]) + '"/>';
    }
    var angin = "";
    [[120, 300, 0], [520, 520, -3], [900, 240, -6], [300, 640, -8]].forEach(function (p) {
      angin += '<path class="angin" style="animation-delay:' + p[2] + 's" d="M' + p[0] + " " + p[1] + " c80 -30 160 20 240 -10 c50 -18 60 -60 20 -64 c-30 -3 -36 34 -8 40" +
        '" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>';
    });
    var d = "<defs>" +
      gradienV("langit" + u, [[0, "#4fa9e6"], [0.5, "#9fd6f2"], [0.8, "#dff2ee"], [1, "#f2f8e6"]]) +
      gradienR("mentari" + u, [[0, "#fffef2", 1], [0.2, "#fff6c9", 0.85], [1, "#fff6c9", 0]]) +
      gradienV("tanah" + u, [[0, "#78bb52"], [1, "#4f9a3c"]]) +
      '<g id="bunga' + u + '">' +
      [0, 72, 144, 216, 288].map(function (deg) {
        var rad = deg * Math.PI / 180;
        return '<circle cx="' + f(Math.cos(rad) * 3.6) + '" cy="' + f(Math.sin(rad) * 3.6) + '" r="3.2" fill="#fffdf7"/>';
      }).join("") + '<circle r="1.8" fill="#f7d65a"/></g>' +
      "</defs>" +
      '<rect width="1600" height="900" fill="url(#langit' + u + ')"/>' +
      '<circle cx="260" cy="140" r="260" fill="url(#mentari' + u + ')"/>' +
      awan(140, 220, 1.05, "#ffffff", "#d9ecf7", "melayang", "animation-duration:30s") +
      awan(760, 120, 1.45, "#ffffff", "#d9ecf7", "melayang", "animation-duration:42s;animation-delay:-14s") +
      awan(1240, 190, 0.85, "#ffffff", "#d9ecf7", "melayang", "animation-duration:36s;animation-delay:-6s") +
      // gunung jauh & bukit
      '<path d="M0 560 C160 500 300 470 470 520 C620 470 760 440 930 500 C1100 452 1300 470 1600 520 L1600 900 L0 900Z" fill="#a8cfc0"/>' +
      '<path d="M0 615 C250 560 520 575 760 610 C1000 570 1300 560 1600 600 L1600 900 L0 900Z" fill="#94c871"/>' +
      '<path d="M0 690 C300 640 650 650 900 690 C1150 660 1400 650 1600 672 L1600 900 L0 900Z" fill="url(#tanah' + u + ')"/>' +
      // pohon besar
      '<ellipse cx="1250" cy="724" rx="260" ry="26" fill="#3f7d33" opacity="0.45"/>' +
      '<path d="M1206 726 C1222 690 1228 640 1230 520 L1272 520 C1274 640 1280 690 1300 726 C1270 716 1240 716 1206 726Z" fill="#6e4a30"/>' +
      '<path d="M1238 560 C1200 520 1160 500 1120 492 M1262 560 C1300 520 1350 500 1390 490 M1250 540 L1252 430" stroke="#6e4a30" stroke-width="16" stroke-linecap="round" fill="none"/>' +
      '<path d="M1260 530 C1266 620 1268 680 1284 722" stroke="#8a6141" stroke-width="5" fill="none" opacity="0.7"/>' +
      '<g class="goyang-pohon">' +
      lapis(0, 14, 1, "#3e7a38") + lapis(0, 0, 0.96, "#5a9c46") + lapis(-24, -26, 0.6, "#7cbc56", 0.85) +
      bunga + "</g>" +
      kelopakJatuh(r, 16, [1060, 1440, 380, 560], ["#ffffff", "#fff6ea"], "kelopak") +
      bungaLiar + angin +
      rumput(r, { xMin: -20, xMax: 1620, y: 900, step: 9, hMin: 50, hMax: 130, kelompok: 10,
        warna: ["#4c9a3a", "#5aa844", "#67b54d", "#3f8a33", "#79c15a"] });
    return { svg: d, fokusX: 1250 };
  }

  // ======================================================================
  // BERAWAN — siluet gedung tinggi di bawah awan kelabu
  // ======================================================================
  function berawan(u) {
    var r = rng(33);
    function gedung(warna, minTop, maxTop, minW, maxW, jendela) {
      var out = "", x = -20;
      while (x < W + 20) {
        var w = antara(r, minW, maxW), top = antara(r, minTop, maxTop);
        out += '<rect x="' + f(x) + '" y="' + f(top) + '" width="' + f(w) + '" height="' + f(H - top) + '" fill="' + warna + '"/>';
        var u2 = r();
        if (u2 < 0.25) out += '<rect x="' + f(x + w * 0.2) + '" y="' + f(top - 26) + '" width="' + f(w * 0.6) + '" height="26" fill="' + warna + '"/>';
        else if (u2 < 0.45) out += '<line x1="' + f(x + w / 2) + '" y1="' + f(top) + '" x2="' + f(x + w / 2) + '" y2="' + f(top - 60) + '" stroke="' + warna + '" stroke-width="4"/>';
        else if (u2 < 0.6) out += '<rect x="' + f(x + w * 0.6) + '" y="' + f(top - 18) + '" width="16" height="18" rx="3" fill="' + warna + '"/>';
        if (jendela) {
          for (var yy = top + 14; yy < H - 10; yy += 18) {
            for (var xx = x + 8; xx < x + w - 10; xx += 14) {
              if (r() < jendela) out += '<rect x="' + f(xx) + '" y="' + f(yy) + '" width="6" height="9" fill="#f6d98f" opacity="' + f(antara(r, 0.45, 0.95)) + '"/>';
            }
          }
        }
        x += w + antara(r, 0, 10);
      }
      return out;
    }
    var burung = "";
    for (var i = 0; i < 6; i++) {
      var bx = antara(r, 0, 300), by = antara(r, 180, 320), s = antara(r, 0.7, 1.2);
      burung += '<path d="M' + f(bx) + " " + f(by) + " q" + f(7 * s) + " " + f(-7 * s) + " " + f(14 * s) + " 0 q" + f(7 * s) + " " + f(-7 * s) + " " + f(14 * s) + ' 0" fill="none" stroke="#4d5662" stroke-width="2.5" stroke-linecap="round"/>';
    }
    var d = "<defs>" +
      gradienV("langit" + u, [[0, "#86929f"], [0.5, "#b9c2cb"], [1, "#e1e3e1"]]) +
      gradienV("kabut" + u, [[0, "#dde1e3", 0], [1, "#dde1e3", 0.85]]) +
      "</defs>" +
      '<rect width="1600" height="900" fill="url(#langit' + u + ')"/>' +
      awan(-60, 140, 1.6, "#cfd5db", "#98a2ad", "melayang", "animation-duration:60s") +
      awan(560, 90, 1.9, "#d6dbe0", "#9ea8b2", "melayang", "animation-duration:70s;animation-delay:-20s") +
      awan(1150, 160, 1.5, "#cad1d8", "#949fab", "melayang", "animation-duration:55s;animation-delay:-8s") +
      awan(300, 330, 1.0, "#dfe3e6", "#b1b9c1", "melayang", "animation-duration:48s;animation-delay:-30s") +
      awan(1000, 360, 1.1, "#dfe3e6", "#b1b9c1", "melayang", "animation-duration:52s;animation-delay:-4s") +
      '<g class="terbang">' + burung + "</g>" +
      gedung("#aeb7c0", 360, 560, 50, 110, 0) +
      '<rect y="450" width="1600" height="450" fill="url(#kabut' + u + ')" opacity="0.6"/>' +
      gedung("#7f8a96", 470, 650, 60, 130, 0.12) +
      '<rect y="600" width="1600" height="300" fill="url(#kabut' + u + ')" opacity="0.45"/>' +
      gedung("#4c5662", 600, 760, 70, 150, 0.22);
    return { svg: d, fokusX: 800 };
  }

  // ======================================================================
  // HUJAN — gerimis di taman, ada ayunan
  // ======================================================================
  function hujanTaman(u) {
    var r = rng(44);
    var riak = "";
    [[560, 800, 90], [980, 830, 120], [1380, 790, 80], [250, 850, 110]].forEach(function (p, i) {
      riak += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + f(p[2] * 0.18) + '" fill="#9fb4c4" opacity="0.7"/>';
      for (var k = 0; k < 3; k++) {
        riak += '<ellipse class="riak" style="animation-delay:' + f(-(i * 0.7 + k * 0.9)) + 's" cx="' + f(p[0] + antara(r, -p[2] * 0.5, p[2] * 0.5)) +
          '" cy="' + p[1] + '" rx="22" ry="5" fill="none" stroke="#e6eef4" stroke-width="2"/>';
      }
    });
    var pohonJauh = "";
    for (var x = -40; x < W + 60; x += antara(r, 60, 110)) {
      pohonJauh += '<circle cx="' + f(x) + '" cy="' + f(antara(r, 540, 580)) + '" r="' + f(antara(r, 50, 85)) + '" fill="#6d8a84"/>';
    }
    var d = "<defs>" +
      gradienV("langit" + u, [[0, "#5f6f84"], [0.55, "#9fafbf"], [1, "#c7d0d4"]]) +
      gradienR("lampu" + u, [[0, "#ffe2a3", 0.9], [0.35, "#ffd27a", 0.35], [1, "#ffd27a", 0]]) +
      "</defs>" +
      '<rect width="1600" height="900" fill="url(#langit' + u + ')"/>' +
      awan(-80, 90, 1.7, "#8d9aaa", "#6c7a8c", "melayang", "animation-duration:50s") +
      awan(520, 60, 2.0, "#94a1b0", "#707e8f", "melayang", "animation-duration:64s;animation-delay:-12s") +
      awan(1150, 100, 1.6, "#8b98a8", "#697788", "melayang", "animation-duration:56s;animation-delay:-30s") +
      pohonJauh +
      '<rect y="575" width="1600" height="40" fill="#6d8a84"/>' +
      '<path d="M0 610 C400 590 1200 590 1600 612 L1600 900 L0 900Z" fill="#6f9767"/>' +
      '<path d="M720 900 C760 800 900 700 1060 640 L1150 640 C1000 710 920 800 960 900Z" fill="#b9b2a2" opacity="0.8"/>' +
      // pohon besar kiri
      '<path d="M300 720 C312 660 316 560 318 470 L352 470 C354 560 360 660 374 720Z" fill="#4f3b2e"/>' +
      '<g class="goyang-pohon">' +
      '<circle cx="335" cy="400" r="150" fill="#3f6a4e"/><circle cx="220" cy="450" r="100" fill="#3f6a4e"/><circle cx="450" cy="450" r="104" fill="#3f6a4e"/>' +
      '<circle cx="310" cy="370" r="110" fill="#4f7d5b"/><circle cx="420" cy="420" r="70" fill="#4f7d5b"/><circle cx="270" cy="330" r="60" fill="#5f8f69"/></g>' +
      // bangku + payung merah
      '<g fill="#7a5236"><rect x="600" y="668" width="170" height="12" rx="4"/><rect x="600" y="640" width="170" height="10" rx="4"/>' +
      '<rect x="612" y="680" width="10" height="40"/><rect x="748" y="680" width="10" height="40"/></g>' +
      '<path d="M790 720 L760 640" stroke="#3b2a20" stroke-width="4"/><path d="M732 652 C740 610 790 600 812 628 Z" fill="#d9483b"/>' +
      // ayunan
      '<g stroke="#9c4a32" stroke-width="12" stroke-linecap="round"><line x1="980" y1="720" x2="1030" y2="470"/><line x1="1080" y1="720" x2="1030" y2="470"/>' +
      '<line x1="1260" y1="720" x2="1310" y2="470"/><line x1="1360" y1="720" x2="1310" y2="470"/></g>' +
      '<line x1="1015" y1="470" x2="1325" y2="470" stroke="#7a5236" stroke-width="16" stroke-linecap="round"/>' +
      '<g class="ayun" style="transform-origin:1120px 470px"><line x1="1092" y1="470" x2="1092" y2="650" stroke="#d8c8a2" stroke-width="4"/>' +
      '<line x1="1150" y1="470" x2="1150" y2="650" stroke="#d8c8a2" stroke-width="4"/><rect x="1080" y="648" width="82" height="12" rx="4" fill="#c57b45"/></g>' +
      '<g class="ayun" style="transform-origin:1220px 470px;animation-delay:-1.7s;animation-duration:4.6s"><line x1="1192" y1="470" x2="1192" y2="640" stroke="#d8c8a2" stroke-width="4"/>' +
      '<line x1="1250" y1="470" x2="1250" y2="640" stroke="#d8c8a2" stroke-width="4"/><rect x="1180" y="638" width="82" height="12" rx="4" fill="#4f8fa8"/></g>' +
      // lampu taman
      '<circle class="pendar" cx="1470" cy="480" r="170" fill="url(#lampu' + u + ')"/>' +
      '<rect x="1464" y="490" width="12" height="235" fill="#323a45"/><path d="M1448 470 L1492 470 L1484 500 L1456 500Z" fill="#323a45"/><rect x="1458" y="478" width="24" height="18" fill="#ffe7ae"/>' +
      riak +
      rumput(r, { xMin: -20, xMax: 1620, y: 900, step: 12, hMin: 30, hMax: 70, kelompok: 8, warna: ["#4d7a4a", "#5b8a55", "#426e41"] }) +
      hujan(r, { jumlah: 260, panjang: 34, miring: -0.12, warna: "#e7eef5", tebal: 2, durasi: 0.9 });
    return { svg: d, fokusX: 1100 };
  }

  // ======================================================================
  // BADAI PETIR — petir menyambar di ujung jalan panjang
  // ======================================================================
  function badai(u) {
    var r = rng(55), HZ = 545, VX = 800;
    function py(z) { return HZ + 355 / z; }          // y di layar untuk jarak z
    function sk(y) { return (y - HZ) / 355; }        // skala perspektif
    var garisTengah = "";
    for (var z = 1; z < 40; z += 1.4) {
      var y1 = py(z), y2 = py(z + 0.6), w1 = 9 * sk(y1), w2 = 9 * sk(y2);
      garisTengah += '<polygon points="' + f(VX - w1) + "," + f(y1) + " " + f(VX + w1) + "," + f(y1) + " " + f(VX + w2) + "," + f(y2) + " " + f(VX - w2) + "," + f(y2) + '" fill="#e9e3b4" opacity="0.8"/>';
    }
    var tiang = "", kabel = "", puncak = [];
    [1, 1.7, 2.8, 4.6, 7.5, 12, 20].forEach(function (z) {
      var y = py(z), s = sk(y), x = VX + 560 * s, atas = y - 300 * s;
      tiang += '<line x1="' + f(x) + '" y1="' + f(y) + '" x2="' + f(x) + '" y2="' + f(atas) + '" stroke="#1a1828" stroke-width="' + f(Math.max(1.5, 12 * s)) + '"/>' +
        '<line x1="' + f(x - 40 * s) + '" y1="' + f(atas + 14 * s) + '" x2="' + f(x + 40 * s) + '" y2="' + f(atas + 14 * s) + '" stroke="#1a1828" stroke-width="' + f(Math.max(1, 7 * s)) + '"/>';
      puncak.push([x, atas + 14 * s, s]);
    });
    for (var i = 0; i < puncak.length - 1; i++) {
      var a = puncak[i], b = puncak[i + 1];
      [-36, 36].forEach(function (o) {
        kabel += '<path d="M' + f(a[0] + o * a[2]) + " " + f(a[1]) + " Q" + f((a[0] + b[0]) / 2) + " " + f((a[1] + b[1]) / 2 + 30 * a[2]) + " " +
          f(b[0] + o * b[2]) + " " + f(b[1]) + '" stroke="#1a1828" stroke-width="2" fill="none"/>';
      });
    }
    var pagar = "";
    [1, 1.5, 2.2, 3.2, 4.6, 6.6, 9.5, 14].forEach(function (z) {
      var y = py(z), s = sk(y), x = VX - 520 * s;
      pagar += '<line x1="' + f(x) + '" y1="' + f(y) + '" x2="' + f(x) + '" y2="' + f(y - 70 * s) + '" stroke="#1d2a24" stroke-width="' + f(Math.max(1.5, 8 * s)) + '"/>';
    });
    var petir = "M792 30 L760 150 L802 168 L752 300 L796 316 L768 420 L808 432 L800 546";
    var cabang = "M760 150 L700 222 L716 232 L660 300 M752 300 L830 362 L814 372 L862 424";
    var d = "<defs>" +
      gradienV("langit" + u, [[0, "#151330"], [0.6, "#35305a"], [1, "#6a5c86"]]) +
      gradienV("jalan" + u, [[0, "#4a4658"], [1, "#2a2833"]]) +
      gradienV("pantul" + u, [[0, "#d9d2ff", 0.9], [1, "#d9d2ff", 0]]) +
      '<filter id="pijar' + u + '" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      "</defs>" +
      '<rect width="1600" height="900" fill="url(#langit' + u + ')"/>' +
      awan(-100, 120, 1.9, "#3d3862", "#26223f", "melayang", "animation-duration:40s") +
      awan(500, 60, 2.2, "#433e6b", "#2a2645", "melayang", "animation-duration:46s;animation-delay:-10s") +
      awan(1120, 130, 1.8, "#3d3862", "#26223f", "melayang", "animation-duration:42s;animation-delay:-22s") +
      // awan yang menyala saat petir
      '<g class="kilat">' + awan(500, 60, 2.2, "#9f93d9", "#6a5fa8") + "</g>" +
      '<g class="kilat" filter="url(#pijar' + u + ')"><path d="' + petir + " " + cabang + '" stroke="#b9a8ff" stroke-width="14" fill="none" stroke-linejoin="round" opacity="0.6"/>' +
      '<path d="' + petir + " " + cabang + '" stroke="#ffffff" stroke-width="4.5" fill="none" stroke-linejoin="round"/></g>' +
      '<g class="kilat kilat-2"><path d="M1380 60 L1360 170 L1392 180 L1366 290" stroke="#e4dcff" stroke-width="3" fill="none" filter="url(#pijar' + u + ')"/></g>' +
      // ladang & jalan
      '<path d="M0 545 L1600 545 L1600 900 L0 900Z" fill="#26322c"/>' +
      '<path d="M0 545 C300 540 600 548 800 545 C1000 542 1300 548 1600 545 L1600 600 L0 600Z" fill="#2f3d35"/>' +
      '<polygon points="800,545 380,900 1220,900" fill="url(#jalan' + u + ')"/>' +
      '<polygon class="kilat" points="790,548 810,548 900,900 700,900" fill="url(#pantul' + u + ')" opacity="0.5"/>' +
      '<line x1="800" y1="545" x2="380" y2="900" stroke="#77738a" stroke-width="3"/><line x1="800" y1="545" x2="1220" y2="900" stroke="#77738a" stroke-width="3"/>' +
      garisTengah + pagar + kabel + tiang +
      rumput(r, { xMin: -20, xMax: 380, y: 900, step: 10, hMin: 40, hMax: 100, kelompok: 4, warna: ["#1d2a24", "#24332b"] }) +
      rumput(r, { xMin: 1220, xMax: 1620, y: 900, step: 10, hMin: 40, hMax: 100, kelompok: 4, warna: ["#1d2a24", "#24332b"] }) +
      hujan(r, { jumlah: 320, panjang: 46, miring: -0.3, warna: "#c9c4e6", tebal: 2, durasi: 0.6 }) +
      '<rect class="kilat kilatan" width="1600" height="900" fill="#efeaff"/>';
    return { svg: d, fokusX: 800 };
  }

  // ======================================================================
  // SEJUK — jalan setapak di bawah pepohonan rindang menuju bukit
  // ======================================================================
  function sejuk(u) {
    var r = rng(66);
    function campur(a, b, t) {
      var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); });
      var pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); });
      return "#" + pa.map(function (v, i) { var c = Math.round(v + (pb[i] - v) * t).toString(16); return c.length < 2 ? "0" + c : c; }).join("");
    }
    function pohon(x, y, s) {
      var t = Math.min(1, Math.max(0, (s - 0.15) / 1.0));       // 0 = jauh, 1 = dekat
      var gelap = campur("#9fbfae", "#2f5a3c", t), terang = campur("#b9d6c0", "#4f8a55", t), batang = campur("#a7a39a", "#4b3526", t);
      return '<rect x="' + f(x - 10 * s) + '" y="' + f(y - 220 * s) + '" width="' + f(20 * s) + '" height="' + f(220 * s) + '" fill="' + batang + '"/>' +
        '<ellipse cx="' + f(x) + '" cy="' + f(y - 260 * s) + '" rx="' + f(95 * s) + '" ry="' + f(150 * s) + '" fill="' + gelap + '"/>' +
        '<ellipse cx="' + f(x - 22 * s) + '" cy="' + f(y - 300 * s) + '" rx="' + f(55 * s) + '" ry="' + f(95 * s) + '" fill="' + terang + '"/>';
    }
    var kiri = [[742, 520, 0.16], [712, 545, 0.22], [670, 575, 0.3], [600, 615, 0.42], [500, 670, 0.6], [360, 750, 0.85], [170, 860, 1.2]];
    var kanan = [[878, 520, 0.16], [910, 545, 0.22], [955, 575, 0.3], [1030, 615, 0.42], [1140, 670, 0.6], [1290, 750, 0.85], [1480, 860, 1.2]];
    var pohonStr = "";
    for (var i = 0; i < kiri.length; i++) pohonStr += pohon(kiri[i][0], kiri[i][1], kiri[i][2]) + pohon(kanan[i][0], kanan[i][1], kanan[i][2]);
    var tajuk = "";
    [[0, 0, 300], [160, -40, 220], [320, -60, 170], [-40, 220, 220], [1600, 0, 300], [1440, -40, 220], [1280, -60, 170], [1640, 220, 220]].forEach(function (b) {
      tajuk += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#2d5638"/>';
    });
    [[60, -10, 200], [230, -30, 140], [1540, -10, 200], [1370, -30, 140]].forEach(function (b) {
      tajuk += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#3f7447"/>';
    });
    var kabut = "";
    [[400, 560, 420], [1200, 590, 460], [800, 640, 520]].forEach(function (k, j) {
      kabut += '<ellipse class="kabut-gerak" style="animation-delay:' + (-j * 6) + 's" cx="' + k[0] + '" cy="' + k[1] + '" rx="' + k[2] + '" ry="40" fill="#ffffff" opacity="0.45" filter="url(#kabur' + u + ')"/>';
    });
    var d = "<defs>" +
      gradienV("langit" + u, [[0, "#9fd0da"], [0.55, "#dff0e6"], [1, "#fbf0d4"]]) +
      gradienV("sinar" + u, [[0, "#fffbe8", 0.7], [1, "#fffbe8", 0]]) +
      gradienR("pagi" + u, [[0, "#fff7dc", 1], [1, "#fff7dc", 0]]) +
      blur("kabur" + u, 18) +
      "</defs>" +
      '<rect width="1600" height="900" fill="url(#langit' + u + ')"/>' +
      '<circle cx="860" cy="360" r="260" fill="url(#pagi' + u + ')"/>' +
      awan(380, 230, 0.6, "#ffffff", "#e3f0ec", "melayang", "animation-duration:40s") +
      awan(1080, 200, 0.5, "#ffffff", "#e3f0ec", "melayang", "animation-duration:46s;animation-delay:-15s") +
      // bukit jauh dengan pohon kecil di puncak
      '<path d="M0 560 C300 520 520 462 820 442 C1100 466 1300 520 1600 545 L1600 900 L0 900Z" fill="#b6d3bd"/>' +
      '<rect x="826" y="414" width="4" height="30" fill="#8aa596"/><circle cx="828" cy="408" r="16" fill="#97b8a2"/>' +
      '<path d="M0 640 C300 600 600 560 800 555 C1000 560 1300 600 1600 630 L1600 900 L0 900Z" fill="#9cc49a"/>' +
      '<path d="M0 760 C300 700 600 640 800 620 C1000 640 1300 700 1600 760 L1600 900 L0 900Z" fill="#82b479"/>' +
      // jalan setapak berkelok
      '<path d="M620 900 C700 780 860 700 780 600 C740 540 800 490 815 448 L825 448 C834 495 796 545 826 600 C910 700 830 800 1000 900Z" fill="#e3c899" stroke="#c9a874" stroke-width="3"/>' +
      '<path d="M810 900 C820 800 880 700 806 600 C780 560 812 500 820 452" fill="none" stroke="#f3dfb7" stroke-width="6" opacity="0.7"/>' +
      kabut + pohonStr +
      '<g class="sinar-cahaya"><polygon points="520,0 640,0 980,900 700,900" fill="url(#sinar' + u + ')"/>' +
      '<polygon points="760,0 830,0 1160,900 980,900" fill="url(#sinar' + u + ')" opacity="0.7"/></g>' +
      '<g class="goyang-pohon">' + tajuk + "</g>" +
      kelopakJatuh(r, 18, [100, 1500, 60, 400], ["#e9c46a", "#f4a261", "#9cc36b", "#d98b4a"], "daun") +
      rumput(r, { xMin: -20, xMax: 640, y: 900, step: 10, hMin: 40, hMax: 110, kelompok: 5, warna: ["#5c9a50", "#6aab5b", "#4f8a46"] }) +
      rumput(r, { xMin: 990, xMax: 1620, y: 900, step: 10, hMin: 40, hMax: 110, kelompok: 5, warna: ["#5c9a50", "#6aab5b", "#4f8a46"] });
    return { svg: d, fokusX: 820 };
  }

  var PEMBUAT = { panas: panas, cerah: cerah, berawan: berawan, hujan: hujanTaman, badai: badai, sejuk: sejuk };

  function latar(cuaca) {
    var buat = PEMBUAT[cuaca];
    if (!buat) throw new Error("Tidak ada latar untuk cuaca: " + cuaca);
    var u = "-" + cuaca + "-" + (++hitungUid);
    var hasil = buat(u);
    return {
      fokusX: hasil.fokusX,
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + hasil.svg + "</svg>"
    };
  }

  var api = { latar: latar, UKURAN: { lebar: W, tinggi: H } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else { root.Senja = root.Senja || {}; root.Senja.latar = latar; root.Senja.UKURAN_LATAR = api.UKURAN; }
})(this);
