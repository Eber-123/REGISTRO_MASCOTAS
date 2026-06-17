/* ==========================================================================
   VETRIX — script.js
   Conexión a Supabase: catálogos, registro de mascotas, listado y filtro.
   ========================================================================== */

// ⚠️ REEMPLAZA estos dos valores con los de tu propio proyecto Supabase.
// Los encuentras en: Project Settings > API > Project URL / anon public key.
const SUPABASE_URL = "https://txemwebvurzwtrjiaiad.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR4ZW13ZWJ2dXJ6d3RyamlhaWFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3MjMwOTgsImV4cCI6MjA5NzI5OTA5OH0.hQ-PVzXnLpFG0SPhd4bm0YdAe4OWv30HrtV84ysp2xY";

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* ==========================================================================
   CATÁLOGOS
   ========================================================================== */

// Tabla catálogo -> select(es) que debe llenar.
const CATALOGOS = [
  { tabla: "especies", selects: ["especie", "filtro-especie"] },
  { tabla: "razas", selects: ["raza"] },
  { tabla: "tipos_atencion", selects: ["tipo_atencion"] },
  { tabla: "condiciones_medicas", selects: ["condicion_medica"] },
];

async function cargarCatalogos() {
  for (const catalogo of CATALOGOS) {
    const { data, error } = await db
      .from(catalogo.tabla)
      .select("id, nombre")
      .order("nombre", { ascending: true });

    catalogo.selects.forEach((selectId) => {
      const select = document.getElementById(selectId);
      if (!select) return;

      const esFiltro = selectId === "filtro-especie";
      select.innerHTML = "";

      if (esFiltro) {
        const opcionTodas = document.createElement("option");
        opcionTodas.value = "";
        opcionTodas.textContent = "Todas las especies";
        select.appendChild(opcionTodas);
      } else {
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.disabled = true;
        placeholder.selected = true;
        placeholder.textContent = "Selecciona una opción";
        select.appendChild(placeholder);
      }

      if (error) {
        console.error(`Error cargando ${catalogo.tabla}:`, error.message);
        const opcionError = document.createElement("option");
        opcionError.value = "";
        opcionError.textContent = "No se pudo cargar";
        select.appendChild(opcionError);
        return;
      }

      data.forEach((fila) => {
        const opcion = document.createElement("option");
        opcion.value = fila.id;
        opcion.textContent = fila.nombre;
        select.appendChild(opcion);
      });
    });
  }
}

/* ==========================================================================
   REGISTRO (INSERT)
   ========================================================================== */

const form = document.getElementById("form-mascota");
const btnSubmit = document.getElementById("btn-submit");
const mensaje = document.getElementById("form-message");

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.classList.remove("is-success", "is-error");
  mensaje.classList.add(tipo === "exito" ? "is-success" : "is-error");
}

form.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const datos = {
    nombre_mascota: form.nombre_mascota.value.trim(),
    edad: parseFloat(form.edad.value),
    peso: parseFloat(form.peso.value),
    nombre_dueno: form.nombre_dueno.value.trim(),
    apellido_dueno: form.apellido_dueno.value.trim(),
    dni_dueno: form.dni_dueno.value.trim(),
    celular: form.celular.value.trim(),
    correo: form.correo.value.trim(),
    especie_id: Number(form.especie.value),
    raza_id: Number(form.raza.value),
    tipo_atencion_id: Number(form.tipo_atencion.value),
    condicion_medica_id: Number(form.condicion_medica.value),
    observaciones: form.observaciones.value.trim() || null,
  };

  btnSubmit.disabled = true;
  btnSubmit.textContent = "Registrando…";
  mostrarMensaje("", "exito");

  const { error } = await db.from("mascotas").insert([datos]);

  btnSubmit.disabled = false;
  btnSubmit.textContent = "Registrar mascota";

  if (error) {
    console.error("Error al registrar:", error.message);
    mostrarMensaje(`No se pudo registrar: ${error.message}`, "error");
    return;
  }

  mostrarMensaje("Mascota registrada con éxito.", "exito");
  form.reset();
  await cargarListado();
  await cargarContador();
});

/* ==========================================================================
   LISTADO (SELECT con joins a catálogos)
   ========================================================================== */

const tablaBody = document.getElementById("tabla-body");
const listadoEstado = document.getElementById("listado-estado");
const filtroEspecie = document.getElementById("filtro-especie");

