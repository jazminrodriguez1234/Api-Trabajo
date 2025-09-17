const apiKey = "DEMO_KEY"; // Cambiar por tu API key de NASA

// Foto del día
async function cargarFotoDia() {
  const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}`);
  const data = await res.json();
  mostrarCard(data, "apod-dia");
}

// Buscar por fecha
async function buscarPorFecha() {
  const fecha = document.getElementById("input-fecha").value;
  if (!fecha) return alert("⚠️ Ingresa una fecha válida");
  const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${fecha}`);
  const data = await res.json();
  mostrarCard(data, "apod-fecha");
}

// Fotos aleatorias
async function buscarAleatorias() {
  const cantidad = document.getElementById("input-cantidad").value || 1;
  const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&count=${cantidad}`);
  const data = await res.json();
  document.getElementById("apod-aleatorias").innerHTML = "";
  data.forEach(foto => mostrarCard(foto, "apod-aleatorias"));
}

// Función para mostrar en tarjetas
function mostrarCard(data, contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = `
    <div class="card">
      <h3>${data.title || "Sin título"}</h3>
      ${data.media_type === "image" 
        ? `<img src="${data.url}" alt="${data.title}">`
        : `<iframe src="${data.url}" frameborder="0" allowfullscreen></iframe>`}
      <p>${data.date}</p>
      <p>${data.explanation}</p>
    </div>
  `;
}

// Cargar al inicio
cargarFotoDia();
