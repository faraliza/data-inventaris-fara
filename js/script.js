const merek = ["Wardah", "Somethinc", "Skintific", "Azarine", "Emina",
               "Avoskin", "Scarlett", "Cetaphil", "Glad2Glow", "Originote"];

const jenis = ["Face Wash", "Toner", "Serum", "Moisturizer", "Sunscreen",
               "Masker", "Eye Cream", "Lip Balm", "Body Lotion", "Scrub"];

const ket = ["Terjual", "Terjual", "Terjual", "Refund", "Reject"];

// 1. Array of Object
const dataInventaris = [];

for (let i = 0; i < 100; i++) {
  const j = jenis[Math.floor(i / 10)];
  const masuk = 60 + (i * 7) % 90;
  const keluar = (i * 11) % 50 + 5;

  dataInventaris.push({
    kode: String(i + 1).padStart(4, "0"),
    nama: merek[i % 10] + " " + j,
    kategori: j,
    stokIn: masuk,
    stokOut: keluar,
    keterangan: ket[i % 5],
    stokAkhir: masuk - keluar
  });
}

// 2. Ringkasan
let totalIn = 0, totalOut = 0, totalAkhir = 0;

for (const d of dataInventaris) {
  totalIn += d.stokIn;
  totalOut += d.stokOut;
  totalAkhir += d.stokAkhir;
}

document.getElementById("jumlah").textContent = dataInventaris.length;
document.getElementById("totalIn").textContent = totalIn;
document.getElementById("totalOut").textContent = totalOut;
document.getElementById("totalAkhir").textContent = totalAkhir;

// 3. Pilihan kategori
const isi = document.getElementById("isi");
const cari = document.getElementById("cari");
const pilih = document.getElementById("pilih");

pilih.innerHTML = "<option value=''>Semua kategori</option>";

for (const k of jenis) {
  pilih.innerHTML += `<option>${k}</option>`;
}

// 4. Tampilkan ke tabel (looping + DOM)
function tampilkan() {
  isi.innerHTML = "";
  const kata = cari.value.toLowerCase();

  for (const d of dataInventaris) {
    const cocok = (d.nama.toLowerCase().includes(kata) || d.kode.includes(kata))
      && (pilih.value === "" || d.kategori === pilih.value);

    if (cocok) {
      const baris = document.createElement("tr");

      baris.innerHTML = `
        <td>${d.kode}</td>
        <td>${d.nama}</td>
        <td>${d.kategori}</td>
        <td>${d.stokIn}</td>
        <td>${d.stokOut}</td>
        <td><span class="badge ${d.keterangan}">${d.keterangan}</span></td>
        <td>${d.stokAkhir}</td>`;

      isi.appendChild(baris);
    }
  }
}

cari.addEventListener("input", tampilkan);
pilih.addEventListener("change", tampilkan);

tampilkan();