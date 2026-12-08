// Jalankan: npm test
const test = require("node:test");
const assert = require("node:assert");
const MENU = require("../js/menu-data.js");
const Senja = require("../js/recommend.js");
const Latar = require("../js/scenes.js");
const Art = require("../js/menu-art.js");

test("setiap cuaca punya latar SVG dengan fokus di dalam kanvas", () => {
  for (const cuaca of Object.keys(Senja.CUACA)) {
    const hasil = Latar.latar(cuaca);
    assert.match(hasil.svg, /^<svg[\s\S]*<\/svg>$/, cuaca);
    assert.ok(hasil.fokusX > 0 && hasil.fokusX < Latar.UKURAN.lebar, cuaca);
  }
});

test("id di dalam latar unik antar-render (aman saat dua latar bertumpuk)", () => {
  const a = Latar.latar("cerah").svg.match(/id="([^"]+)"/g);
  const b = Latar.latar("cerah").svg.match(/id="([^"]+)"/g);
  assert.ok(a.length > 0);
  a.forEach((id) => assert.ok(!b.includes(id), id));
});

test("setiap menu punya ilustrasi sendiri", () => {
  for (const item of MENU) {
    assert.ok(Art.punyaGambar(item.id), `${item.id} ${item.nama} belum punya gambar`);
    assert.match(Art.gambarMenu(item), /^<svg[\s\S]*<\/svg>$/);
  }
});
