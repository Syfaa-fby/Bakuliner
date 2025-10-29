// ---------------------------------------------
// Fungsi Navigasi Halaman dan Login Dropdown
// ---------------------------------------------
function showPage(pageId, scrollToRekomendasi = false) {
    document.querySelectorAll('.page-content').forEach(page => {
        page.style.display = 'none';
    });
    document.getElementById(pageId).style.display = 'block';
    
    // Perbarui URL Hash (untuk simulasi rute)
    window.location.hash = pageId.replace('page-', '');

    // Jika pindah ke halaman Home dan diminta scroll
    if (pageId === 'page-home' && scrollToRekomendasi) {
        setTimeout(() => {
            document.getElementById('kategori').scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }
    window.scrollTo(0, 0); // Selalu scroll ke atas saat pindah halaman
}

function toggleLoginMenu(event) {
    event.preventDefault();
    const dropdown = document.getElementById('loginDropdown') || document.getElementById('loginDropdownTentang');
    if (dropdown) {
        dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
    }
}

function closeLoginMenu(id = 'loginDropdown') {
    const dropdown = document.getElementById(id);
    if (dropdown) {
        dropdown.style.display = 'none';
    }
}

// ---------------------------------------------
// DATA DUMMY KULINER (LENGKAP dengan OLEH-OLEH & SOUVENIR) 🌟
// ---------------------------------------------
const dataKuliner = [
    // MAKANAN BERAT
    { id: 1, nama: "Soto Banjar Bang Amat", lokasi: "Banjarmasin", kategori: "Berat", rating: 4.8, deskripsi: "Soto ikonik Kalsel dengan kuah kaya rempah, cocok untuk sarapan.", gambar: "soto banjar.jpg" },
    { id: 2, nama: "Ketupat Kandangan Warung Kaum", lokasi: "Kandangan/Banjarmasin", kategori: "Berat", rating: 4.6, deskripsi: "Ketupat dengan kuah santan kental dan lauk ikan gabus (haruan) bakar.", gambar: "ketupat kandangan.jpg" },
    { id: 6, nama: "Patin Baubar (Bakar)", lokasi: "Banjarmasin", kategori: "Berat", rating: 4.7, deskripsi: "Ikan Patin dibakar dengan bumbu khas, disajikan dengan cacapan asam.", gambar: "patin baubar.jpg" },
    { id: 7, nama: "Nasi Itik Gambut", lokasi: "Gambut/Banjarbaru", kategori: "Berat", rating: 4.5, deskripsi: "Bebek (itik) berbumbu merah khas, dimasak hingga empuk, lauk wajib Banjar.", gambar: "https://picsum.photos/300/180?itik" },
    { id: 8, nama: "Nasi Kuning Haruan", lokasi: "Banjarmasin", kategori: "Berat", rating: 4.4, deskripsi: "Nasi kuning gurih dengan lauk ikan gabus (haruan) bumbu habang yang manis pedas.", gambar: "https://picsum.photos/300/180?nasikuning" },
    
    // LAUK PAUK/MAKANAN PENDAMPING
    { id: 3, nama: "Lontong Orari", lokasi: "Banjarmasin", kategori: "Berat", rating: 4.5, deskripsi: "Lontong segitiga legendaris disajikan dengan opor atau haruan.", gambar: "https://picsum.photos/300/180?lontong" },
    { id: 4, nama: "Manday (Kulit Cempedak)", lokasi: "Umum", kategori: "Lauk", rating: 4.4, deskripsi: "Kulit cempedak fermentasi yang digoreng garing, lauk pendamping unik.", gambar: "https://picsum.photos/300/180?manday" },
    { id: 9, nama: "Selada Banjar", lokasi: "Umum", kategori: "Lauk", rating: 4.3, deskripsi: "Salad khas dengan daging/telur, kentang, dan saus mayones pedas manis.", gambar: "https://picsum.photos/300/180?selada" },

    // JAJANAN TRADISIONAL
    { id: 5, nama: "Amparan Tatak", lokasi: "Umum", kategori: "Jajanan", rating: 4.7, deskripsi: "Kue legit dari santan, tepung beras, dan pisang atau nangka.", gambar: "https://picsum.photos/300/180?kue" },
    { id: 10, nama: "Ipau", lokasi: "Umum", kategori: "Jajanan", rating: 4.3, deskripsi: "Kue berlapis mirip lasagna lokal, berisi daging dan santan kental.", gambar: "https://picsum.photos/300/180?ipau" },
    { id: 11, nama: "Kue Lam", lokasi: "Amuntai/Kandangan", kategori: "Jajanan", rating: 4.6, deskripsi: "Kue basah padat dan manis, teksturnya lembut seperti puding.", gambar: "https://picsum.photos/300/180?kuelam" },
    { id: 12, nama: "Bingka Barandam", lokasi: "Umum", kategori: "Jajanan", rating: 4.5, deskripsi: "Bingka kecil yang direndam dalam sirup gula, manis dan basah.", gambar: "https://picsum.photos/300/180?bingka" },
    { id: 13, nama: "Kue Putri Selat Banjar", lokasi: "Umum", kategori: "Jajanan", rating: 4.4, deskripsi: "Kue pandan berlapis santan kental dan gula merah cair, indah dan manis.", gambar: "https://picsum.photos/300/180?putriselat" },
    { id: 14, nama: "Kue Cincin", lokasi: "Umum", kategori: "Jajanan", rating: 4.2, deskripsi: "Kue goreng manis yang dibentuk cincin, renyah di luar, kenyal di dalam.", gambar: "https://picsum.photos/300/180?cincin" },
    
    // --- OLEH-OLEH & SOUVENIR ---
    // Makanan Oleh-Oleh & Minuman
    { id: 15, nama: "Dodol Kandangan", lokasi: "Kandangan", kategori: "Oleh-Oleh", rating: 4.7, deskripsi: "Dodol khas dari Kandangan, tekstur kenyal dan rasa manis legit dari gula aren.", gambar: "https://picsum.photos/300/180?dodol" },
    { id: 16, nama: "Ikan Saluang Kering", lokasi: "Umum", kategori: "Oleh-Oleh", rating: 4.5, deskripsi: "Ikan Saluang kecil yang dikeringkan, sangat renyah dan gurih untuk camilan/lauk kering.", gambar: "https://picsum.photos/300/180?saluang" },
    { id: 17, nama: "Ikan Haruan Kering", lokasi: "Umum", kategori: "Oleh-Oleh", rating: 4.6, deskripsi: "Ikan Gabus (Haruan) yang dikeringkan, sering diolah menjadi lauk sambal atau gulai kering.", gambar: "https://picsum.photos/300/180?haruankering" },
    { id: 18, nama: "Sasirangan Cake", lokasi: "Banjarmasin", kategori: "Oleh-Oleh", rating: 4.3, deskripsi: "Kue modern dengan motif Sasirangan, perpaduan manis dan penampilan unik.", gambar: "https://picsum.photos/300/180?sasirangancake" },
    { id: 19, nama: "Sirup Habang (Minuman)", lokasi: "Umum", kategori: "Oleh-Oleh", rating: 4.4, deskripsi: "Sirup merah manis tradisional Banjar, bisa dibuat minuman segar atau dicampur es.", gambar: "https://picsum.photos/300/180?sirup" },
    { id: 20, nama: "Teh Gambung (Minuman)", lokasi: "Umum", kategori: "Oleh-Oleh", rating: 4.2, deskripsi: "Teh kering dari daun gambung, memiliki aroma dan rasa yang khas.", gambar: "https://picsum.photos/300/180?teh" },
    
    // Souvenir Non-Makanan
    { id: 21, nama: "Kain Sasirangan", lokasi: "Banjarmasin", kategori: "Oleh-Oleh", rating: 4.9, deskripsi: "Kain batik khas Kalsel dengan proses jumputan, motifnya penuh warna dan makna.", gambar: "https://picsum.photos/300/180?sasirangan" },
    { id: 22, nama: "Anyaman Purun", lokasi: "Amuntai/Umum", kategori: "Oleh-Oleh", rating: 4.5, deskripsi: "Kerajinan tangan berupa tas, tikar, atau topi dari serat tanaman purun.", gambar: "https://picsum.photos/300/180?anyaman" },
    { id: 23, nama: "Kerajinan Kayu Ulin", lokasi: "Umum", kategori: "Oleh-Oleh", rating: 4.6, deskripsi: "Miniatur atau pajangan yang terbuat dari kayu ulin (kayu besi) yang sangat kuat.", gambar: "https://picsum.photos/300/180?ulin" },

];

function createRatingHtml(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let html = '';
    for (let i = 0; i < fullStars; i++) { html += '<i class="fas fa-star"></i>'; }
    if (hasHalfStar) { html += '<i class="fas fa-star-half-alt"></i>'; }
    for (let i = 0; i < (5 - Math.ceil(rating)); i++) { html += '<i class="far fa-star"></i>'; }
    return <span class="rating">${html} (${rating})</span>;
}

function tampilkanKuliner(listKuliner, judul = "Rekomendasi Terbaik") {
    const rekoList = document.getElementById('rekoList');
    if (document.querySelector('#page-home #rekomendasi h2')) {
        document.querySelector('#page-home #rekomendasi h2').textContent = judul;
    }
    rekoList.innerHTML = '';
    
    listKuliner.forEach(kuliner => {
        const ratingHtml = createRatingHtml(kuliner.rating);
        const cardHtml = `
            <div class="reko-card" data-id="${kuliner.id}" onclick="alert('Detail ${kuliner.nama} akan ditampilkan. Klik untuk beri rating!')">
                <img src="${kuliner.gambar}" alt="${kuliner.nama}" class="reko-img">
                <div class="reko-info">
                    <h3>${kuliner.nama}</h3>
                    <p>Lokasi: *${kuliner.lokasi}*</p>
                    <p>Kategori: ${kuliner.kategori}</p>
                    <p>${ratingHtml}</p>
                    <p>${kuliner.deskripsi.substring(0, 70)}...</p>
                </div>
            </div>
        `;
        rekoList.innerHTML += cardHtml;
    });
    if (listKuliner.length === 0) { rekoList.innerHTML = '<p style="text-align: center; width: 100%;">Kuliner tidak ditemukan. Coba kata kunci lain!</p>'; }
}

function cariKuliner() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const hasilCari = dataKuliner.filter(kuliner => {
        return kuliner.nama.toLowerCase().includes(input) || kuliner.deskripsi.toLowerCase().includes(input) || kuliner.lokasi.toLowerCase().includes(input) || kuliner.kategori.toLowerCase().includes(input);
    });
    tampilkanKuliner(hasilCari, Hasil Pencarian untuk: "${input}");
    document.getElementById('rekomendasi').scrollIntoView({ behavior: 'smooth' });
}

// Fungsi Login Admin
document.getElementById('adminLoginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const user = document.getElementById('admin-username').value;
    const pass = document.getElementById('admin-password').value;
    if (user === 'admin' && pass === '123') {
        showPage('page-admin-dashboard'); 
        alert('Login Admin Berhasil!');
    } else {
        alert('Username atau Password salah. Silakan coba lagi.');
    }
});

// ---------------------------------------------
// Inisialisasi Saat Halaman Dimuat
// ---------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // Pasang event listener untuk Kategori
    document.querySelectorAll('.kategori-item').forEach(item => {
        item.addEventListener('click', function() {
            const kategori = this.getAttribute('data-kategori');
            const hasilFilter = dataKuliner.filter(kuliner => kuliner.kategori === kategori);
            tampilkanKuliner(hasilFilter, Rekomendasi Kategori: ${kategori});
            document.getElementById('rekomendasi').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Pada inisialisasi, tampilkan hanya 5 item pertama untuk 'Rekomendasi Terbaik'
    tampilkanKuliner(dataKuliner.slice(0, 5));

    // Cek hash URL untuk menentukan halaman awal
    const hash = window.location.hash.replace('#', '');
    if (hash) {
         // Cari ID halaman yang sesuai dengan hash URL
        const pageId = page-${hash};
        if (document.getElementById(pageId)) {
            showPage(pageId);
        } else {
            showPage('page-home');
        }
    } else {
        showPage('page-home'); // Default
    }
});