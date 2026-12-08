// Jalankan: npm test  (atau: node --test)
const test = require("node:test");
const assert = require("node:assert");
const MENU = require("../js/menu-data.js");
const Senja = require("../js/recommend.js");

test("klasifikasi kode cuaca WMO", () => {
  assert.strictEqual(Senja.klasifikasiCuaca(95, 27), "badai");
  assert.strictEqual(Senja.klasifikasiCuaca(63, 26), "hujan");
  assert.strictEqual(Senja.klasifikasiCuaca(81, 33), "hujan"); // hujan menang atas suhu
  assert.strictEqual(Senja.klasifikasiCuaca(0, 33), "panas");
  assert.strictEqual(Senja.klasifikasiCuaca(0, 28), "cerah");
  assert.strictEqual(Senja.klasifikasiCuaca(3, 27), "berawan");
  assert.strictEqual(Senja.klasifikasiCuaca(2, 19), "sejuk");
});

test("selalu 3 rekomendasi unik untuk setiap cuaca", () => {
  for (const cuaca of Object.keys(Senja.CUACA)) {
    for (let seed = 1; seed <= 30; seed++) {
      const hasil = Senja.rekomendasi(MENU, cuaca, { seed });
      assert.strictEqual(hasil.length, 3, cuaca);
      assert.strictEqual(new Set(hasil.map((m) => m.id)).size, 3, cuaca);
      hasil.forEach((m) => assert.ok(m.cocok[cuaca] > 0, `${m.nama} tidak cocok untuk ${cuaca}`));
    }
  }
});

test("rekomendasi berisi kopi, non-kopi, dan makanan", () => {
  for (const cuaca of Object.keys(Senja.CUACA)) {
    const kat = Senja.rekomendasi(MENU, cuaca, { seed: 7 }).map((m) => m.kategori).sort();
    assert.deepStrictEqual(kat, ["kopi", "makanan", "non-kopi"], cuaca);
  }
});

test("hujan → minuman panas, panas terik → minuman dingin", () => {
  const hujan = Senja.rekomendasi(MENU, "hujan", { seed: 1 }).filter((m) => m.kategori !== "makanan");
  hujan.forEach((m) => assert.strictEqual(m.suhu, "panas"));
  const terik = Senja.rekomendasi(MENU, "panas", { seed: 1 }).filter((m) => m.kategori !== "makanan");
  terik.forEach((m) => assert.strictEqual(m.suhu, "dingin"));
});

test("seed sama → hasil sama", () => {
  const a = Senja.rekomendasi(MENU, "berawan", { seed: 20261208 }).map((m) => m.id);
  const b = Senja.rekomendasi(MENU, "berawan", { seed: 20261208 }).map((m) => m.id);
  assert.deepStrictEqual(a, b);
});

test("format rupiah", () => {
  assert.strictEqual(Senja.formatRupiah(22000), "Rp22.000");
  assert.strictEqual(Senja.formatRupiah(1500000), "Rp1.500.000");
});
