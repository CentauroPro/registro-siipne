const URL_WEB_APP = "https://script.google.com/macros/s/AKfycbxTB0UHZ2s8LQs6oDrheeCv7N5bjPJ9x-E3iJxAzBs951IIvFIxe1HG8eq8GitvkBnWZA/exec";

function cargarSubzonas() {
  const zona = document.getElementById("campoZona").value;
  const subzona = document.getElementById("campoSubzona");
  subzona.innerHTML = '<option value="">— Seleccionar subzona —</option>';

  const datos = {
    Z1: ["Imbabura", "Carchi", "Esmeraldas", "Sucumbíos"],
    Z2: ["Pichincha", "Napo", "Orellana"],
    Z3: ["Cotopaxi", "Tungurahua", "Chimborazo", "Pastaza"],
    Z4: ["Manabí", "Santo Domingo"],
    Z5: ["Guayas", "Los Ríos", "Bolívar", "Santa Elena", "Galápagos"],
    Z6: ["Azuay", "Cañar", "Morona Santiago"],
    Z7: ["El Oro", "Loja", "Zamora Chinchipe"],
    Z8: ["Guayaquil"],
    Z9: ["Quito Metropolitano"]
  };

  if (!datos[zona]) return;

  datos[zona].forEach(function(item) {
    const opcion = document.createElement("option");
    opcion.value = item;
    opcion.textContent = item;
    subzona.appendChild(opcion);
  });
}

function limpiarFormulario() {
  document.getElementById("campoCedula").value = "";
  document.getElementById("campoUsuario").value = "";
  document.getElementById("campoNombre").value = "";
  document.getElementById("campoEmail").value = "";
  document.getElementById("campoZona").value = "";
  document.getElementById("campoSubzona").innerHTML = '<option value="">— Seleccionar subzona —</option>';
  document.getElementById("campoUnidad").value = "";
  document.getElementById("campoEstado").value = "Activo";
}

function registrarUsuario() {
  const cedula = document.getElementById("campoCedula").value;
  const usuario = document.getElementById("campoUsuario").value;
  const nombre = document.getElementById("campoNombre").value;
  const email = document.getElementById("campoEmail").value;
  const zona = document.getElementById("campoZona").value;
  const subzona = document.getElementById("campoSubzona").value;
  const unidad = document.getElementById("campoUnidad").value;
  const estado = document.getElementById("campoEstado").value;

  if (!cedula || !usuario || !nombre || !email || !unidad) {
    alert("Por favor, llene todos los campos obligatorios (*)");
    return;
  }

  const mensaje = document.getElementById("mensajeRespuesta");
  mensaje.style.display = "block";
  mensaje.className = "mensaje enviando";
  mensaje.innerHTML = "⏳ Enviando registro...";

  const formData = new FormData();
  formData.append("cedula", cedula);
  formData.append("usuario", usuario);
  formData.append("desc", nombre);
  formData.append("email", email);
  formData.append("zona", zona);
  formData.append("subzona", subzona);
  formData.append("unidad", unidad);
  formData.append("estado", estado);

  fetch(URL_WEB_APP, {
    method: "POST",
    mode: "no-cors",
    body: formData
  })
  .then(() => {
    mensaje.className = "mensaje exito";
    mensaje.innerHTML = "✅ Datos enviados correctamente a la base de datos";
    limpiarFormulario();
    setTimeout(() => { mensaje.style.display = "none"; }, 3000);
  })
  .catch(error => {
    mensaje.className = "mensaje error";
    mensaje.innerHTML = "❌ Error en la conexión: " + error.message;
  });
}