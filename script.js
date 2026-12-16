/* =========================================================
   1. NAVIGASI MENU MOBILE (HAMBURGER) & ACTIVE LINK
   ========================================================= */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");

// Buka/tutup menu saat tombol hamburger diklik di layar HP
menuToggle.addEventListener("click", function () {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Tutup menu mobile setelah salah satu link navigasi diklik
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Tandai link navigasi yang sedang aktif saat halaman digulir (scroll)
window.addEventListener("scroll", function () {
  let currentSectionId = "beranda";

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSectionId) {
      link.classList.add("active");
    }
  });
});

/* =========================================================
   2. TOMBOL INTERAKTIF "LIHAT FAKTA SEBENARNYA"
   ========================================================= */
const factButtons = document.querySelectorAll(".btn-toggle-fact");

factButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const factBox = button.nextElementSibling;
    const isHidden = factBox.hasAttribute("hidden");

    if (isHidden) {
      factBox.removeAttribute("hidden");
      button.textContent = "Sembunyikan Fakta";
    } else {
      factBox.setAttribute("hidden", "");
      button.textContent = "Lihat Fakta Sebenarnya";
    }
  });
});

/* =========================================================
   3. KUIS MINI LITERASI DIGITAL (5 PERTANYAAN)
   ========================================================= */
const quizQuestions = [
  {
    question:
      "Apa langkah pertama yang paling tepat saat menerima pesan berantai berisi berita mengejutkan di grup WhatsApp?",
    options: [
      "Langsung meneruskan ke grup keluarga agar mereka cepat tahu",
      "Memeriksa sumber berita dan membandingkannya dengan media kredibel",
      "Membaca judulnya saja lalu menganggapnya pasti benar",
      "Mengomentari dengan marah sebelum membaca isinya"
    ],
    correctIndex: 1,
    explanation:
      "Selalu cek sumber berita dan bandingkan dengan media resmi atau situs cek fakta sebelum menyebarkan informasi."
  },
  {
    question: "Manakah yang termasuk ciri utama berita hoaks?",
    options: [
      "Mencantumkan narasumber ahli dan tanggal kejadian yang jelas",
      "Ditulis oleh media massa yang terdaftar di Dewan Pers",
      "Judul provokatif dengan huruf kapital dan meminta segera disebarkan",
      "Menyajikan informasi dari dua sudut pandang secara berimbang"
    ],
    correctIndex: 2,
    explanation:
      "Berita hoaks sering memakai judul bombastis/provokatif serta mendesak pembaca untuk segera menyebarkannya."
  },
  {
    question:
      "Seseorang mengaku dari pihak bank dan meminta kode OTP yang baru masuk ke SMS kamu. Apa yang harus dilakukan?",
    options: [
      "Memberikan kode OTP karena ia mengaku petugas resmi",
      "Menolak, tidak membagikan kode OTP, dan langsung memblokir nomor tersebut",
      "Memfoto layar SMS kode OTP lalu mengirimkannya ke chat",
      "Mengklik link yang dikirimkan oleh orang tersebut"
    ],
    correctIndex: 1,
    explanation:
      "Kode OTP bersifat sangat rahasia. Pihak bank maupun instansi resmi tidak pernah meminta kode OTP kepada pengguna."
  },
  {
    question: "Apa fungsi utama dari fitur Verifikasi Dua Langkah (2FA) pada akun media sosial?",
    options: [
      "Mempercepat koneksi internet saat membuka media sosial",
      "Menambah jumlah pengikut secara otomatis",
      "Memberikan lapisan keamanan tambahan agar akun tidak mudah dibobol",
      "Menghapus riwayat pencarian secara permanen"
    ],
    correctIndex: 2,
    explanation:
      "Verifikasi dua langkah (2FA) melindungi akun dengan kode tambahan sehingga peretas tidak bisa masuk hanya bermodal kata sandi."
  },
  {
    question: "Bagaimana contoh perilaku beretika yang baik saat menggunakan media sosial?",
    options: [
      "Membagikan foto KTP atau masalah pribadi orang lain tanpa izin",
      "Menerapkan prinsip Saring Sebelum Sharing dan berkomentar dengan sopan",
      "Menggunakan kata-kata kasar saat berbeda pendapat di kolom komentar",
      "Mengambil karya orang lain lalu mengakuinya sebagai karya sendiri"
    ],
    correctIndex: 1,
    explanation:
      "Etika digital berarti menghargai privasi orang lain, berkomentar sopan, dan menyaring informasi sebelum dibagikan."
  }
];

// Mengambil elemen HTML kuis
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const questionCounter = document.getElementById("questionCounter");
const progressBar = document.getElementById("progressBar");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const quizWarning = document.getElementById("quizWarning");
const nextBtn = document.getElementById("nextBtn");

const resultEmoji = document.getElementById("resultEmoji");
const resultTitle = document.getElementById("resultTitle");
const finalScoreEl = document.getElementById("finalScore");
const resultSummary = document.getElementById("resultSummary");
const reviewList = document.getElementById("reviewList");
const restartBtn = document.getElementById("restartBtn");

