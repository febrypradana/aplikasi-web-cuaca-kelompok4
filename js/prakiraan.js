const formPrakiraan = document.getElementById("form-prakiraan");
const inputKotaPrakiraan = document.getElementById("input-kota-prakiraan");
const pesanPrakiraan = document.getElementById("pesan-prakiraan");
const kontenPrakiraan = document.getElementById("konten-prakiraan");

async function renderPrakiraanHarian(namaKota) {
  pesanPrakiraan.innerHTML = `<p class="muted">Memuat prakiraan 7 hari untuk "${namaKota}"...</p>`;
  kontenPrakiraan.innerHTML = "";

  try {
    const lokasi = await cariKoordinatKota(namaKota);
    const dataCuaca = await ambilCuacaOpenMeteo(lokasi.latitude, lokasi.longitude);
    const daily = dataCuaca.daily;
    const units = dataCuaca.daily_units;

    const infoWilayah = [lokasi.nama, lokasi.wilayah, lokasi.negara].filter(Boolean).join(", ");
    pesanPrakiraan.innerHTML = `<h2 style="margin-top:12px;">📍 ${infoWilayah}</h2>`;

    kontenPrakiraan.innerHTML = daily.time.map((tanggal, i) => {
      const peluangHujan = daily.precipitation_probability_max[i] ?? 0;
      return `
        <div class="item-card">
          <div class="forecast-date">${tanggal}</div>
          <div class="forecast-icon">${ikonCuacaWMO(daily.weather_code[i])}</div>
          <div class="forecast-temp">
            Maks: <strong>${Math.round(daily.temperature_2m_max[i])} ${units.temperature_2m_max}</strong><br />
            Min: <strong>${Math.round(daily.temperature_2m_min[i])} ${units.temperature_2m_min}</strong>
          </div>
          <div class="forecast-meta">${deskripsiWMO(daily.weather_code[i])}</div>
          <div class="forecast-meta">Angin Maks: ${daily.wind_speed_10m_max[i]} ${units.wind_speed_10m_max}</div>
          <div class="forecast-meta">Peluang Hujan: ${peluangHujan}%</div>
        </div>
      `;
    }).join("");
  } catch (error) {
    pesanPrakiraan.innerHTML = `<div class="error-box">${error.message}</div>`;
  }
}

formPrakiraan.addEventListener("submit", (event) => {
  event.preventDefault();
  const kota = inputKotaPrakiraan.value.trim();
  if (kota) {
    renderPrakiraanHarian(kota);
  }
});

renderPrakiraanHarian("Bandung");