<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
<title>For Someone Very Special ❤️</title>
<meta name="description" content="Sebuah website cinta yang romantis untuk seseorang yang spesial">

<!-- ====== GOOGLE FONTS: Font romantis & elegan ====== -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">

<link rel="stylesheet" href="style.css">
</head>
<body>

<!-- =========================================================
     CUSTOM CURSOR (efek hati kecil mengikuti kursor)
     ========================================================= -->
<div class="cursor-heart" id="cursorHeart">❤️</div>

<!-- =========================================================
     LOADING SCREEN (tampil 2-3 detik di awal)
     ========================================================= -->
<div class="loading-screen" id="loadingScreen">
  <div class="loading-heart">❤️</div>
  <p class="loading-text">Memuat Cinta...</p>
</div>

<!-- =========================================================
     BACKGROUND EFFECTS (bokeh, glitter, floating hearts, hujan hati)
     Elemen-elemen ini akan diisi otomatis oleh script.js
     ========================================================= -->
<div class="bg-gradient"></div>
<div class="bokeh-container" id="bokehContainer"></div>
<div class="hearts-rain" id="heartsRain"></div>
<div class="glitter-container" id="glitterContainer"></div>

<!-- =========================================================
     MUSIK ROMANTIS
     >>> GANTI FILE MUSIK DI SINI <<<
     Ganti "assets/music.mp3" dengan path file MP3 milikmu.
     ========================================================= -->
<audio id="bgMusic" loop>
  <source src="assets/music.mp3" type="audio/mpeg">
</audio>
<button class="music-btn" id="musicBtn" title="Putar / Jeda Musik">
  <span id="musicIcon">🔇</span>
</button>

<!-- =========================================================
     HALAMAN 1: WELCOME SCREEN
     ========================================================= -->
<section class="welcome-screen" id="welcomeScreen">
  <div class="welcome-content">
    <div class="sparkle-wrap">
      <h1 class="welcome-title">For Someone Very Special <span class="heart-pulse">❤️</span></h1>
    </div>
    <p class="welcome-subtitle" id="typingText"></p>
    <button class="btn-open-heart" id="openHeartBtn">
      <span>Open My Heart</span>
      <span class="btn-heart-icon">💖</span>
    </button>
  </div>
</section>

<!-- =========================================================
     KONTEN UTAMA (muncul setelah tombol "Open My Heart" diklik)
     ========================================================= -->
