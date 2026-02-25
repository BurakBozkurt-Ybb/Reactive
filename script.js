/*
    Bu dosya, web sitesinin dinamik işlevselliğini yönetir.
    Kullanıcı etkileşimlerine (kaydırma, tıklama, veri girişi vb.) yanıt veren JavaScript kodlarını içerir.
    Her bir kod bloğunun hangi HTML bölümünü veya elemanını etkilediği aşağıda açıklanmıştır.
*/

/* ========================================================================= */
/* 1. NAVBAR SCROLL EFFECT (Menü Arka Plan Değişimi)                         */
/* ========================================================================= */
// ETKİLENEN BÖLÜM: <header class="navbar">
// AÇIKLAMA: Kullanıcı sayfayı aşağı kaydırdığında, en üstteki navigasyon çubuğunun
// arka planını şeffaftan maviye dönüştürür.

const navbar = document.querySelector('.navbar'); // '.navbar' sınıfına sahip <header> elemanını seçer.

// Penceredeki 'scroll' (kaydırma) olayını dinler.
window.addEventListener('scroll', () => {
    // Eğer sayfa dikey olarak 0 pikselden fazla kaydırılmışsa...
    if (window.scrollY > 0) {
        navbar.classList.add('scrolled'); // <header> elemanına 'scrolled' sınıfını ekler. Bu sınıf, style.css dosyasında menüye mavi arka plan ve gölge verir.
    } else {
        navbar.classList.remove('scrolled'); // Sayfa en tepeye geri döndüğünde 'scrolled' sınıfını kaldırır ve menü tekrar şeffaf olur.
    }
});


/* ========================================================================= */
/* 2. MOBILE MENU TOGGLE (Hamburger Menü)                                    */
/* ========================================================================= */
// ETKİLENEN BÖLÜM: <label for="menu-toggle"> (hamburger ikonu) ve <nav class="nav-links">
// AÇIKLAMA: Mobil cihazlarda (küçük ekranlarda) hamburger ikonuna tıklandığında
// navigasyon menüsünü açar ve kapatır.

const menuBtn = document.getElementById('menu-btn'); // Hamburger menü butonu olan <label> elemanını seçer.
const navLinks = document.getElementById('nav-links'); // Navigasyon linklerini içeren <nav> elemanını seçer.

// Hamburger butonuna 'click' (tıklama) olayını dinler.
menuBtn.addEventListener('click', () => {
    // <nav> elemanının sınıfları arasında 'active' sınıfını değiştirir (varsa kaldırır, yoksa ekler).
    // style.css'te '.nav-links.active' kuralı, menünün görünür olmasını sağlar.
    navLinks.classList.toggle('active');
    
    // Görsel bir iyileştirme olarak, menü açıkken hamburger ikonunu bir çarpı ikonuna dönüştürür.
    if(navLinks.classList.contains('active')) {
        menuBtn.innerHTML = '<i class="fas fa-times"></i>'; // Menü açıksa çarpı ikonu gösterir.
    } else {
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>'; // Menü kapalıysa hamburger ikonu gösterir.
    }
});


/* ========================================================================= */
/* 3. BMI CALCULATOR (Vücut Kitle Endeksi)                                   */
/* ========================================================================= */
// ETKİLENEN BÖLÜM: <section id="bmi">
// AÇIKLAMA: Kullanıcının girdiği boy ve kilo değerlerine göre Vücut Kitle Endeksi'ni (BMI) hesaplar.
// Sonucu hem sayısal olarak yazar hem de resim üzerindeki oku doğru konuma getirir.

const heightInput = document.getElementById('height'); // Boyun girildiği <input> elemanı.
const weightInput = document.getElementById('weight'); // Kilonun girildiği <input> elemanı.
const bmiResultText = document.getElementById('bmi-value'); // BMI sonucunun yazılacağı <div> elemanı.
const bmiArrow = document.getElementById('bmi-arrow'); // BMI resmindeki okun konumunu belirleyen <div> elemanı.

function calculateBMI() {
    // Inputlardan alınan değerleri metinden ondalıklı sayıya (float) çevirir.
    let height = parseFloat(heightInput.value);
    let weight = parseFloat(weightInput.value);

    // Eğer boy veya kilo değeri girilmemişse, 0 veya negatifse, sonucu "--" olarak ayarlar ve fonksiyonu bitirir.
    if (!height || !weight || height <= 0 || weight <= 0) {
        bmiResultText.innerHTML = "--";
        bmiArrow.style.left = "0%"; // Oku en başa alır.
        return; 
    }

    // BMI formülü: kilo / (boy_metre * boy_metre)
    let heightInMeters = height / 100; // Santimetreyi metreye çevirir.
    let bmi = weight / (heightInMeters * heightInMeters);

    // Hesaplanan sonucu virgülden sonra bir basamak olacak şekilde yuvarlar ve ekrana yazar.
    bmiResultText.innerHTML = `${bmi.toFixed(1)}`;

    // BMI sonucuna göre okun resim üzerindeki yüzde (%) konumunu hesaplar.
    let position = 0;
    if (bmi < 18.5) {
        position = 10 + ((bmi / 18.5) * 10);
    } else if (bmi >= 18.5 && bmi < 25) {
        position = 25 + ((bmi - 18.5) / 6.5) * 15;
    } else if (bmi >= 25 && bmi < 30) {
        position = 45 + ((bmi - 25) / 5) * 15;
    } else if (bmi >= 30 && bmi < 35) {
        position = 65 + ((bmi - 30) / 5) * 15;
    } else {
        position = 85;
    }
    
    // Okun resmin dışına taşmasını engeller.
    if (position > 96) position = 96; 
    if (position < 2) position = 2;

    // Hesaplanın yüzde değerini okun 'left' stiline atayarak konumunu günceller.
    bmiArrow.style.left = `${position}%`;
}

