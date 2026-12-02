// ===== UTILIDADES =====
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Aviso flotante
const toast = document.createElement('div');
toast.className = 'toast-nativa';
toast.setAttribute('role', 'status');
document.body.appendChild(toast);
let toastTimer;
function aviso(texto) {
  toast.textContent = texto;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

// ===== MENÚ MÓVIL =====
const btnMenu = $('#btnMenu');
const menu = $('#menu');
function cerrarMenu() {
  menu.classList.remove('abierto');
  btnMenu.setAttribute('aria-expanded', 'false');
}
btnMenu.addEventListener('click', (e) => {
  e.stopPropagation();
  const abierto = menu.classList.toggle('abierto');
  btnMenu.setAttribute('aria-expanded', abierto);
});
document.addEventListener('click', (e) => { if (!menu.contains(e.target)) cerrarMenu(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarMenu(); });
$$('a', menu).forEach((a) => a.addEventListener('click', cerrarMenu));

// ===== HEADER CON SOMBRA + BOTÓN SUBIR =====
const header = $('.header');
const btnSubir = document.createElement('button');
btnSubir.className = 'btn-subir';
btnSubir.setAttribute('aria-label', 'Volver arriba');
btnSubir.textContent = '↑';
document.body.appendChild(btnSubir);
window.addEventListener('scroll', () => {
  header.classList.toggle('con-sombra', window.scrollY > 10);
  btnSubir.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
btnSubir.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Botón "Reservar Tour": baja al formulario y enfoca el nombre
$('.btn-reservar').addEventListener('click', () => {
  setTimeout(() => $('#nombre').focus({ preventScroll: true }), 600);
});

// ===== HORARIO: ABIERTO / CERRADO (hora de Lima) =====
const items = $$('.lista li');
function estadoHorario() {
  const lima = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Lima' }));
  const dia = lima.getDay();                       // 0 = domingo
  const hora = lima.getHours() + lima.getMinutes() / 60;
  return dia >= 1 && dia <= 6 && hora >= 9 && hora < 18;
}
const etiqueta = document.createElement('span');
const abierto = estadoHorario();
etiqueta.className = 'estado ' + (abierto ? 'abierto' : 'cerrado');
etiqueta.textContent = abierto ? 'Abierto ahora' : 'Cerrado ahora';
$('span', items[3]).appendChild(etiqueta);

// ===== COPIAR TELÉFONO Y EMAIL =====
[1, 2].forEach((i) => {
  const li = items[i];
  const texto = $('span', li).textContent.trim();
  li.classList.add('copiable');
  li.tabIndex = 0;
  li.setAttribute('role', 'button');
  li.title = 'Clic para copiar';
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      aviso('Copiado: ' + texto);
    } catch {
      aviso('No se pudo copiar');
    }
  };
  li.addEventListener('click', copiar);
  li.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); copiar(); }
  });
});

// ===== FORMULARIO =====
const form = $('#formContacto');
const btnEnviar = $('.btn-continuar');
const exito = $('#exito');
const nombreInput = $('#nombre');
const mensaje = $('#mensaje');
const destinos = $('#destinos');

// Límites y bloqueo en tiempo real para Nombres y Apellidos
const MIN_NOMBRE = 5;
const MAX_NOMBRE = 80;
nombreInput.maxLength = MAX_NOMBRE;

nombreInput.addEventListener('input', () => {
  const original = nombreInput.value;
  const limpio = original
    .replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, '') // Solo letras (incluye tildes, ñ, ü) y espacios
    .replace(/\s{2,}/g, ' ')                    // Evita múltiples espacios seguidos
    .replace(/^\s+/, '');                       // Evita espacios al inicio
  if (original !== limpio) {
    nombreInput.value = limpio;
  }
});

nombreInput.addEventListener('blur', () => {
  nombreInput.value = nombreInput.value.trim();
  guardar();
});

// Contador de caracteres del mensaje
const MAX = 500;
mensaje.maxLength = MAX;
const contador = document.createElement('small');
contador.className = 'contador';
mensaje.closest('.campo').appendChild(contador);
function actContador() { contador.textContent = mensaje.value.length + '/' + MAX; }
mensaje.addEventListener('input', actContador);
actContador();

// Guardar borrador
const CLAVE = 'nativa-contacto';
const campos = ['nombre', 'email', 'mensaje', 'destinos'];
function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(Object.fromEntries(campos.map((c) => [c, $('#' + c).value]))));
  } catch {}
}
function cargar() {
  try {
    const d = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (d) campos.forEach((c) => { $('#' + c).value = d[c] || ''; });
  } catch {}
}
campos.forEach((c) => $('#' + c).addEventListener('input', guardar));

// Destinos sugeridos + "Otro asunto" al final
const sugeridos = [
  'Machu Picchu',
  'Cusco',
  'Valle Sagrado',
  'Montaña de 7 Colores',
  'Laguna Humantay',
  'Arequipa',
  'Cañón del Colca',
  'Puno',
  'Lago Titicaca',
  'Amazonas',
  'Iquitos',
  'Tarapoto',
  'Paracas',
  'Huacachina',
  'Líneas de Nazca',
  'Huaraz',
  'Lima',
  'Otro asunto'
];

const chips = document.createElement('div');
chips.className = 'chips';

function listaDestinos() {
  return destinos.value.split(',').map((s) => s.trim()).filter(Boolean);
}

