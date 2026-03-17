const button = document.getElementById('loveButton');
const music = document.getElementById('backgroundMusic');
const pesan = document.getElementById('pesan');
const flowerContainer = document.getElementById('flower-container');

// Variasi warna untuk bunga
const colorClasses = ['blue', 'pink', 'purple', 'white', 'yellow'];

button.addEventListener('click', () => {
    // Memutar musik
    if (music) {
        music.play().catch(error => console.log("Autoplay dicegah browser, perlu interaksi user"));
    }

    // Mengubah teks judul
    pesan.innerText = "Bunga Ini Untukmu! 💙🌸 -dari aboy";
    pesan.style.color = "#0d47a1";
    pesan.style.animation = "pulse 1.5s infinite ease-in-out";

    // Memunculkan banyak bunga
    for (let i = 0; i < 30; i++) {
        setTimeout(createFlower, i * 120);
    }
});

function createFlower() {
    const flower = document.createElement('div');
    flower.classList.add('flower');
    
    // Tambahkan variasi warna secara acak
    const randomColor = colorClasses[Math.floor(Math.random() * colorClasses.length)];
    flower.classList.add(randomColor);
    
    // Buat putik
    const center = document.createElement('div');
    center.classList.add('flower-center');
    flower.appendChild(center);
    
    // Posisi acak (horizontal full, vertikal dari bawah ke atas)
    flower.style.left = Math.random() * 100 + '%';
    flower.style.top = (Math.random() * 30 + 70) + 'vh'; // muncul dari area bawah
    
    // Ukuran acak
    const size = Math.random() * 40 + 20 + 'px'; // 20px - 60px
    flower.style.width = size;
    flower.style.height = size;
    
    // Durasi animasi acak
    flower.style.animationDuration = (Math.random() * 3 + 3) + 's'; // 3-6 detik
    
    // Tambahkan ke container
    flowerContainer.appendChild(flower);
    
    // Hapus setelah animasi selesai
    setTimeout(() => {
        flower.remove();
    }, 7000);
}