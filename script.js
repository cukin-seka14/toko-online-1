let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];
let totalHarga = 0;


// HITUNG TOTAL SAAT LOAD
keranjang.forEach(item => {
  totalHarga += item.harga;
});

updateKeranjang();


// TAMBAH PRODUK
function tambahKeKeranjang(nama, harga) {

  keranjang.push({ nama, harga });

  totalHarga += harga;

  simpanCart();
  updateKeranjang();
}


// UPDATE TAMPILAN
function updateKeranjang() {

  const cartList = document.getElementById("cart-list");
  const total = document.getElementById("total");

  cartList.innerHTML = "";

  keranjang.forEach((item, index) => {

    let li = document.createElement("li");

    li.innerHTML = `
      ${item.nama} - ¥${item.harga}
      <button onclick="hapusItem(${index})">❌</button>
    `;

    cartList.appendChild(li);
  });

  total.textContent = totalHarga;
}


// HAPUS ITEM
function hapusItem(index) {

  totalHarga -= keranjang[index].harga;
  keranjang.splice(index, 1);

  simpanCart();
  updateKeranjang();
}


// SIMPAN KE LOCAL STORAGE
function simpanCart() {
  localStorage.setItem("keranjang", JSON.stringify(keranjang));
}


// CHECKOUT (sementara)
function checkout() {

  if (keranjang.length === 0) {
    alert("Keranjang kosong!");
    return;
  }

  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;

  if (!nama || !alamat) {
    alert("Isi nama dan alamat dulu!");
    return;
  }

  // buat daftar produk
  let daftarProduk = "";
  keranjang.forEach(item => {
    daftarProduk += `- ${item.nama} (¥${item.harga})%0A`;
  });

  // pesan WhatsApp
  let pesan =
`Halo Admin, saya ingin order:%0A%0A` +
`🛒 ORDER:%0A${daftarProduk}%0A` +
`💰 Total: ¥${totalHarga}%0A%0A` +
`👤 Nama: ${nama}%0A` +
`📍 Alamat: ${alamat}`;

  // nomor whatsapp (GANTI NOMOR LU)
  let nomor = "6288224781707";

  let url = `https://wa.me/${nomor}?text=${pesan}`;

  window.open(url, "_blank");
}