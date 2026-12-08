/*
 * UI Kedai Kopi Senja.
 * Cuaca diambil dari Open-Meteo (gratis, tanpa API key) berdasarkan lokasi
 * browser. Kalau izin lokasi ditolak, pakai koordinat default (Jakarta).
 * Kalau internet/API gagal, pengguna tetap bisa pilih cuaca manual.
 */
(function () {
  var Senja = window.Senja;
  var MENU = window.SENJA_MENU;

  var LOKASI_DEFAULT = { lat: -6.2, lon: 106.82, nama: "Jakarta (default)" };
  var IKON_KATEGORI = { "kopi": "☕", "non-kopi": "🍵", "makanan": "🍰" };

  var el = {
    status: document.getElementById("status-cuaca"),
    ikon: document.getElementById("ikon-cuaca"),
    label: document.getElementById("label-cuaca"),
    detail: document.getElementById("detail-cuaca"),
    pesan: document.getElementById("pesan-cuaca"),
    rekom: document.getElementById("rekomendasi"),
    pilihan: document.getElementById("pilihan-cuaca"),
    menuLengkap: document.getElementById("menu-lengkap"),
    muatUlang: document.getElementById("muat-ulang")
  };

  function kartuMenu(item, nomor) {
    var li = document.createElement("li");
    li.className = "kartu";
    li.innerHTML =
      (nomor ? '<span class="nomor">#' + nomor + "</span>" : "") +
      '<span class="kartu-ikon" aria-hidden="true">' + IKON_KATEGORI[item.kategori] + "</span>" +
      '<h3></h3><p class="desk"></p>' +
      '<div class="kartu-bawah"><span class="tag"></span><span class="harga"></span></div>';
    li.querySelector("h3").textContent = item.nama;
    li.querySelector(".desk").textContent = item.deskripsi;
    li.querySelector(".tag").textContent =
      item.kategori + (item.suhu !== "-" ? " · " + item.suhu : "");
    li.querySelector(".harga").textContent = Senja.formatRupiah(item.harga);
    return li;
  }

  function tampilkan(cuaca, detail) {
    var info = Senja.CUACA[cuaca];
    document.body.dataset.cuaca = cuaca;
    el.ikon.textContent = info.ikon;
    el.label.textContent = info.label;
    el.detail.textContent = detail || "Mode simulasi";
    el.pesan.textContent = info.pesan;

    el.rekom.innerHTML = "";
    Senja.rekomendasi(MENU, cuaca).forEach(function (item, i) {
      el.rekom.appendChild(kartuMenu(item, i + 1));
    });

    Array.prototype.forEach.call(el.pilihan.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.cuaca === cuaca));
    });
  }

  function ambilLokasi() {
    return new Promise(function (resolve) {
      if (!navigator.geolocation) return resolve(LOKASI_DEFAULT);
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude, nama: "lokasimu" });
        },
        function () { resolve(LOKASI_DEFAULT); },
        { timeout: 8000, maximumAge: 10 * 60 * 1000 }
      );
    });
  }

  function ambilCuaca(lok) {
    var url = "https://api.open-meteo.com/v1/forecast" +
      "?latitude=" + lok.lat.toFixed(3) +
      "&longitude=" + lok.lon.toFixed(3) +
      "&current=temperature_2m,weather_code&timezone=auto";
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (data) {
      return { suhu: data.current.temperature_2m, kode: data.current.weather_code };
    });
  }

  function muatCuacaAsli() {
    el.status.classList.add("memuat");
    el.label.textContent = "Mengecek cuaca…";
    el.detail.textContent = "";
    el.pesan.textContent = "";
    ambilLokasi()
      .then(function (lok) {
        return ambilCuaca(lok).then(function (c) {
          var kat = Senja.klasifikasiCuaca(c.kode, c.suhu);
          tampilkan(kat, Math.round(c.suhu) + "°C · " + lok.nama);
        });
      })
      .catch(function () {
        tampilkan("cerah", "Gagal ambil cuaca, pilih cuaca manual di bawah");
      })
      .then(function () { el.status.classList.remove("memuat"); });
  }

  function renderPilihan() {
    Object.keys(Senja.CUACA).forEach(function (key) {
      var b = document.createElement("button");
      b.type = "button";
      b.dataset.cuaca = key;
      b.setAttribute("aria-pressed", "false");
      b.textContent = Senja.CUACA[key].ikon + " " + Senja.CUACA[key].label;
      b.addEventListener("click", function () { tampilkan(key); });
      el.pilihan.appendChild(b);
    });
  }

  function renderMenuLengkap() {
    var grup = { "kopi": "Kopi", "non-kopi": "Non-Kopi", "makanan": "Makanan & Camilan" };
    Object.keys(grup).forEach(function (kat) {
      var sec = document.createElement("section");
      var h = document.createElement("h3");
      h.textContent = grup[kat];
      var ul = document.createElement("ul");
      ul.className = "daftar";
      MENU.filter(function (m) { return m.kategori === kat; }).forEach(function (m) {
        var li = document.createElement("li");
        var n = document.createElement("span");
        n.textContent = m.nama + (m.suhu !== "-" ? " (" + m.suhu + ")" : "");
        var p = document.createElement("span");
        p.className = "harga";
        p.textContent = Senja.formatRupiah(m.harga);
        li.appendChild(n);
        li.appendChild(p);
        ul.appendChild(li);
      });
      sec.appendChild(h);
      sec.appendChild(ul);
      el.menuLengkap.appendChild(sec);
    });
  }

  renderPilihan();
  renderMenuLengkap();
  el.muatUlang.addEventListener("click", muatCuacaAsli);
  muatCuacaAsli();
})();
