// 1. Gezegen Verileri (JSON Obje Yapısı) - DOĞRULANMIŞ VE STABİL GÖRSEL LİNKLERİ
const planets = {
    gunes: {
        name: "GÜNEŞ",
        desc: "Güneş Sistemi'nin kütle merkezidir ve enerji kaynağıdır. Yüksek ısıda plazmadan oluşur.",
        temp: "5500°C", // Yüzey sıcaklığı
        gravity: 27.9, // Dünya'nın 27.9 katı
        // NASA SDO'dan doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_MPL.jpg/800px-The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_MPL.jpg" 
    },
    merkur: {
        name: "MERKÜR",
        desc: "Güneş'e en yakın ve en küçük gezegendir. Uydusu yoktur ve yüzeyi kraterlerle doludur.",
        temp: "167°C", // Ortalama
        gravity: 0.38,
        // NASA Messenger'dan doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Mercury_in_color_-_Prockter07_centered.jpg" 
    },
    venus: {
        name: "VENÜS",
        desc: "Karbondioksitli yoğun atmosferi nedeniyle en sıcak gezegendir. Sabah ve Akşam Yıldızı olarak da bilinir.",
        temp: "464°C",
        gravity: 0.91,
        // NASA Magellan'dan doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/0/08/Venus_from_Magellan.jpg"
    },
    dunya: {
        name: "DÜNYA",
        desc: "Üzerinde yaşam olduğu bilinen tek gezegendir. %71'i sularla kaplıdır.",
        temp: "14°C",
        gravity: 1, // Referans Değer
        // Apollo 17'den doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/800px-The_Earth_seen_from_Apollo_17.jpg" 
    },
    ay: {
        name: "AY",
        desc: "Dünya'nın doğal uydusu. Dünya'daki gelgit olaylarında büyük rol oynar.",
        temp: "-20°C",
        gravity: 0.166,
        // Tam Ay fotoğrafından doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/e/e1/FullMoon2010.jpg" 
    },
    mars: {
        name: "MARS",
        desc: "Kızıl Gezegen olarak bilinir. İnce atmosferi ve devasa volkanları vardır.",
        temp: "-63°C",
        gravity: 0.38,
        // Viking 1'den doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg" 
    },
    jupiter: {
        name: "JÜPİTER",
        desc: "Güneş sisteminin en büyük gaz devi. Büyük Kırmızı Leke adı verilen kalıcı bir fırtınaya sahiptir.",
        temp: "-108°C",
        gravity: 2.4,
        // Juno uzay aracından doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg" 
    },
    saturn: {
        name: "SATÜRN",
        desc: "Buz ve kayalardan oluşan devasa halka sistemiyle ünlüdür. Yoğunluğu sudan düşüktür.",
        temp: "-139°C",
        gravity: 1.06,
        // Cassini'den doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg" 
    },
    uranus: {
        name: "URANÜS",
        desc: "Buz devidir ve ekseni neredeyse yan yatmış durumdadır. Mavi-yeşil rengini metan gazına borçludur.",
        temp: "-195°C",
        gravity: 0.9,
        // Hubble'dan doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Uranus_as_seen_by_NASA%27s_Hubble_Space_Telescope.jpg" 
    },
    neptun: {
        name: "NEPTÜN",
        desc: "Güneş'e en uzak gezegendir. Güneş Sistemindeki en hızlı rüzgarlara sahiptir.",
        temp: "-201°C",
        gravity: 1.14,
        // Voyager 2'den doğrudan JPG linki
        img: "https://upload.wikimedia.org/wikipedia/commons/0/06/Neptune.jpg" 
    }
};

let currentGravity = planets.gunes.gravity;

// 2. Gezegeni Değiştiren Fonksiyon (changePlanet)
function changePlanet(planetKey) {
    const data = planets[planetKey];

    // HTML elementlerini güncelle (DOM Manipülasyonu)
    document.getElementById("planet-name").innerText = data.name;
    document.getElementById("planet-desc").innerText = data.desc;
    document.getElementById("planet-temp").innerText = data.temp;
    document.getElementById("planet-gravity").innerText = data.gravity;

    // Resmi Animasyonlu Değiştir
    const img = document.getElementById("planet-img");
    img.style.transform = "scale(0.8)"; 
    img.style.opacity = "0"; 
    
    // Kısa bir bekleme süresi ile geçiş efekti sağlanır
    setTimeout(() => {
        img.src = data.img;
        img.style.transform = "scale(1)"; 
        img.style.opacity = "1"; 
    }, 300);

    // Yerçekimi değerini hesaplama için güncelle
    currentGravity = data.gravity;
    calculateWeight();
    updateActiveButton(planetKey);
}

// 3. Kilo Hesaplama Fonksiyonu (calculateWeight)
function calculateWeight() {
    const weight = document.getElementById("user-weight").value;
    const resultBox = document.getElementById("result");

    if (weight) {
        // Formül: Kilo * Yerçekimi Katsayısı
        const finalWeight = (weight * currentGravity).toFixed(1);
        resultBox.innerText = `Bu gök cismindeki kilonuz: ${finalWeight} kg`;
    } else {
        resultBox.innerText = "Bu gök cismindeki kilonuz: -- kg";
    }
}

// 4. Aktif Buton Güncelleme (updateActiveButton)
function updateActiveButton(activeKey) {
    // Tüm butonlardan 'active' sınıfını kaldır
    const buttons = document.querySelectorAll('.planet-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Tıklanan butonu bul ve 'active' sınıfını ekle
    const activeBtn = Array.from(buttons).find(btn => 
        btn.getAttribute('onclick').includes(`'${activeKey}'`)
    );
    
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}