// --- js/script.js ---

// Data untuk Slideshow Headquarter
const headquarterData = [
    { name: "Jakarta", image: "assets/hq-jakarta.png" },
    { name: "Bandung", image: "assets/hq-bandung.png" },
    { name: "Surabaya", image: "assets/hq-surabaya.png" }
];

let currentSlide = 0;
let carouselContainer;

// Fungsi untuk membuat konten Headquarter Slideshow
function createHeadquarterCarousel() {
    carouselContainer = document.querySelector('.locations-carousel');
    if (!carouselContainer) return;

    headquarterData.forEach((data, index) => {
        const card = document.createElement('div');
        card.className = 'location-card';
        card.style.transform = `translateX(${index * 100}%)`; // Posisi awal
        card.innerHTML = `
            <img src="${data.image}" alt="${data.name}" class="location-img">
            <div class="location-caption">${data.name}</div>
        `;
        carouselContainer.appendChild(card);
    });
}

// Fungsi untuk menggeser Slideshow
function showSlide(index) {
    const totalSlides = headquarterData.length;
    
    // Logic agar index tetap berada dalam batas 0 hingga totalSlides-1
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }

    // Geser semua kartu menggunakan CSS Transform
    const cards = document.querySelectorAll('.location-card');
    cards.forEach((card, i) => {
        // Geser ke kiri sebesar (currentSlide * 100)%
        card.style.transform = `translateX(${-currentSlide * 100}%)`;
    });
}

// Fungsi untuk inisialisasi kontrol Slideshow
function setupCarouselControls() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    // Jika tombol prev/next tidak ada di template, jangan pasang listener
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide(currentSlide - 1);
            resetAutoSlide(); // Reset timer saat diklik manual
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide(currentSlide + 1);
            resetAutoSlide(); // Reset timer saat diklik manual
        });
    }
    
    // Atur Slideshow Otomatis
    // Mulai auto-slide hanya jika ada container carousel atau setidaknya data tersedia
    let autoSlideInterval = null;
    try {
        if (carouselContainer || headquarterData.length > 0) {
            autoSlideInterval = setInterval(() => {
                showSlide(currentSlide + 1);
            }, 5000); // Ganti slide setiap 5 detik
        }
    } catch (e) {
        // jangan biarkan error kecil memutus eksekusi utama
        console.warn('Carousel auto-slide disabled:', e);
    }

    // Fungsi reset timer
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }
}

// --- Fungsi Lama (Tetap dipertahankan) ---

// Fungsi untuk Toggle Menu Navigasi di Mobile (Responsive - Point 6)
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}


// Point 4: Welcoming speech "Hi [Nama]"
function setWelcomeMessage() {
    // Use a custom modal popup to get visitor name (store in localStorage)
    const stored = localStorage.getItem('visitorName');
    const welcomeElement = document.getElementById('welcome-message');
    if (stored && welcomeElement) {
        welcomeElement.innerHTML = `Hi <span style="color: var(--orange-700); font-weight: bold;">${stored}</span>, Welcome To Lghani Travel`;
        return;
    }

    // show modal to ask name
    showNameModal().then(name => {
        const finalName = (name && name.trim()) ? name.trim() : 'Tamu';
        localStorage.setItem('visitorName', finalName);
        if (welcomeElement) welcomeElement.innerHTML = `Hi <span style="color: var(--orange-700); font-weight: bold;">${finalName}</span>, Welcome To Lghani Travel`;
    }).catch(() => {
        // if modal dismissed
        if (welcomeElement) welcomeElement.innerHTML = `Hi <span style="color: var(--orange-700); font-weight: bold;">Tamu</span>, Welcome To Lghani Travel`;
    });
}

// showNameModal returns a Promise resolved with name or rejected when cancelled
function showNameModal(){
    return new Promise((resolve, reject) => {
        const overlay = document.createElement('div');
        overlay.className = 'popup-overlay';

        const popup = document.createElement('div');
        popup.className = 'popup welcome';

        const iconWrap = document.createElement('div');
        iconWrap.className = 'icon';
        iconWrap.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zm0 2c-4.418 0-8 1.79-8 4v2h16v-2c0-2.21-3.582-4-8-4z" stroke="#fff" stroke-width="0" fill="rgba(11,102,255,0.85)"/></svg>';

        const content = document.createElement('div');
        content.className = 'content';
        const h4 = document.createElement('h4'); h4.textContent = 'Selamat Datang!';
        const p = document.createElement('p'); p.textContent = 'Masukkan nama Anda agar halaman ini bisa dipersonalisasi.';

        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'Nama Anda...';
        input.className = 'popup-input';
        input.autofocus = true;

        const actions = document.createElement('div');
        actions.className = 'popup-actions';
        const btnSave = document.createElement('button'); btnSave.className = 'btn primary'; btnSave.textContent = 'Simpan';
        const btnSkip = document.createElement('button'); btnSkip.className = 'btn muted'; btnSkip.textContent = 'Lewati';

        actions.appendChild(btnSave); actions.appendChild(btnSkip);

        content.appendChild(h4); content.appendChild(p); content.appendChild(input); content.appendChild(actions);

        popup.appendChild(iconWrap); popup.appendChild(content); overlay.appendChild(popup); document.body.appendChild(overlay);

        // focus
        setTimeout(()=> input.focus(), 50);

        function cleanup(){ if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay); }

        btnSave.addEventListener('click', ()=>{
            const val = input.value.trim(); cleanup(); resolve(val);
        });
        btnSkip.addEventListener('click', ()=>{ cleanup(); reject(); });

        overlay.addEventListener('click', (e)=>{ if (e.target === overlay) { cleanup(); reject(); } });

        input.addEventListener('keydown', (e)=>{ if (e.key === 'Enter'){ btnSave.click(); } if (e.key === 'Escape'){ btnSkip.click(); } });
    });
}