<main class="main-content" id="mainContent">

  <!-- ===== SECTION: I LOVE YOU ART (dibentuk dari karakter hati) ===== -->
  <section class="section love-art-section">
    <div class="parallax-bg" data-speed="0.3"></div>
    <h2 class="section-title">I Love You</h2>
    <div class="love-art-wrap">
      <pre class="love-art" id="loveArt"></pre>
    </div>
    <p class="love-art-caption">Dibentuk dari ratusan hati, sebesar rasa sayangku padamu</p>
  </section>

  <!-- ===== SECTION: COUNTDOWN ===== -->
  <section class="section countdown-section">
    <h2 class="section-title">❤️ Sudah Bersama Selama</h2>
    <!-- 
      >>> GANTI TANGGAL PERTAMA KALIAN BERTEMU DI script.js <<<
      Cari variabel: const startDate = new Date("2023-01-01T00:00:00");
    -->
    <div class="countdown-grid">
      <div class="countdown-box glass">
        <span class="countdown-number" id="cdDays">00</span>
        <span class="countdown-label">Hari</span>
      </div>
      <div class="countdown-box glass">
        <span class="countdown-number" id="cdHours">00</span>
        <span class="countdown-label">Jam</span>
      </div>
      <div class="countdown-box glass">
        <span class="countdown-number" id="cdMinutes">00</span>
        <span class="countdown-label">Menit</span>
      </div>
      <div class="countdown-box glass">
        <span class="countdown-number" id="cdSeconds">00</span>
        <span class="countdown-label">Detik</span>
      </div>
    </div>
  </section>

  <!-- ===== SECTION: GALERI FOTO ===== -->
  <section class="section gallery-section">
    <h2 class="section-title">Galeri Kenangan</h2>
    <p class="section-subtitle">Sentuh setiap foto untuk membaca pesan hatiku</p>

    <div class="gallery-grid">
      <!-- 
        >>> GANTI FOTO DI SINI <<<
        Ganti atribut src setiap <img> dengan path foto kamu sendiri.
        Ganti juga teks di dalam atribut data-caption sesuai keinginanmu.
      -->
      <div class="polaroid" data-caption="❤️ Senyummu selalu berhasil membuat hariku lebih indah.">
        <img src="assets/photo1.jpg" alt="Kenangan 1" onerror="this.src='https://placehold.co/500x600/ffd1dc/ffffff?text=Foto+1'">
        <p class="polaroid-caption">Kenangan #1</p>
      </div>
      <div class="polaroid" data-caption="❤️ Kalau bahagia punya wajah, mungkin wajahmu.">
        <img src="assets/photo2.jpg" alt="Kenangan 2" onerror="this.src='https://placehold.co/500x600/ffd1dc/ffffff?text=Foto+2'">
        <p class="polaroid-caption">Kenangan #2</p>
      </div>
      <div class="polaroid" data-caption="❤️ Terima kasih sudah hadir di hidupku.">
        <img src="assets/photo3.jpg" alt="Kenangan 3" onerror="this.src='https://placehold.co/500x600/ffd1dc/ffffff?text=Foto+3'">
        <p class="polaroid-caption">Kenangan #3</p>
      </div>
      <div class="polaroid" data-caption="❤️ Aku berharap setiap langkahmu selalu dipenuhi kebahagiaan.">
        <img src="assets/photo4.jpg" alt="Kenangan 4" onerror="this.src='https://placehold.co/500x600/ffd1dc/ffffff?text=Foto+4'">
        <p class="polaroid-caption">Kenangan #4</p>
      </div>
      <div class="polaroid" data-caption="❤️ Bersamamu, hal-hal sederhana terasa begitu berarti.">
        <img src="assets/photo5.jpg" alt="Kenangan 5" onerror="this.src='https://placehold.co/500x600/ffd1dc/ffffff?text=Foto+5'">
        <p class="polaroid-caption">Kenangan #5</p>
      </div>
      <div class="polaroid" data-caption="❤️ Aku akan selalu mendukungmu, apa pun yang terjadi.">
        <img src="assets/photo6.jpg" alt="Kenangan 6" onerror="this.src='https://placehold.co/500x600/ffd1dc/ffffff?text=Foto+6'">
        <p class="polaroid-caption">Kenangan #6</p>
      </div>
    </div>

    <!-- Caption popup saat foto diklik -->
    <div class="photo-caption-popup" id="photoCaptionPopup">
      <p id="photoCaptionText"></p>
    </div>
  </section>

  <!-- ===== SECTION: SURAT CINTA (AMPLOP) ===== -->
  <section class="section letter-section">
    <h2 class="section-title">Sebuah Surat Untukmu</h2>
    <p class="section-subtitle">Klik amplop untuk membukanya</p>

    <div class="envelope-wrap" id="envelopeWrap">
      <div class="envelope" id="envelope">
        <div class="envelope-back"></div>
        <div class="envelope-letter">
          <!-- ===== ISI SURAT — GANTI DI SINI SESUAI KEINGINANMU ===== -->
          <div class="letter-content">
            <p class="letter-greeting">Hai sayang,</p>
            <p>Aku mungkin bukan orang yang paling sempurna.</p>
            <p>Tapi setiap hari aku selalu bersyukur bisa mengenalmu.</p>
            <p>Terima kasih sudah hadir dan membawa banyak warna dalam hidupku.</p>
            <p>Semoga apa pun yang kita jalani selalu dipenuhi kebahagiaan.</p>
            <p>Aku akan selalu mendoakan yang terbaik untukmu.</p>
            <p class="letter-signature">I Love You ❤️</p>
          </div>
        </div>
        <div class="envelope-front"></div>
        <div class="envelope-flap"></div>
        <div class="envelope-heart-seal">❤️</div>
      </div>
    </div>
  </section>

  <!-- ===== SECTION: TOMBOL SENYUM ===== -->
  <section class="section smile-section">
    <h2 class="section-title">Satu Hal Lagi...</h2>
    <button class="btn-smile" id="smileBtn">💖 Klik Kalau Kamu Senyum</button>
    <p class="smile-message" id="smileMessage">Melihat kamu bahagia adalah hadiah terindah untukku ❤️</p>
  </section>

  <!-- ===== SECTION: PENUTUP ===== -->
  <footer class="section closing-section">
    <h2 class="closing-title">I Love You Forever <span class="heart-pulse">❤️</span></h2>
    <p class="closing-quote">"Kalau suatu hari nanti kamu membaca ini lagi, semoga kamu tetap tersenyum mengingat betapa berharganya dirimu bagiku."</p>
    <!-- ===== GANTI NAMA PENGIRIM DI SINI ===== -->
    <p class="closing-signature">— Dengan Cinta, <span id="senderName">Aku</span></p>
  </footer>

</main>

<!-- Canvas untuk confetti saat halaman selesai dimuat -->
<canvas id="confettiCanvas"></canvas>

<script src="script.js"></script>
</body>
</html>
