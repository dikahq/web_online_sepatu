/* ============================================
STEPSTYLE - JavaScript Utama
File: script.js
Deskripsi: Interaktivitas semua halaman
   ============================================ */

// ============================================
// 1. NAVBAR - HAMBURGER MENU (MOBILE)
// ============================================

// Cari elemen hamburger dan daftar link navbar di HTML
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Jika elemen ditemukan (tidak semua halaman perlu ini)
if (hamburger && navLinks) {
    // Saat tombol hamburger diklik...
    hamburger.addEventListener('click', function() {
        // Tambah/hapus class "terbuka" untuk show/hide menu
        navLinks.classList.toggle('terbuka');
    });
}

// ============================================
// 2. TANDAI HALAMAN AKTIF DI NAVBAR
// ============================================

// Ambil nama file halaman saat ini (misal: "produk.html")
const halamanSekarang = window.location.pathname.split('/').pop();

// Ambil semua link di navbar
const semuaLink = document.querySelectorAll('.navbar-links a');

semuaLink.forEach(function(link) {
    // Ambil nama file dari href link (misal: "produk.html")
    const hrefLink = link.getAttribute('href');

    // Jika nama file cocok dengan halaman saat ini, beri class "aktif"
    if (hrefLink === halamanSekarang ||
        (halamanSekarang === '' && hrefLink === 'index.html')) {
        link.classList.add('aktif');
    }
});


// ============================================
// 4. FILTER PRODUK (Halaman Produk)
// ============================================

const tombolFilter = document.querySelectorAll('.filter-btn');
const semuaProduk = document.querySelectorAll('.produk-card[data-kategori]');

if (tombolFilter.length > 0) {
    tombolFilter.forEach(function(tombol) {
        tombol.addEventListener('click', function() {
            // Hapus class aktif dari semua tombol filter
            tombolFilter.forEach(function(t) {
                t.classList.remove('aktif-filter');
            });

            // Beri class aktif pada tombol yang diklik
            this.classList.add('aktif-filter');

            // Ambil kategori dari data-filter attribute
            const kategoriDipilih = this.getAttribute('data-filter');

            // Tampilkan/sembunyikan kartu produk berdasarkan kategori
            semuaProduk.forEach(function(kartu) {
                if (kategoriDipilih === 'semua') {
                    // Tampilkan semua produk
                    kartu.style.display = 'block';
                } else if (kartu.getAttribute('data-kategori') === kategoriDipilih) {
                    // Tampilkan hanya yang sesuai kategori
                    kartu.style.display = 'block';
                } else {
                    // Sembunyikan yang tidak sesuai
                    kartu.style.display = 'none';
                }
            });
        });
    });
}
// ============================================
// Tombol Pesan WhatsApp
// ============================================

const tombolPesan = document.querySelectorAll(".btn-pesan");

tombolPesan.forEach(function(tombol) {

    tombol.addEventListener("click", function(e) {

        e.preventDefault();

        const produk = tombol.dataset.produk;

        const nomor = "6282162303730"; // nomor tanpa tanda +

        const pesan =
            `Halo Jejak Store,

Saya tertarik dengan produk berikut:

*${produk}*

Apakah produk tersebut masih tersedia?

Jika tersedia, saya ingin mengetahui:

* Ukuran yang tersedia
* Pilihan warna
* Ongkos kirim
* Estimasi pengiriman
* Metode pembayaran

Mohon informasinya. Terima kasih.`


        const url =
            `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

        window.open(url, "_blank");

    });

});

// ============================================
// 5. ANIMASI SCROLL - ELEMEN MUNCUL SAAT DISCROLL
// ============================================

// Pilih semua elemen yang ingin diberi animasi
const elemenAnimasi = document.querySelectorAll(
    '.fitur-card, .produk-card, .tim-card, .stat-item'
);

// Fungsi untuk cek apakah elemen sudah terlihat di layar
function cekVisibilitas() {
    elemenAnimasi.forEach(function(el) {
        const posisi = el.getBoundingClientRect();
        // Jika bagian atas elemen sudah masuk viewport
        if (posisi.top < window.innerHeight - 60) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}

// Atur posisi awal elemen (tidak terlihat, sedikit ke bawah)
elemenAnimasi.forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Jalankan cek saat halaman pertama dimuat
cekVisibilitas();

// Jalankan cek setiap kali user scroll
window.addEventListener('scroll', cekVisibilitas);