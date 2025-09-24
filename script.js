let keranjang = ["Apel", "Jeruk", "Mangga"];
console.log("Awal:", keranjang);

keranjang.push("Pisang");
console.log("Setelah push:", keranjang);

keranjang.unshift("Semangka");
console.log("Setelah unshift:", keranjang);

keranjang.pop();
console.log("Setelah pop:", keranjang);

keranjang.shift();
console.log("Setelah shift:", keranjang);

console.log("Isi keranjang:");
for (let i = 0; i < keranjang.length; i++) {
  console.log(`${i + 1}. ${keranjang[i]}`);
}

const produk = [
  { nama: "Beras", harga: 50000 },
  { nama: "Minyak", harga: 20000 }
];

produk.push({ nama: "Gula", harga: 15000 });
console.log("Setelah push:");
console.table(produk);

produk.pop();
console.log("Setelah pop:");
console.table(produk);

function tambahProduk(nama, harga) {
  produk.push({ nama, harga });
}

function hitungTotal() {
  let total = 0;
  for (let item of produk) {
    total += item.harga;
  }
  return total;
}

if (produk.length > 0) {
  console.log("Produk tersedia");
} else {
  console.log("Produk kosong");
}

tambahProduk("Telur", 30000);
tambahProduk("Kopi", 25000);

console.log("Setelah tambahProduk:");
console.table(produk);

console.log("Total harga semua produk:", hitungTotal());

let hari = new Date().getDay(); 
let namaHari = "";

switch (hari) {
  case 0: namaHari = "Minggu"; break;
  case 1: namaHari = "Senin"; break;
  case 2: namaHari = "Selasa"; break;
  case 3: namaHari = "Rabu"; break;
  case 4: namaHari = "Kamis"; break;
  case 5: namaHari = "Jumat"; break;
  case 6: namaHari = "Sabtu"; break;
  default: namaHari = "Hari tidak valid";
}

console.log("Hari ini:", namaHari);