async function cargarListado(especieId = "") {
  listadoEstado.textContent = "Cargando registros…";
  listadoEstado.classList.remove("is-hidden");
  tablaBody.innerHTML = "";

  let consulta = db
    .from("mascotas")
    .select(
      `nombre_mascota, edad, peso, nombre_dueno, apellido_dueno, dni_dueno, celular,
       especies ( nombre ),
       razas ( nombre ),
       tipos_atencion ( nombre ),
       condiciones_medicas ( nombre )`
    )
    .order("created_at", { ascending: false });

  if (especieId) {
    consulta = consulta.eq("especie_id", especieId);
  }

  const { data, error } = await consulta;

  if (error) {
    console.error("Error al cargar listado:", error.message);
    listadoEstado.textContent = "No se pudo cargar el listado. Revisa la conexión con Supabase.";
    return;
  }

  if (!data || data.length === 0) {
    listadoEstado.textContent = "No hay mascotas registradas todavía.";
    return;
  }

  listadoEstado.classList.add("is-hidden");

  data.forEach((fila) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escapar(fila.nombre_mascota)}</td>
      <td class="numeric">${fila.edad}</td>
      <td class="numeric">${fila.peso}</td>
      <td>${escapar(fila.nombre_dueno)} ${escapar(fila.apellido_dueno)}</td>
      <td class="numeric">${escapar(fila.dni_dueno)}</td>
      <td class="numeric">${escapar(fila.celular)}</td>
      <td>${escapar(fila.especies?.nombre ?? "—")}</td>
      <td>${escapar(fila.razas?.nombre ?? "—")}</td>
      <td>${escapar(fila.tipos_atencion?.nombre ?? "—")}</td>
      <td>${escapar(fila.condiciones_medicas?.nombre ?? "—")}</td>
    `;
    tablaBody.appendChild(tr);
  });
}

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML;
}

filtroEspecie.addEventListener("change", () => {
  cargarListado(filtroEspecie.value);
});

/* ==========================================================================
   CONTADOR EN VIVO (hero)
   ========================================================================== */

async function cargarContador() {
  const heroCount = document.getElementById("hero-count");
  const { count, error } = await db
    .from("mascotas")
    .select("*", { count: "exact", head: true });

  if (error) {
    heroCount.textContent = "—";
    return;
  }
  heroCount.textContent = count ?? 0;
}

/* ==========================================================================
   FONDO ANIMADO — red de partículas con sensación de profundidad
   ========================================================================== */

function iniciarFondoAnimado() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let ancho, alto, particulas;
  const COLORES = ["rgba(0,246,255,", "rgba(255,43,214,", "rgba(124,58,255,"];

  function redimensionar() {
    ancho = canvas.width = window.innerWidth;
    alto = canvas.height = window.innerHeight;
  }

  function crearParticulas() {
    const cantidad = Math.min(90, Math.floor((ancho * alto) / 18000));
    particulas = Array.from({ length: cantidad }, () => {
      const profundidad = Math.random() * 0.8 + 0.2; // 0.2 (lejos) a 1 (cerca)
      return {
        x: Math.random() * ancho,
        y: Math.random() * alto,
        vx: (Math.random() - 0.5) * 0.25 * profundidad,
        vy: (Math.random() - 0.5) * 0.25 * profundidad,
        r: profundidad * 1.8 + 0.4,
        z: profundidad,
        color: COLORES[Math.floor(Math.random() * COLORES.length)],
      };
    });
  }

  function dibujar() {
    ctx.clearRect(0, 0, ancho, alto);

    particulas.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > ancho) p.vx *= -1;
      if (p.y < 0 || p.y > alto) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + (0.5 * p.z + 0.2) + ")";
      ctx.fill();
    });

    const distanciaMax = 130;
    for (let i = 0; i < particulas.length; i++) {
      for (let j = i + 1; j < particulas.length; j++) {
        const a = particulas[i];
        const b = particulas[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < distanciaMax) {
          const opacidad = (1 - dist / distanciaMax) * 0.18 * ((a.z + b.z) / 2);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(0,246,255,${opacidad})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!prefiereMenosMovimiento) requestAnimationFrame(dibujar);
  }

  redimensionar();
  crearParticulas();
  dibujar();

  window.addEventListener("resize", () => {
    redimensionar();
    crearParticulas();
    if (prefiereMenosMovimiento) dibujar();
  });
}

/* ==========================================================================
   INICIO
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  iniciarFondoAnimado();
  cargarCatalogos();
  cargarListado();
  cargarContador();
});
