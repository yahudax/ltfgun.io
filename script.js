// --- 1. DONATE / MARKET ÜRÜNLERİ ---
// Yeni ürün eklemek istersen buraya bir satır eklemen yeterli.
const URUNLER = [
    { ad: "VIP Paket", fiyat: "100 TL", gorsel: "https://via.placeholder.com/300x180" },
    { ad: "Gold Üyelik", fiyat: "250 TL", gorsel: "https://via.placeholder.com/300x180" },
    { ad: "Özel Rol", fiyat: "50 TL", gorsel: "https://via.placeholder.com/300x180" }
];

function marketiYukle() {
    const liste = document.getElementById('urun-listesi');
    liste.innerHTML = ""; // Önce temizle
    URUNLER.forEach(urun => {
        liste.innerHTML += `
            <div class="market-card">
                <h3>${urun.ad}</h3>
                <span class="price">${urun.fiyat}</span>
                <img src="${urun.gorsel}" alt="${urun.ad}">
                <button class="buy-btn">Satın Al</button>
            </div>
        `;
    });
}
marketiYukle(); // Site açılınca ürünleri bas

// --- 2. SEKME DEĞİŞTİRME ---
function tabDegistir(tabId) {
    document.querySelectorAll('.tab-content').forEach(s => s.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
}

// --- 3. ŞİKAYET SİSTEMİ ---
function sikayetKaydet() {
    const isim = document.getElementById('sh-isim').value;
    const mesaj = document.getElementById('sh-mesaj').value;

    if(!isim || !mesaj) return alert("Boş alan bırakma!");

    // Tarayıcı hafızasına kaydet (LocalStorage)
    let mevcutSikayetler = JSON.parse(localStorage.getItem('sikayetler') || "[]");
    mevcutSikayetler.push({ isim, mesaj, tarih: new Date().toLocaleString() });
    localStorage.setItem('sikayetler', JSON.stringify(mevcutSikayetler));

    alert("Şikayetin yetkililere iletildi.");
    document.getElementById('sh-isim').value = "";
    document.getElementById('sh-mesaj').value = "";
}

// --- 4. ADMIN SİSTEMİ ---
function adminGiris() {
    const sifre = prompt("Admin şifresini girin:");
    if(sifre === "112233445566778899") { // Şifreyi buradan değiştirebilirsin
        document.getElementById('admin-tab').classList.remove('hidden');
        document.getElementById('login-btn').classList.add('hidden');
        alert("Yetkili girişi başarılı! 'Admin Paneli' sekmesi açıldı.");
        sikayetleriGoster();
    } else {
        alert("Hatalı şifre!");
    }
}

function sikayetleriGoster() {
    const liste = document.getElementById('sikayet-listesi');
    const veriler = JSON.parse(localStorage.getItem('sikayetler') || "[]");
    
    liste.innerHTML = veriler.length === 0 ? "<p>Henüz şikayet yok.</p>" : "";
    veriler.forEach(s => {
        liste.innerHTML += `
            <div class="sikayet-item">
                <p><b>Gönderen:</b> ${s.isim}</p>
                <p><b>Mesaj:</b> ${s.mesaj}</p>
                <small>${s.tarih}</small>
            </div>
        `;
    });
}

function sikayetleriTemizle() {
    if(confirm("Tüm şikayetleri silmek istediğine emin misin?")) {
        localStorage.removeItem('sikayetler');
        sikayetleriGoster();
    }
}