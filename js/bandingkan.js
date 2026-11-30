const kotaAwal = ["Kediri", "Jakarta", "Surabaya", "Yogyakarta"];
let daftarKotaAktif = [...kotaAwal];

const formTambahKota = document.getElementById("form-tambah-kota");
const inputTambahKota = document.getElementById("input-tambah-kota");
const btnResetKota = document.getElementById("btn-reset-kota");
const pesanBandingkan = document.getElementById("pesan-bandingkan");
const kontenBandingkan = document.getElementById("konten-bandingkan");

async function renderPerbandinganKota() {
  pesanBandingkan.innerHTML = `<p class="muted">Memuat data cuaca untuk ${daftarKotaAktif.join(", ")}...</p>`;
  kontenBandingkan.innerHTML = "";

  try {
    const hasil = await Promise.all(
      daftarKotaAktif.map(async (kota) => {
        const lokasi = await cariKoordinatKota(kota);
        const dataCuaca = await ambilCuacaOpenMeteo(lokasi.latitude, lokasi.longitude);
        return {
          lokasi,
          current: dataCuaca.current,
          units: dataCuaca.current_units
        };
      })
    );

    pesanBandingkan.innerHTML = "";
    kontenBandingkan.innerHTML = hasil.map(({ lokasi, current, units }) => `
      <div class="item-card">
        <div class="compare-city">${lokasi.nama}</div>
        <div class="compare-icon">${ikonCuacaWMO(current.weather_code)}</div>
        <div class="stat-value">${Math.round(current.temperature_2m)} ${units.temperature_2m}</div>
        <div class="compare-detail"><strong>${deskripsiWMO(current.weather_code)}</strong></div>
        <div class="compare-detail">Kelembapan: ${current.relative_humidity_2m}${units.relative_humidity_2m}</div>
        <div class="compare-detail">Angin: ${current.wind_speed_10m} ${units.wind_speed_10m}</div>
      </div>
    `).join("");
  } catch (error) {
    pesanBandingkan.innerHTML = `<div class="error-box">${error.message}</div>`;
  }
}

formTambahKota.addEventListener("submit", (event) => {
  event.preventDefault();
  const kotaBaru = inputTambahKota.value.trim();
  if (kotaBaru && !daftarKotaAktif.some((k) => k.toLowerCase() === kotaBaru.toLowerCase())) {
    daftarKotaAktif.push(kotaBaru);
    inputTambahKota.value = "";
    renderPerbandinganKota();
  }
});

btnResetKota.addEventListener("click", () => {
  daftarKotaAktif = [...kotaAwal];
  renderPerbandinganKota();
});

renderPerbandinganKota();