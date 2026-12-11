// Base de datos de los destinos para alimentar el Wireframe 2 dinámicamente
const datosDestinos = {
  cusco: {
    nombre: "Cusco",
    subtitulo: "Planifica tu ruta por la capital histórica del Imperio Inca.",
    guiaDescripcion:
      "Guías oficiales licenciados en Cusco con especialización en arqueología incaica, historia colonial y rutas de alta montaña. Incluyen radio de comunicación grupal, botiquín de altura y asistencia bilingüe en cada parada.",
    lugaresGuias: [
      { lugar: "Ciudadela de Machu Picchu", detalle: "Ruta circuitos 1 y 2 · Duración: 3 horas" },
      { lugar: "Valle Sagrado de los Incas", detalle: "Pisac, Ollantaytambo y Chinchero · Full Day" },
      { lugar: "Sacsayhuamán y Qorikancha", detalle: "City Tour arqueológico · Medio día" },
      { lugar: "Montaña de 7 Colores (Vinicunca)", detalle: "Caminata asistida a 5,200 m s. n. m." },
      { lugar: "Salineras de Maras y Moray", detalle: "Andenes circulares y pozas de sal" }
    ],
    actividades: [
      {
        nombre: "Sesión Fotográfica Profesional en Machu Picchu",
        costo: "S/ 150.00",
        requerimientos: [
          "Boleto de ingreso vigente al circuito turístico.",
          "Calzado de trekking antideslizante.",
          "Bloqueador solar y ropa ligera en capas."
        ]
      },
      {
        nombre: "Cuatrimotos en Maras y Moray",
        costo: "S/ 130.00",
        requerimientos: [
          "Documento de identidad o pasaporte original.",
          "Licencia de conducir básica o experiencia previa.",
          "Uso obligatorio de casco y guantes (incluidos)."
        ]
      },
      {
        nombre: "Trekking guiado a Laguna Humantay",
        costo: "S/ 110.00",
        requerimientos: [
          "Aclimatación previa de al menos 1 día en Cusco.",
          "Bastones de caminata y botella de agua (1.5 L).",
          "Casaca cortaviento e impermeable."
        ]
      }
    ],
    hospedajes: {
      economico: {
        etiqueta: "Presupuesto Económico (Hostal Turístico)",
        disponibilidad: "Disponible (8 habitaciones libres)",
        direccion: "Calle Plateros 324, a 2 cuadras de la Plaza de Armas, Cusco",
        precios: [
          { tipo: "Habitación Simple", precio: "S/ 85 / noche" },
          { tipo: "Habitación Doble / Matrimonial", precio: "S/ 130 / noche" },
          { tipo: "Habitación Triple", precio: "S/ 175 / noche" }
        ]
      },
      intermedio: {
        etiqueta: "Presupuesto Intermedio (Hotel 3 Estrellas)",
        disponibilidad: "Disponible (4 habitaciones libres)",
        direccion: "Av. El Sol 612, Centro Histórico, Cusco",
        precios: [
          { tipo: "Habitación Estándar", precio: "S/ 210 / noche" },
          { tipo: "Habitación Superior con vista", precio: "S/ 280 / noche" },
          { tipo: "Suite Familiar", precio: "S/ 360 / noche" }
        ]
      },
      premium: {
        etiqueta: "Presupuesto Premium (Hotel Boutique 5 Estrellas)",
        disponibilidad: "Disponible (2 suites libres)",
        direccion: "Plazoleta Nazarenas 211, Barrio de San Blas, Cusco",
        precios: [
          { tipo: "Junior Suite Inca", precio: "S/ 590 / noche" },
          { tipo: "Suite Deluxe con Balcón", precio: "S/ 780 / noche" },
          { tipo: "Suite Imperial", precio: "S/ 1,050 / noche" }
        ]
      }
    }
  },

  ica: {
    nombre: "Ica",
    subtitulo: "Organiza tu aventura entre dunas, oasis y reservas marinas.",
    guiaDescripcion:
      "Guías locales expertos en turismo de aventura, enología y conservación marina en la costa sur. Te acompañan desde el oasis de Huacachina hasta las reservas naturales de Paracas con protocolos de seguridad certificados.",
    lugaresGuias: [
      { lugar: "Oasis de la Huacachina", detalle: "Recorrido por dunas y miradores · 2 horas" },
      { lugar: "Islas Ballestas (Paracas)", detalle: "Tour marítimo con guía biólogo · 2.5 horas" },
      { lugar: "Ruta del Pisco y Bodegas", detalle: "Cata guiada en bodegas artesanales · 4 horas" },
      { lugar: "Reserva Nacional de Paracas", detalle: "Playa Roja, La Catedral y miradores" },
      { lugar: "Cañón de los Perdidos", detalle: "Expedición geológica en el desierto · Full Day" }
    ],
    actividades: [
      {
        nombre: "Tour en Tubulares (Buggies) + Sandboarding + Fotos",
        costo: "S/ 95.00",
        requerimientos: [
          "Ropa cómoda y gafas de sol para protegerse de la arena.",
          "Cinturón de seguridad abrochado durante todo el trayecto.",
          "No recomendado para personas con lesiones recientes de columna."
        ]
      },
      {
        nombre: "Sobrevuelo a las Líneas de Nasca",
        costo: "S/ 340.00",
        requerimientos: [
          "Pasaporte o DNI original obligatorio para embarque.",
          "Peso máximo por pasajero según regulación aérea.",
          "Desayuno ligero previo al vuelo."
        ]
      },
      {
        nombre: "Cata Privada de Piscos y Vinos + Sesión Fotográfica",
        costo: "S/ 80.00",
        requerimientos: [
          "Ser mayor de 18 años para degustación de licores.",
          "Reserva con al menos 2 horas de anticipación.",
          "Sombrero y protector solar."
        ]
      }
    ],
    hospedajes: {
      economico: {
        etiqueta: "Presupuesto Económico (Hospedaje Oasis)",
        disponibilidad: "Disponible (10 habitaciones libres)",
        direccion: "Malecón Huacachina s/n, Balneario de Huacachina, Ica",
        precios: [
          { tipo: "Habitación Simple", precio: "S/ 75 / noche" },
          { tipo: "Habitación Doble", precio: "S/ 115 / noche" },
          { tipo: "Habitación Grupal (4 pers.)", precio: "S/ 190 / noche" }
        ]
      },
      intermedio: {
        etiqueta: "Presupuesto Intermedio (Hotel con Piscina)",
        disponibilidad: "Disponible (5 habitaciones libres)",
        direccion: "Av. Los Maestros 206, Urbanización San Isidro, Ica",
        precios: [
          { tipo: "Habitación Matrimonial", precio: "S/ 195 / noche" },
          { tipo: "Habitación Doble Terraza", precio: "S/ 250 / noche" },
          { tipo: "Bungalow Familiar", precio: "S/ 330 / noche" }
        ]
      },
      premium: {
        etiqueta: "Presupuesto Premium (Resort & Viñedo)",
        disponibilidad: "Disponible (3 habitaciones libres)",
        direccion: "Camino a La Tinguiña Km 4.5, Valle de Ica",
        precios: [
          { tipo: "Suite Viñedo", precio: "S/ 520 / noche" },
          { tipo: "Villa Privada con Piscina", precio: "S/ 740 / noche" },
          { tipo: "Master Suite Resort", precio: "S/ 920 / noche" }
        ]
      }
    }
  }
};

