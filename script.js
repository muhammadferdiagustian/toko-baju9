/* ===== DATA PRODUK (5 produk) ===== */
const PRODUCTS = [
  { id: 1, nama: "Astro Sky Backpack", kategori: "ransel", harga: 125000, gambar: "img/gambar2.jpg",
    deskripsi: "Ransel biru muda dengan banyak kantong dan saku samping untuk botol. Dilengkapi gantungan astronot yang lucu." },
  { id: 2, nama: "Frost Chain Backpack", kategori: "ransel", harga: 155000, gambar: "img/gambar3.jpg",
    deskripsi: "Ransel warna abu muda yang bersih dan modern, dengan aksen rantai dan kantong depan berlapis." },
  { id: 3, nama: "Noir Utiliti Backpack", kategori: "Ransel", harga: 235000, gambar: "img/gambar4.jpg",
    deskripsi: "Ransel hitam dengan kombinasi putih, dilengkapi rantai dan buckle. Kapasitas luas untuk kuliah maupun bepergian." },
  { id: 4, nama: "Urban Noir Massenger", kategori: "Tas selempang", harga: 185000, gambar: "img/gambar5.jpg",
    deskripsi: "Tas selempang hitam bergaya minimalis dengan penutup lipat. Praktis dan cocok untuk aktivitas harian." },
  { id: 5, nama: "Cream Buckle Messenger", kategori: "Tas selempang", harga: 325000, gambar: "img/gambar6.jpg",
    deskripsi: "Tas selempang warna krem dengan tali buckle hitam dan kantong depan. Tampilan bersih dan mudah dipadukan." },
  { id: 6, nama: "Sand Patch Messenger", kategori: "Tas selempang", harga: 225000, gambar: "img/gambar7.jpg",
    deskripsi: "Tas selempang warna krem dengan aksen patch dan gantungan karakter. Gayanya santai dan penuh karakter." },
  { id: 7, nama: "Ocean Breeze Messenger", kategori: "Tas selempang", harga: 150000, gambar: "img/gambar8.jpg",
    deskripsi: "Tas selempang biru langit yang segar dengan tali panjang yang nyaman. Ringan dipakai sepanjang hari." },
  { id: 8, nama: "Washed Charcoal", kategori: "Tas selempang", harga: 245000, gambar: "img/gambar9.jpg",
    deskripsi: "Tas selempang abu gelap dengan efek washed yang memberi kesan vintage. Cocok untuk gaya kasual." },
  { id: 9, nama: "MFY Mono Backpack", kategori: "Ransel", harga: 355000, gambar: "img/gambar10.jpg",
    deskripsi: "Ransel hitam putih dengan huruf besar di bagian depan. Tampilan berani dan sporty untuk anak muda." },
  { id: 10, nama: "Aqua Script Backpack", kategori: "Ransel", harga: 365000, gambar: "img/gambar11.jpg",
    deskripsi: "Ransel biru muda dengan tulisan di tali dan kantong depan yang luas. Tampilan segar dan simpel." },
  { id: 11, nama: "Starry Dot Backpack", kategori: "Ransel", harga: 265000, gambar: "img/gambar12.jpg",
    deskripsi: "Ransel warna krem bermotif bintang dan titik-titik. Manis dan unik, cocok untuk sekolah atau kuliah." },
  { id: 12, nama: "Blush Bunny Backpack", kategori: "Ransel", harga: 395000, gambar: "img/gambar13.jpg",
    deskripsi: "Ransel beige kemerahan dengan banyak kantong dan gantungan boneka kelinci. Lembut dan fungsional." }
];

/* ===== FUNGSI UMUM ===== */
const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");

function load(key, def) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v === null ? def : v;
  } catch (e) {
    return def;
  }
}
function save(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}
function esc(str) {
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}
function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1800);
}
const imgTag = (p) =>
  `<img src="${p.gambar}" alt="${p.nama}" onerror="this.remove()">`;

/* ===== KERANJANG ===== */
const getCart = () =>
  load("cart", []).filter((i) => PRODUCTS.some((p) => p.id === i.id));
const cartCount = () => getCart().reduce((s, i) => s + i.qty, 0);
const cartTotal = () =>
  getCart().reduce((s, i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    return s + p.harga * i.qty;
  }, 0);

function updateBadge() {
  const b = document.getElementById("badge");
  if (b) b.textContent = cartCount();
}

function addToCart(id) {
  const cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (item) item.qty++;
  else cart.push({ id: id, qty: 1 });
  save("cart", cart);
  updateBadge();
  toast("Ditambahkan ke keranjang");
}

function changeQty(id, delta) {
  let cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
  save("cart", cart);
  updateBadge();
  initKeranjang();
}

