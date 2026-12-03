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