let destinoActualKey = "cusco";

// Inicializar fecha por defecto en el input de hospedaje
document.addEventListener("DOMContentLoaded", () => {
  const inputFecha = document.getElementById("hotel-fecha");
  if (inputFecha) {
    const hoy = new Date().toISOString().split("T")[0];
    inputFecha.value = hoy;
    inputFecha.min = hoy;
  }
});

// Cambiar a Wireframe 1 (Inicio)
function mostrarVistaInicio() {
  document.getElementById("vista-inicio").classList.remove("hidden");
  document.getElementById("vista-detalle").classList.add("hidden");
  document.getElementById("btn-volver").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Cambiar a Wireframe 2 (Detalle de zona turística seleccionada)
function abrirDetalleDestino(destinoKey) {
  destinoActualKey = destinoKey;
  const data = datosDestinos[destinoKey];

  // Títulos
  document.getElementById("detalle-titulo-zona").textContent = `Zona Turística: ${data.nombre}`;
  document.getElementById("detalle-subtitulo-zona").textContent = data.subtitulo;

  // 1. Guías: Descripción y lugares en scrollbar
  document.getElementById("guia-descripcion").textContent = data.guiaDescripcion;
  const scrollContainer = document.getElementById("guias-scrollbar");
  scrollContainer.innerHTML = "";
  data.lugaresGuias.forEach((item) => {
    const div = document.createElement("div");
    div.className = "item-lugar-guia";
    div.innerHTML = `<strong>${item.lugar}</strong><span>${item.detalle}</span>`;
    scrollContainer.appendChild(div);
  });

  // 2. Actividades: Select bar
  const selectAct = document.getElementById("select-actividades");
  selectAct.innerHTML = "";
  data.actividades.forEach((act, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = act.nombre;
    selectAct.appendChild(option);
  });
  actualizarActividad();

  // 3. Hospedaje: Select bar de presupuestos
  const selectPres = document.getElementById("select-presupuesto");
  selectPres.innerHTML = "";
  Object.keys(data.hospedajes).forEach((nivelKey) => {
    const option = document.createElement("option");
    option.value = nivelKey;
    option.textContent = data.hospedajes[nivelKey].etiqueta;
    selectPres.appendChild(option);
  });
  actualizarHospedaje();

  // Alternar vistas
  document.getElementById("vista-inicio").classList.add("hidden");
  document.getElementById("vista-detalle").classList.remove("hidden");
  document.getElementById("btn-volver").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Actualizar costo y requerimientos al cambiar el select de actividades
function actualizarActividad() {
  const index = document.getElementById("select-actividades").value;
  const actividad = datosDestinos[destinoActualKey].actividades[index];

  document.getElementById("actividad-costo").textContent = actividad.costo;

  const listaReq = document.getElementById("actividad-requerimientos");
  listaReq.innerHTML = "";
  actividad.requerimientos.forEach((req) => {
    const li = document.createElement("li");
    li.textContent = req;
    listaReq.appendChild(li);
  });
}

// Actualizar disponibilidad, dirección y precios al cambiar presupuesto de hospedaje
function actualizarHospedaje() {
  const nivel = document.getElementById("select-presupuesto").value;
  const infoHotel = datosDestinos[destinoActualKey].hospedajes[nivel];

  document.getElementById("hotel-disponibilidad").innerHTML =
    `<i class="fa-solid fa-circle-check"></i> ${infoHotel.disponibilidad}`;
  document.getElementById("hotel-direccion").innerHTML =
    `<i class="fa-solid fa-location-dot"></i> ${infoHotel.direccion}`;

  const listaPrecios = document.getElementById("hotel-precios");
  listaPrecios.innerHTML = "";
  infoHotel.precios.forEach((hab) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${hab.tipo}</span><strong>${hab.precio}</strong>`;
    listaPrecios.appendChild(li);
  });
}