// Boy veya kilo input alanlarına her veri girildiğinde ('input' olayı) 'calculateBMI' fonksiyonunu anında çalıştırır.
heightInput.addEventListener('input', calculateBMI);
weightInput.addEventListener('input', calculateBMI);


/* ========================================================================= */
/* 4. CLASSES TABS (Dersler Bölümü Sekmeleri)                                */
/* ========================================================================= */
// ETKİLENEN BÖLÜM: <section id="classes">
// AÇIKLAMA: "OUR CLASSES" bölümündeki (Yoga, Group, Solo, Stretching) sekmelerine
// tıklandığında, o sekmeye ait başlık, açıklama, saatler ve resmi dinamik olarak değiştirir.

const tabBtns = document.querySelectorAll('.tab-btn'); // Tüm sekme butonlarını (<button>) seçer.
const classTitle = document.getElementById('class-title'); // Ders başlığının gösterildiği <h3> elemanı.
const classDesc = document.getElementById('class-desc'); // Ders açıklamasının gösterildiği <p> elemanı.
const classTimeTitle = document.getElementById('class-time-title'); // Ders saatleri başlığı.
const classImg = document.getElementById('class-img'); // Ders resminin gösterildiği <img> elemanı.
const time1 = document.getElementById('class-time-1'); // Zaman bilgisi 1.
const time2 = document.getElementById('class-time-2'); // Zaman bilgisi 2.
const time3 = document.getElementById('class-time-3'); // Zaman bilgisi 3.

// Her bir dersin verilerini (başlık, resim, saatler vb.) bir JavaScript objesinde saklar.
const classData = {
    yoga: {
        title: "Why are you Yoga?",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?",
        timeTitle: "When comes Yoga Your Time.",
        times: ["Saturday-Sunday: 8:00am - 10:00am", "Monday-Tuesday: 10:00am - 12:00pm", "Wednesday-Friday: 3:00pm - 6:00pm"],
        img: "assets/yoga.jpg"
    },
    group: {
        title: "Why are you Group?",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?",
        timeTitle: "When comes Group Your Time.",
        times: ["Saturday-Sunday: 10:00am - 12:00pm", "Monday-Tuesday: 12:00pm - 2:00pm", "Wednesday-Friday: 6:00pm - 9:00pm"],
        img: "assets/group.webp"
    },
    solo: {
        title: "Why are you Solo?",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?",
        timeTitle: "When comes Solo Your Time.",
        times: ["Saturday-Sunday: 12:00pm - 2:00pm", "Monday-Tuesday: 2:00pm - 4:00pm", "Wednesday-Friday: 9:00am - 12:00pm"],
        img: "assets/solo.jpg"
    },
    stretching: {
        title: "Why are you Stretching?",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore eaque illo veritatis?",
        timeTitle: "When comes Stretching Your Time.",
        times: ["Saturday-Sunday: 2:00pm - 4:00pm", "Monday-Tuesday: 6:00pm - 8:00pm", "Wednesday-Friday: 10:00am - 12:00pm"],
        img: "assets/stret.webp"
    }
};

// Seçilen tüm sekme butonları üzerinde bir döngü başlatır.
tabBtns.forEach(btn => {
    // Her bir butona bir 'click' olay dinleyicisi ekler.
    btn.addEventListener('click', () => {
        // 1. Halihazırda 'active' olan butonun bu sınıfını kaldırır.
        document.querySelector('.tab-btn.active').classList.remove('active');
        // 2. O an tıklanan butona 'active' sınıfını ekler (rengini turuncu yapar).
        btn.classList.add('active');

        // 3. Tıklanan butonun 'data-target' attribute'unun değerini (örn: "yoga") alır.
        let target = btn.getAttribute('data-target'); 
        
        // Eğer HTML'de 'stret' gibi bir yazım hatası varsa, bunu 'stretching' olarak düzeltir.
        if(target === 'stret') target = 'stretching'; 

        // Eğer 'classData' objesinde tıklanan sekmeyle eşleşen bir anahtar varsa...
        if (classData[target]) {
            const data = classData[target];

            // İlgili HTML elemanlarının içeriklerini 'classData' objesinden alınan verilerle günceller.
            classTitle.innerText = data.title;
            classDesc.innerText = data.desc;
            classTimeTitle.innerText = data.timeTitle;
            time1.innerText = data.times[0];
            time2.innerText = data.times[1];
            time3.innerText = data.times[2];
            classImg.src = data.img;
        }
    });
});