// Variabel untuk melacak posisi soal dan jawaban pengguna
let currentQuestionIndex = 0;
let selectedOptionIndex = null;
let userAnswers = [];

// Fungsi untuk menampilkan soal saat ini ke layar
function loadQuestion() {
  const currentData = quizQuestions[currentQuestionIndex];
  const totalQuestions = quizQuestions.length;

  selectedOptionIndex = null;
  quizWarning.setAttribute("hidden", "");

  // Update teks nomor soal & progress bar
  questionCounter.textContent = `Pertanyaan ${currentQuestionIndex + 1} dari ${totalQuestions}`;
  const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  progressBar.style.width = progressPercent + "%";

  // Tampilkan teks pertanyaan
  questionText.textContent = currentData.question;

  // Bersihkan pilihan lama lalu buat tombol pilihan baru (A, B, C, D)
  optionsContainer.innerHTML = "";
  const letters = ["A", "B", "C", "D"];

  currentData.options.forEach(function (optionText, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";

    const letterSpan = document.createElement("span");
    letterSpan.className = "option-letter";
    letterSpan.textContent = letters[index];

    const textSpan = document.createElement("span");
    textSpan.textContent = optionText;

    button.appendChild(letterSpan);
    button.appendChild(textSpan);

    // Saat pengguna memilih salah satu jawaban
    button.addEventListener("click", function () {
      selectedOptionIndex = index;
      quizWarning.setAttribute("hidden", "");

      // Hapus kelas 'selected' dari semua tombol lalu tambahkan ke yang diklik
      const allOptionButtons = optionsContainer.querySelectorAll(".option-btn");
      allOptionButtons.forEach(function (btn) {
        btn.classList.remove("selected");
      });
      button.classList.add("selected");
    });

    optionsContainer.appendChild(button);
  });

  // Ubah teks tombol pada pertanyaan terakhir
  if (currentQuestionIndex === totalQuestions - 1) {
    nextBtn.textContent = "Lihat Skor Akhir";
  } else {
    nextBtn.textContent = "Pertanyaan Selanjutnya";
  }
}

// Fungsi saat tombol "Pertanyaan Selanjutnya" / "Lihat Skor Akhir" diklik
nextBtn.addEventListener("click", function () {
  // Jika pengguna belum memilih jawaban, tampilkan peringatan
  if (selectedOptionIndex === null) {
    quizWarning.removeAttribute("hidden");
    return;
  }

  // Simpan jawaban pengguna
  userAnswers.push(selectedOptionIndex);

  // Pindah ke soal berikutnya atau tampilkan hasil skor
  if (currentQuestionIndex < quizQuestions.length - 1) {
    currentQuestionIndex++;
    loadQuestion();
  } else {
    showQuizResult();
  }
});

// Fungsi untuk menghitung dan menampilkan skor akhir + pembahasan
function showQuizResult() {
  let correctCount = 0;
  reviewList.innerHTML = "";

  quizQuestions.forEach(function (item, index) {
    const isCorrect = userAnswers[index] === item.correctIndex;
    if (isCorrect) {
      correctCount++;
    }

    const reviewItem = document.createElement("div");
    reviewItem.className = "review-item " + (isCorrect ? "correct" : "wrong");

    const title = document.createElement("strong");
    title.textContent = `Soal ${index + 1}: ${isCorrect ? "Benar ✓" : "Kurang Tepat ✕"}`;

    const desc = document.createElement("p");
    desc.textContent = item.explanation;

    reviewItem.appendChild(title);
    reviewItem.appendChild(desc);
    reviewList.appendChild(reviewItem);
  });

  // Hitung skor skala 0 - 100
  const score = Math.round((correctCount / quizQuestions.length) * 100);
  finalScoreEl.textContent = score;

  // Berikan predikat sesuai skor
  if (score === 100) {
    resultEmoji.textContent = "🏆";
    resultTitle.textContent = "Luar Biasa! Kamu Duta Anti Hoaks!";
  } else if (score >= 60) {
    resultEmoji.textContent = "👏";
    resultTitle.textContent = "Bagus! Pemahaman Literasi Digitalmu Baik";
  } else {
    resultEmoji.textContent = "📘";
    resultTitle.textContent = "Yuk Pelajari Lagi Materinya!";
  }

  resultSummary.textContent = `Kamu menjawab benar ${correctCount} dari ${quizQuestions.length} pertanyaan.`;

  // Sembunyikan layar soal, tampilkan layar hasil
  quizScreen.setAttribute("hidden", "");
  resultScreen.removeAttribute("hidden");
}

// Fungsi untuk mengulang kuis dari awal
restartBtn.addEventListener("click", function () {
  currentQuestionIndex = 0;
  selectedOptionIndex = null;
  userAnswers = [];

  resultScreen.setAttribute("hidden", "");
  quizScreen.removeAttribute("hidden");
  loadQuestion();
});

// Jalankan kuis saat halaman pertama kali dimuat
loadQuestion();