function removeItem(id) {
  save("cart", getCart().filter((i) => i.id !== id));
  updateBadge();
  initKeranjang();
}

/* ===== HEADER, FOOTER, MODAL ===== */
function renderLayout() {
  const page = location.pathname.split("/").pop() || "index.html";
  const links = [
    ["index.html", "Beranda"],
    ["produk.html", "Produk"],
    ["keranjang.html", "Keranjang"],
    ["pesanan.html", "Pesanan"]
  ];
  const nav = links
    .map(([href, label]) => {
      const aktif = page === href ? "aktif" : "";
      const badge = href === "keranjang.html" ? '<span class="badge" id="badge">0</span>' : "";
      return `<a href="${href}" class="${aktif}">${label}${badge}</a>`;
    })
    .join("");

  document.getElementById("header").innerHTML =
    `<header class="navbar"><a href="index.html" class="logo"><img src="img/logo.jpg" alt="Logo" class="logo-img">Toko<span>Tas</span></a><nav>${nav}</nav></header>`;
  document.getElementById("footer").innerHTML =
    `<footer>&copy; ${new Date().getFullYear()} TokoTas - Digital Store &amp; Order Management</footer>`;

  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="modal" id="modal" onclick="if(event.target===this) tutupDetail()">
       <div class="modal-isi" id="modalIsi"></div>
     </div>`
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") tutupDetail();
  });
  updateBadge();
}

function lihatDetail(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  document.getElementById("modalIsi").innerHTML = `
    <button class="tutup" onclick="tutupDetail()">✕</button>
    <div class="gambar">${imgTag(p)}</div>
    <div class="modal-teks">
      <div class="kat">${p.kategori}</div>
      <h2>${p.nama}</h2>
      <div class="harga">${rupiah(p.harga)}</div>
      <p>${p.deskripsi}</p>
      <button class="btn" onclick="addToCart(${p.id}); tutupDetail()">+ Tambah ke Keranjang</button>
    </div>`;
  document.getElementById("modal").classList.add("tampil");
}
function tutupDetail() {
  const m = document.getElementById("modal");
  if (m) m.classList.remove("tampil");
}

/* ===== TAMPIL PRODUK ===== */
function renderProduk(list, el) {
  if (!list.length) {
    el.innerHTML = '<div class="kosong">Produk tidak ditemukan.</div>';
    return;
  }
  el.innerHTML = list
    .map(
      (p) => `
    <div class="kartu">
      <div class="gambar" onclick="lihatDetail(${p.id})">${imgTag(p)}</div>
      <div class="isi">
        <div class="kat">${p.kategori}</div>
        <h3>${p.nama}</h3>
        <div class="harga">${rupiah(p.harga)}</div>
        <button class="btn kecil" onclick="addToCart(${p.id})">+ Keranjang</button>
      </div>
    </div>`
    )
    .join("");
}

function initBeranda() {
  renderProduk(PRODUCTS, document.getElementById("produkUnggulan"));
}

function initProduk() {
  const el = document.getElementById("daftarProduk");
  const cari = document.getElementById("cari");
  const kat = document.getElementById("kategori");
  const urut = document.getElementById("urut");

  const kategoriList = ["Semua Kategori", ...new Set(PRODUCTS.map((p) => p.kategori))];
  kat.innerHTML = kategoriList.map((k) => `<option>${k}</option>`).join("");

  function filter() {
    const q = cari.value.toLowerCase();
    const k = kat.value;
    let hasil = PRODUCTS.filter(
      (p) => p.nama.toLowerCase().includes(q) && (k === "Semua Kategori" || p.kategori === k)
    );
    if (urut.value === "murah") hasil.sort((a, b) => a.harga - b.harga);
    if (urut.value === "mahal") hasil.sort((a, b) => b.harga - a.harga);
    renderProduk(hasil, el);
  }
  cari.addEventListener("input", filter);
  kat.addEventListener("change", filter);
  urut.addEventListener("change", filter);
  filter();
}

/* ===== HALAMAN KERANJANG ===== */
function initKeranjang() {
  const box = document.getElementById("isiKeranjang");
  const ringkasan = document.getElementById("ringkasan");
  const cart = getCart();

  if (!cart.length) {
    box.innerHTML = '<div class="kosong">Keranjang masih kosong. <a href="produk.html">Belanja sekarang</a></div>';
    ringkasan.style.display = "none";
    return;
  }
  ringkasan.style.display = "";

  box.innerHTML = cart
    .map((i) => {
      const p = PRODUCTS.find((x) => x.id === i.id);
      return `
      <div class="baris">
        <div class="ikon">${imgTag(p)}</div>
        <div class="info"><strong>${p.nama}</strong><br><span>${rupiah(p.harga)}</span></div>
        <div class="qty">
          <button onclick="changeQty(${p.id}, -1)">-</button>
          <span>${i.qty}</span>
          <button onclick="changeQty(${p.id}, 1)">+</button>
        </div>
        <strong>${rupiah(p.harga * i.qty)}</strong>
        <button class="btn merah kecil" onclick="removeItem(${p.id})">Hapus</button>
      </div>`;
    })
    .join("");

  document.getElementById("totalKeranjang").textContent = rupiah(cartTotal());
}

/* ===== HALAMAN CHECKOUT ===== */
function initCheckout() {
  const cart = getCart();
  if (!cart.length) {
    location.href = "keranjang.html";
    return;
  }

  document.getElementById("ringkasanCheckout").innerHTML = cart
    .map((i) => {
      const p = PRODUCTS.find((x) => x.id === i.id);
      return `<div class="item-ringkas"><span>${p.nama} x${i.qty}</span><span>${rupiah(p.harga * i.qty)}</span></div>`;
    })
    .join("");
  document.getElementById("totalCheckout").textContent = rupiah(cartTotal());

  document.getElementById("formPesan").addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const hp = document.getElementById("hp").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const metode = document.getElementById("metode").value;
    const err = document.getElementById("pesanError");

    if (nama.length < 3) {
      err.textContent = "Nama minimal 3 karakter.";
      return;
    }
    if (!/^08\d{8,11}$/.test(hp)) {
      err.textContent = "Nomor HP tidak valid (contoh: 081234567890).";
      return;
    }
    if (alamat.length < 10) {
      err.textContent = "Alamat terlalu pendek, tulis lebih lengkap.";
      return;
    }

    const items = cart.map((i) => {
      const p = PRODUCTS.find((x) => x.id === i.id);
      return { nama: p.nama, harga: p.harga, qty: i.qty };
    });

    const orders = load("orders", []);
    orders.unshift({
      id: "ORD-" + Date.now(),
      tanggal: new Date().toLocaleString("id-ID"),
      nama: nama,
      hp: hp,
      alamat: alamat,
      metode: metode,
      items: items,
      total: cartTotal(),
      status: "Diproses"
    });
    save("orders", orders);
    save("cart", []);
    alert("Pesanan berhasil dibuat!");
    location.href = "pesanan.html";
  });
}

/* ===== HALAMAN PESANAN ===== */
function ubahStatus(id, status) {
  const orders = load("orders", []);
  const o = orders.find((x) => x.id === id);
  if (o) o.status = status;
  save("orders", orders);
  toast("Status diperbarui");
}

function hapusPesanan(id) {
  if (!confirm("Hapus pesanan ini?")) return;
  save("orders", load("orders", []).filter((x) => x.id !== id));
  initPesanan();
}

function initPesanan() {
  const box = document.getElementById("daftarPesanan");
  const orders = load("orders", []);

  if (!orders.length) {
    box.innerHTML = '<div class="kosong">Belum ada pesanan.</div>';
    return;
  }

  const statusList = ["Diproses", "Dikirim", "Selesai", "Dibatalkan"];
  box.innerHTML = orders
    .map(
      (o) => `
    <div class="pesanan">
      <div class="atas">
        <strong>${o.id}</strong>
        <span class="detail">${o.tanggal}</span>
      </div>
      <p class="detail"><strong>${esc(o.nama)}</strong> (${esc(o.hp)})<br>${esc(o.alamat)}<br>Pembayaran: ${esc(o.metode)}</p>
      ${o.items.map((i) => `<div class="item-ringkas"><span>${esc(i.nama)} x${i.qty}</span><span>${rupiah(i.harga * i.qty)}</span></div>`).join("")}
      <div class="atas" style="margin-top:12px">
        <strong>Total: <span style="color:var(--accent)">${rupiah(o.total)}</span></strong>
        <div class="aksi">
          <select onchange="ubahStatus('${o.id}', this.value)">
            ${statusList.map((s) => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}
          </select>
          <button class="btn merah kecil" onclick="hapusPesanan('${o.id}')">Hapus</button>
        </div>
      </div>
    </div>`
    )
    .join("");
}

/* ===== JALANKAN SESUAI HALAMAN ===== */
document.addEventListener("DOMContentLoaded", function () {
  renderLayout();
  if (document.getElementById("produkUnggulan")) initBeranda();
  if (document.getElementById("daftarProduk")) initProduk();
  if (document.getElementById("isiKeranjang")) initKeranjang();
  if (document.getElementById("formPesan")) initCheckout();
  if (document.getElementById("daftarPesanan")) initPesanan();
});