// Point 5: Validasi Formulir "Message Us" & tampilkan nilai
function setupFormValidation() {
    const form = document.getElementById('contactForm');
    const outputDiv = document.getElementById('formOutput');
    const outputList = document.getElementById('formOutput');

    if (!form || !outputDiv) return; 

    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        // 1. Ambil Data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            tanggalLahir: document.getElementById('tanggal_lahir').value,
            gender: document.querySelector('input[name="gender"]:checked') ? document.querySelector('input[name="gender"]:checked').value : 'Tidak Diisi',
            message: document.getElementById('message-text').value.trim()
        };

        // 2. Validasi
        let isValid = true;
        let validationMessages = [];

        // Validasi Nama (minimal 2 kata)
        if (formData.name.split(' ').filter(word => word.length > 0).length < 2) {
            isValid = false;
            validationMessages.push('Nama harus mencakup minimal 2 kata.');
        }

        // Validasi Email (format sederhana)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            isValid = false;
            validationMessages.push('Format Email tidak valid (contoh: user@domain.com).');
        }
        
        // Validasi Nomor Telepon (hanya angka)
        const phoneRegex = /^\d+$/;
        if (!phoneRegex.test(formData.phone) || formData.phone.length < 8) {
            isValid = false;
            validationMessages.push('Nomor Telepon harus hanya angka dan minimal 8 digit.');
        }

        // 3. Tampilkan Hasil
        if (isValid) {
            // Tampilkan data yang berhasil divalidasi
            let outputHTML = `
                <p style="color: var(--blue-700); font-weight: bold;">Validasi Berhasil! Data Dikirim:</p>
                <div style="text-align: left; padding: 10px;">
                    <p><strong>Nama:</strong> ${formData.name}</p>
                    <p><strong>Email:</strong> ${formData.email}</p>
                    <p><strong>Telp:</strong> ${formData.phone}</p>
                    <p><strong>Tgl Lahir:</strong> ${formData.tanggalLahir}</p>
                    <p><strong>J. Kelamin:</strong> ${formData.gender}</p>
                    <p><strong>Pesan:</strong> ${formData.message}</p>
                </div>
            `;
            outputDiv.innerHTML = outputHTML;
            // Bersihkan formulir setelah pengiriman yang berhasil (opsional)
            form.reset(); 
            showPopup({ type: 'success', title: 'Berhasil!', message: 'Pesan Anda berhasil dikirim.' });

        } else {
            // Tampilkan pesan kesalahan validasi
            let errorHTML = `<p style="color: var(--orange-700); font-weight: bold;">VALIDASI GAGAL! Perbaiki input berikut:</p><ul style="text-align: left; margin-left: 20px;">`;
            validationMessages.forEach(msg => {
                errorHTML += `<li style="color: var(--text);">${msg}</li>`;
            });
            errorHTML += `</ul>`;
            outputDiv.innerHTML = errorHTML;
            showPopup({ type: 'error', title: 'Validasi Gagal', message: 'Periksa kembali input Anda. Lihat detail di kolom hasil.' });
        }
    });
}

/* --- Popup helper (centered modal with optional timeout) --- */
function showPopup({ type = 'info', title = '', message = '', timeout = 4200 } = {}){
    // create overlay
    const overlay = document.createElement('div');
    overlay.className = 'popup-overlay';

    const popup = document.createElement('div');
    popup.className = 'popup ' + (type === 'success' ? 'success' : (type === 'error' ? 'error' : 'info'));

    const iconWrap = document.createElement('div');
    iconWrap.className = 'icon';

    if(type === 'success'){
        // SVG check
        iconWrap.innerHTML = `
            <div class="checkmark">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path class="check" d="M20 6L9 17l-5-5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </div>`;
    } else if(type === 'error'){
        iconWrap.innerHTML = `<span style="font-weight:700; font-size:20px;">!</span>`;
    } else {
        iconWrap.innerHTML = `<span style="font-weight:700; font-size:20px;">i</span>`;
    }

    const content = document.createElement('div');
    content.className = 'content';
    const h4 = document.createElement('h4'); h4.textContent = title;
    const p = document.createElement('p'); p.textContent = message;
    content.appendChild(h4); content.appendChild(p);

    popup.appendChild(iconWrap);
    popup.appendChild(content);
    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    // close on click outside
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) removePopup();
    });

    // auto-remove
    const t = setTimeout(removePopup, timeout);

    function removePopup(){
        clearTimeout(t);
        if (!overlay) return;
        overlay.style.transition = 'opacity .18s ease';
        overlay.style.opacity = '0';
        setTimeout(() => { if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 220);
    }
}

// Panggil semua fungsi setelah DOM dimuat
document.addEventListener('DOMContentLoaded', () => {
    // FUNGSI BARU UNTUK SLIDESHOW
    createHeadquarterCarousel();
    setupCarouselControls();
    showSlide(0); // Tampilkan slide pertama saat inisialisasi

    // FUNGSI LAMA
    setupMobileMenu();
    setupFormValidation();
    setWelcomeMessage(); 
});