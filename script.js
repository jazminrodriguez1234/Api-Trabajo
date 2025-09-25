let claveApi = "DEMO_KEY"; 
let urlBase = "https://api.nasa.gov/planetary/apod";

let btnBuscar = document.getElementById("btnBuscar");
btnBuscar.addEventListener("click", function() {
  let fecha = document.getElementById("fecha").value;
  if (fecha === "") {
    alert("Por favor, elige una fecha.");
    return;
  }

  fetch(`${urlBase}?api_key=${claveApi}&date=${fecha}`)
    .then(respuesta => respuesta.json())
    .then(datos => {
      let contenedor = document.getElementById("resultadoFecha");
      contenedor.innerHTML = `
        <div class="tarjeta">
          <h3>${datos.title}</h3>
          <img src="${datos.url}" alt="Imagen NASA">
          <p>${datos.date}</p>
          <p>${datos.explanation}</p>
        </div>
      `;
    })
    .catch(error => console.log(error));
});

let btnAleatorias = document.getElementById("btnAleatorias");
btnAleatorias.addEventListener("click", function() {
  let cantidad = document.getElementById("cantidad").value;
  if (cantidad < 1 || cantidad > 4) {
    alert("Elige un número entre 1 y 4.");
    return;
  }

  fetch(`${urlBase}?api_key=${claveApi}&count=${cantidad}`)
    .then(respuesta => respuesta.json())
    .then(datos => {
      let contenedor = document.getElementById("resultadoAleatorio");
      contenedor.innerHTML = "";
      datos.forEach(item => {
        contenedor.innerHTML += `
          <div class="tarjeta">
            <h3>${item.title}</h3>
            <img src="${item.url}" alt="Imagen NASA">
            <p>${item.date}</p>
            <p>${item.explanation}</p>
          </div>
        `;
      });
    })
    .catch(error => console.log(error));
});


let btnModo = document.getElementById("btnModo");
let modoClaro = false;

btnModo.addEventListener("click", function() {
  document.body.classList.toggle("claro");
  modoClaro = !modoClaro;
  btnModo.textContent = modoClaro ? "Cambiar a modo oscuro" : "Cambiar a modo claro";
});
