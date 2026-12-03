# 🌦️ Portal Informasi Cuaca REST Client

> *"Cepat, Tepat, Akurat, dan Mudah Dipahami"*

**Portal Informasi Cuaca REST Client** adalah aplikasi berbasis web yang dirancang untuk menyajikan informasi kondisi cuaca terkini, prakiraan cuaca harian hingga 7 hari ke depan, serta perbandingan cuaca antar kota secara *real-time* melalui integrasi **Public API**. 

Mengusung antarmuka yang bersih dan terstruktur layaknya portal informasi meteorologi resmi (ala BMKG), aplikasi ini dibangun dengan arsitektur **RESTful Client** murni di sisi klien tanpa *backend* perantara untuk memproses data meteorologi berformat JSON secara langsung.

---

## ✨ Fitur Utama

1. **Beranda & Cuaca Terkini (`index.html`)**
   * Pencarian lokasi kota secara dinamis dengan opsi kembali ke lokasi awal (*default*: Kota Kediri) lengkap dengan informasi titik koordinat geografis.
   * Menampilkan suhu aktual, suhu terasa (*feels like*), kondisi langit, status peringatan cuaca buruk, kecepatan angin, arah angin, dan kelembapan udara.
   * **Radar Cuaca Interaktif:** Terintegrasi dengan visualisasi peta radar cuaca dari **Windy** untuk memantau pergerakan awan dan curah hujan (`dBZ`) secara langsung.
   * Ringkasan prakiraan cuaca harian di bagian bawah halaman.

2. **Prakiraan Cuaca 7 Hari (`prakiraan.html`)**
   * Menampilkan proyeksi cuaca harian selama 7 hari ke depan untuk kota yang dicari.
   * Dilengkapi detail suhu maksimum & minimum, deskripsi cuaca, kecepatan angin maksimum, serta persentase peluang hujan harian.

3. **Bandingkan Cuaca Antar Kota (`bandingkan.html`)**
   * Memungkinkan pengguna membandingkan parameter cuaca (suhu, kondisi cuaca, kelembapan, dan kecepatan angin) di beberapa kota secara simultan dalam satu tampilan kartu berdampingan (contoh: Kota Kediri, Jakarta, Kota Surabaya, DI Yogyakarta)[cite: 1, 2].
   * Dilengkapi fitur **Tambah Kota** dan **Reset Kota**.

4. **Tentang Aplikasi (`about.html`)**
   * Menyajikan informasi tujuan pengembangan, arsitektur sistem REST Client, spesifikasi *endpoint* Public API yang digunakan, serta profil tim pengembang.

---

## 🔌 Spesifikasi Public API & Integrasi

Aplikasi ini memanfaatkan **Open-Meteo API** (terdaftar pada katalog `github.com/public-apis/public-apis` kategori *Weather*) serta widget peta radar cuaca:

* **Geocoding API (Pencarian Koordinat Kota):**
  ```text
  [https://geocoding-api.open-meteo.com/v1/search](https://geocoding-api.open-meteo.com/v1/search)
Weather Forecast API (Data Cuaca Terkini & Prakiraan 7 Hari):

Plaintext
[https://api.open-meteo.com/v1/forecast](https://api.open-meteo.com/v1/forecast)
Weather Radar Visualization:

Embed peta radar interaktif dari Windy.com.

🛠️ Teknologi yang Digunakan
Struktur & Styling: HTML5, CSS3 (Custom Responsive Layout)

Logika & Konsumsi API: Vanilla JavaScript (ES6+ Fetch API / Async-Await)

Sumber Data: Open-Meteo Public API & Windy Weather Radar

Kolaborasi Kode: Git & GitHub (Branch & Pull Request workflow)

📁 Struktur Halaman
portal-informasi-cuaca/
├── index.html          # Halaman Beranda (Cuaca saat ini, Radar Windy & ringkasan harian)
├── prakiraan.html      # Halaman Prakiraan Cuaca 7 Hari
├── bandingkan.html     # Halaman Perbandingan Cuaca Multi-Kota
├── about.html          # Halaman Tentang Proyek, Dokumentasi API & Tim Pengembang
├── css/                # File stylesheet tampilan
├── js/                 # Logika fetch API, manipulasi DOM, dan pengelolaan state kota
└── README.md           # Dokumentasi proyek

🚀 Cara Menjalankan Proyek
Clone repositori ini:

Bash
git clone [https://github.com/username/portal-informasi-cuaca.git](https://github.com/username/portal-informasi-cuaca.git)
Buka folder proyek menggunakan Visual Studio Code.

Jalankan menggunakan Live Server:

Klik kanan pada file index.html, lalu pilih Open with Live Server (berjalan pada http://127.0.0.1:5500/index.html).

Tidak diperlukan konfigurasi API Key karena Open-Meteo API bersifat terbuka (open-access).

👥 Tim Pengembang (Kelompok 4)
Kolaborasi pengembangan fitur dan pengelolaan repositori GitHub menggunakan alur cabang (Branch & Pull Request)[cite: 1]:

Peran	Nama Anggota
Maintainer (Ketua Tim)	Nandana Febry Pradana
Developer 1	Firda Dwi Agustina
Developer 2	Yessinta Dwi Rahayu
Developer 3	Nanda Firstyanto Putra

📸 Pratinjau Aplikasi
Halaman Beranda: Menampilkan cuaca terkini Kota Kediri, status peringatan dini, dan radar cuaca Windy.
Halaman Prakiraan 7 Hari: Menampilkan kartu prakiraan suhu maks/min dan peluang hujan selama seminggu.
Halaman Bandingkan Kota: Menampilkan perbandingan cuaca multi-kota secara berdampingan.
Halaman Tentang: Menampilkan arsitektur REST Client, spesifikasi Open-Meteo API, dan kredit Kelompok 4.
