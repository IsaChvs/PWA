if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
  console.log("Service Worker registrado!");
}

document.getElementById("btn").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      const lat = pos.coords.latitude.toFixed(4);
      const lon = pos.coords.longitude.toFixed(4);

      // Mostra as coordenadas
      const resultado = document.getElementById("resultado");
      resultado.innerHTML = `📍 Sua localização: ${lat}, ${lon}<br><br>Carregando endereço...`;

      // Faz requisição à API pública Nominatim (OpenStreetMap)
      fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`)
  .then(res => res.json())
  .then(data => {
    const endereco = data.address;
    // Pegando apenas os campos principais
    const rua = endereco.road || "";
    const bairro = endereco.suburb || endereco.neighbourhood || "";
    const cidade = endereco.city || endereco.town || endereco.village || "";
    const estado = endereco.state || "";
    const pais = endereco.country || "";

    // Monta uma frase limpa e legível
    const enderecoFormatado = `${rua}${bairro ? ", " + bairro : ""}, ${cidade} - ${estado}, ${pais}`;

    resultado.innerHTML = `
      📍 Coordenadas: ${lat}, ${lon}<br><br>
      🏙️ Endereço aproximado:<br>
      <strong>${enderecoFormatado}</strong>
    `;
  })
        .catch(() => {
          resultado.innerHTML = "Não foi possível carregar o endereço 😕";
        });

    }, () => {
      alert("Não foi possível obter sua localização.");
    });
  } else {
    alert("Geolocalização não suportada neste navegador.");
  }
});