function syncChips() {
  const lista = listaDestinos();
  $$('.chip', chips).forEach((b) => {
    const activo = lista.includes(b.textContent);
    b.classList.toggle('activo', activo);
    b.setAttribute('aria-pressed', activo);
  });
}

sugeridos.forEach((nombre) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = nombre === 'Otro asunto' ? 'chip chip-otro' : 'chip';
  b.textContent = nombre;
  b.addEventListener('click', () => {
    const lista = listaDestinos();
    const i = lista.indexOf(nombre);
    if (i >= 0) lista.splice(i, 1); else lista.push(nombre);
    destinos.value = lista.join(', ');
    syncChips();
    guardar();
  });
  chips.appendChild(b);
});

destinos.closest('.campo').appendChild(chips);
destinos.addEventListener('input', syncChips);

// Validación en tiempo real
const reglas = {
  nombre: (v) => {
    const limpio = v.trim().replace(/\s+/g, ' ');
    if (!limpio) return 'Escribe tus nombres y apellidos.';
    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(limpio)) {
      return 'Solo se permiten letras y espacios (sin números ni símbolos).';
    }
    if (limpio.length < MIN_NOMBRE) {
      return `Escribe tus nombres y apellidos (mínimo ${MIN_NOMBRE} caracteres).`;
    }
    if (limpio.length > MAX_NOMBRE) {
      return `Máximo ${MAX_NOMBRE} caracteres.`;
    }
    const palabras = limpio.split(' ').filter(Boolean);
    const palabrasValidas = palabras.filter((p) => p.length >= 2);
    if (palabras.length < 2 || palabrasValidas.length < 2) {
      return 'Ingresa al menos un nombre y un apellido.';
    }
    return '';
  },
  email: (v) => !v.trim() ? 'Escribe tu email.'
    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Escribe un email válido, por ejemplo nombre@correo.com.' : '',
  mensaje: (v) => (v.trim().length < 10 ? 'Cuéntanos un poco más (mínimo 10 caracteres).' : ''),
};

const errores = { nombre: 'errNombre', email: 'errEmail', mensaje: 'errMensaje' };
function validar(campo) {
  const input = $('#' + campo);
  const msg = reglas[campo](input.value);
  $('#' + errores[campo]).textContent = msg;
  input.classList.toggle('invalido', Boolean(msg));
  input.setAttribute('aria-invalid', Boolean(msg));
  return !msg;
}
Object.keys(reglas).forEach((c) => {
  const input = $('#' + c);
  input.addEventListener('blur', () => validar(c));
  input.addEventListener('input', () => { if (input.classList.contains('invalido')) validar(c); });
});

// Envío formulario principal
form.addEventListener('submit', (e) => {
  e.preventDefault();
  exito.textContent = '';
  const ok = Object.keys(reglas).map((c) => validar(c)).every(Boolean);
  if (!ok) {
    const primero = $('.invalido');
    if (primero) primero.focus();
    aviso('Revisa los campos marcados');
    return;
  }
  btnEnviar.disabled = true;
  btnEnviar.textContent = 'enviando…';
  setTimeout(() => {
    form.reset();
    try { localStorage.removeItem(CLAVE); } catch {}
    actContador();
    syncChips();
    btnEnviar.disabled = false;
    btnEnviar.textContent = 'continuar';
    exito.textContent = '¡Gracias! Recibimos tu mensaje y te responderemos pronto.';
    aviso('Mensaje enviado');
  }, 1200);
});

// Recuperar borrador al abrir la página
cargar();
nombreInput.value = nombreInput.value
  .replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, '')
  .replace(/\s{2,}/g, ' ')
  .trim();
actContador();
syncChips();

// ===== CONTROLADOR DE DIALOGS (BOOTSTRAP 6.0 / NATIVO) =====
$$('[data-bs-toggle="dialog"]').forEach((boton) => {
  boton.addEventListener('click', () => {
    const selector = boton.getAttribute('data-bs-target');
    const dialog = selector ? $(selector) : null;
    if (dialog && typeof dialog.showModal === 'function' && !dialog.open) {
      try { dialog.showModal(); } catch {}
    }
  });
});

$$('[data-bs-dismiss="dialog"]').forEach((boton) => {
  boton.addEventListener('click', () => {
    const dialog = boton.closest('dialog');
    if (dialog && dialog.open) {
      dialog.close();
    }
  });
});

// Cerrar al hacer clic fuera del cuadro (en el fondo oscuro)
$$('dialog.dialog').forEach((dialog) => {
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
});

// ===== ENVÍO DEL FORMULARIO DEL LIBRO DE RECLAMACIONES =====
const formReclamaciones = $('#formReclamaciones');
const dialogReclamaciones = $('#dialogReclamaciones');

if (formReclamaciones) {
  formReclamaciones.addEventListener('submit', (e) => {
    e.preventDefault();

    formReclamaciones.reset();

    if (dialogReclamaciones && dialogReclamaciones.open) {
      dialogReclamaciones.close();
    }

    alert(
      'Tu reclamo ha sido registrado.\n\n' +
      'Lamentamos profundamente lo sucedido. Aquí en Nativa Perú Eco Tours nos preocupamos por la comodidad y el bienestar de nuestros clientes; nos pondremos en contacto con usted muy pronto para brindarle una solución a su problema.\n\n' +
      'Atentamente,\n' +
      '- Nativa Perú Eco Tours'
    );
  });
}