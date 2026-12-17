/* catalogo.js · Integrante B · catalogo.html
   Construye la tabla «Colección General» desde data/catalogo.json
   y muestra la fecha de actualización del catálogo (RC2). */

// Referencias del DOM
const cuerpoCatalogo = document.querySelector("#cuerpo-catalogo");
const estadoCatalogo = document.querySelector("#estado-catalogo");
const fechaCatalogo = document.querySelector("#fecha-catalogo");

// Convierte una fecha ISO ("2026-12-06") en <time datetime="2026-12-06">6 dic 2026</time>
function crearFecha(iso) {
  const [anio, mes, dia] = iso.split("-").map(Number);
  const meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const time = document.createElement("time");
  time.dateTime = iso;
  time.textContent = `${dia} ${meses[mes - 1]} ${anio}`;
  return time;
}

// Una celda <td> con su texto y, si se indica, su atributo headers.
function crearCeldaLibro(texto, headers) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (headers) td.setAttribute("headers", headers);
  return td;
}

// TODO B4 cargarCatalogo(): fetch, estados de carga y error, y las filas en la tabla.
function crearFilaLibro(libro, numero) {
  const id = `lib-${numero}`;
  const fila = document.createElement("tr");

  const th = document.createElement("th");
  th.scope = "row";
  th.id = id;

  const cite = document.createElement("cite");
  cite.textContent = libro.titulo;
  th.append(cite);

  const disponibles = crearCeldaLibro(
    libro.disponibles,
    `${id} ej-dom ej-dom-disp`
  );
  if (libro.disponibles === 0) {
    disponibles.classList.add("agotado");
  }

  fila.append(
    th,
    crearCeldaLibro(libro.autor),
    crearCeldaLibro(libro.anio),
    crearCeldaLibro(libro.enSala, `${id} ej-sala`),
    crearCeldaLibro(libro.ejemplares, `${id} ej-dom ej-dom-total`),
    disponibles
  );

  return fila;
}

// TODO B4 cargarCatalogo(): fetch, estados de carga y error, y las filas en la tabla.
async function cargarCatalogo() {
  estadoCatalogo.classList.remove("con-error");
  estadoCatalogo.textContent = "Cargando el catálogo...";

  try {
    const respuesta = await fetch("data/catalogo.json");
    if (!respuesta.ok) {
      throw new Error(`El servidor respondió ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    if (datos.actualizado && fechaCatalogo) {
      fechaCatalogo.replaceChildren(
        "Catálogo actualizado al ",
        crearFecha(datos.actualizado),
        "."
      );
    }

    const filas = datos.libros.map((libro, i) => crearFilaLibro(libro, i + 1));
    cuerpoCatalogo.replaceChildren(...filas);
    estadoCatalogo.textContent = "";
  } catch (error) {
    console.error("Catálogo:", error);
    if (fechaCatalogo) fechaCatalogo.replaceChildren();
    estadoCatalogo.classList.add("con-error");
    estadoCatalogo.textContent = "No se pudo cargar el catálogo. ";

    const reintentar = document.createElement("button");
    reintentar.type = "button";
    reintentar.textContent = "Reintentar";
    reintentar.addEventListener("click", cargarCatalogo);
    estadoCatalogo.append(reintentar);
  }
}

// TODO B5 Quita las barras de la línea siguiente cuando cargarCatalogo esté escrita.
cargarCatalogo();
