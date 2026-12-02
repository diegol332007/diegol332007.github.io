// ==========================================
// BASE DE DATOS DE DESTINOS OFICIALES (SERNANP)
// ==========================================
const destinations = [
  // --- FILA 1 (Tarjetas 1, 2 y 3) ---
  {
    id: "pacaya-samiria",
    name: "Reserva Nacional Pacaya Samiria",
    category: "Reserva Nacional",
    region: "Selva",
    department: "Loreto",
    price: 110,
    gallery: [
      "pacaya.jpg",
      "pacaya2.jpg",
      "pacaya3.jpg"
    ],
    shortDesc: "Conocida como la 'Selva de los Espejos', es la segunda área natural protegida más grande del Perú.",
    description: "Pacaya Samiria alberga impresionantes bosques tropicales inundables. Es un santuario fundamental para la conservación de especies acuáticas de la Amazonía peruana.",
    biodiversity: "Delfín rosado, charapa, manatí amazónico, guacamayos y el pez paiche.",
    bestSeason: "Mayo a Octubre (época de vaciante, ideal para caminatas y avistamiento)."
  },
  {
    id: "huascaran",
    name: "Parque Nacional Huascarán",
    category: "Parque Nacional",
    region: "Sierra",
    department: "Áncash",
    price: 85,
    gallery: [
      "huascarán.jpg",
      "huascarán2.jpg",
      "huascarán3.jpg"
    ],
    shortDesc: "Protege la cordillera tropical más alta del mundo y nevados majestuosos como el Huascarán.",
    description: "Patrimonio Natural de la Humanidad por la UNESCO. Conserva glaciares, lagunas turquesas como Llanganuco y una rica flora altoandina.",
    biodiversity: "Puya Raimondi, cóndor andino, oso de anteojos y taruca.",
    bestSeason: "Mayo a Septiembre (temporada seca, ideal para trekking y montañismo)."
  },
  {
    id: "paracas",
    name: "Reserva Nacional de Paracas",
    category: "Reserva Nacional",
    region: "Costa",
    department: "Ica",
    price: 55,
    gallery: [
      "paracas.jpg",
      "paracas2.jpg",
      "paracas3.jpg"
    ],
    shortDesc: "Única área protegida del Perú que resguarda ecosistemas marinos y desérticos.",
    description: "Ubicada en la costa desértica de Ica, es un refugio vital para aves migratorias y fauna marina influenciada por la Corriente de Humboldt.",
    biodiversity: "Lobo marino, pingüino de Humboldt, flamenco (parihuana) y zarcillo.",
    bestSeason: "Diciembre a Abril (clima cálido y mar calmo)."
  },

  // --- FILA 2 (Tarjetas 4, 5 y 6) ---
  {
    id: "manu",
    name: "Parque Nacional del Manu",
    category: "Parque Nacional",
    region: "Selva",
    department: "Madre de Dios / Cusco",
    price: 130,
    gallery: [
      "manu.jpg",
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800"
    ],
    shortDesc: "Uno de los lugares con mayor biodiversidad del planeta, desde los Andes hasta la Amazonía.",
    description: "Reserva de la Biósfera que protege ecosistemas completos que van desde los 4,000 m s. n. m. hasta la llanura amazónica.",
    biodiversity: "Jaguar, gallito de las rocas, lobo de río, monochoro y más de 1,000 especies de aves.",
    bestSeason: "Mayo a Octubre (temporada de menores lluvias)."
  },
  {
    id: "tambopata",
    name: "Reserva Nacional Tambopata",
    category: "Reserva Nacional",
    region: "Selva",
    department: "Madre de Dios",
    price: 95,
    gallery: [
      "tambopata.jpg",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800",
      "https://images.unsplash.com/photo-1552728089-57bdde30beb3?q=80&w=800"
    ],
    shortDesc: "Famosa por sus colpas de guacamayos y el icónico Lago Sandoval.",
    description: "Proporciona protección a la biodiversidad de la selva húmeda sub-tropical y promueve el turismo ecológico de bajo impacto.",
    biodiversity: "Guacamayos, caimán negro, tapir (sachavaca) y nutrias gigantes.",
    bestSeason: "Abril a Noviembre."
  },
  {
    id: "machupicchu",
    name: "Santuario Histórico de Machupicchu",
    category: "Santuario Histórico",
    region: "Sierra",
    department: "Cusco",
    price: 150,
    gallery: [
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=800",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800"
    ],
    shortDesc: "Combinación única de patrimonio arqueológico Inca y deslumbrante red de neblina.",
    description: "Más allá de la llaqta inca, resguarda un ecosistema de ceja de selva con hábitats de orquídeas y especies vulnerables.",
    biodiversity: "Oso de anteojos, más de 300 especies de orquídeas y el venado enano.",
    bestSeason: "Abril a Octubre (temporada seca)."
  },

  // --- FILA 3 (Tarjeta 7 + 2 destinos de ecoturismo: Río Amazonas y Catarata de Gocta) ---
  {
    id: "manglares-tumbes",
    name: "Santuario Nacional Los Manglares de Tumbes",
    category: "Santuario Nacional",
    region: "Costa",
    department: "Tumbes",
    price: 50,
    gallery: [
      "manglares.jpg",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800"
    ],
    shortDesc: "Ecosistema boscoso único en la desembocadura del río Tumbes.",
    description: "Protege la mayor extensión de manglares en el Perú, un hábitat crucial para invertebrados marinos y aves pesqueras.",
    biodiversity: "Concha negra, cangrejo del manglar, cocodrilo de Tumbes y garzas.",
    bestSeason: "Mayo a Diciembre."
  },
  {
    id: "rio-amazonas",
    name: "Río Amazonas",
    category: "Destinos de Ecoturismo",
    region: "Selva",
    department: "Loreto",
    price: 85,
    gallery: [
      "../rioamazonas.jpg",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800"
    ],
    shortDesc: "El río más caudaloso del mundo, rodeado de selva virgen, comunidades nativas y fauna exótica.",
    description: "Navegar por el río Amazonas en Iquitos permite explorar cochas, bosques inundables y convivir con comunidades ribereñas comprometidas con la conservación.",
    biodiversity: "Delfín rosado y gris, victoria regia, perezosos, tucanes y monos fraile.",
    bestSeason: "Junio a Noviembre (época de menor lluvia y playas fluviales)."
  },
  {
    id: "catarata-gocta",
    name: "Catarata de Gocta",
    category: "Destinos de Ecoturismo",
    region: "Selva",
    department: "Amazonas",
    price: 65,
    gallery: [
      "gocta.jpg",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800",
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=800"
    ],
    shortDesc: "Imponente caída de agua de 771 metros en medio de un bosque nuboso lleno de orquídeas.",
    description: "Ubicada en Chachapoyas, es gestionada junto a las comunidades locales de Cocachimba y San Pablo bajo un modelo ejemplar de ecoturismo sostenible.",
    biodiversity: "Gallito de las rocas, mono choro de cola amarilla, colibrí cola de espátula y bromelias.",
    bestSeason: "Mayo a Octubre (caminatas con cielo despejado)."
  },

  // --- FILA 4 COMPLETA (3 destinos de ecoturismo: Laguna Humantay, Cañón del Colca y Lomas de Lachay) ---
  {
    id: "laguna-humantay",
    name: "Laguna Humantay",
    category: "Destinos de Ecoturismo",
    region: "Sierra",
    department: "Cusco",
    price: 75,
    gallery: [
      "huamantay.jpg",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800"
    ],
    shortDesc: "Joya turquesa alimentada por los glaciares del nevado Humantay en la cordillera Vilcabamba.",
    description: "Un santuario natural de alta montaña donde el deshielo glaciar crea un intenso color turquesa rodeado de apus sagrados y senderos ecológicos.",
    biodiversity: "Cóndor andino, vizcacha, huallata (ganso andino) y queñuales.",
    bestSeason: "Abril a Octubre (temporada seca con aguas más cristalinas)."
  },
  {
    id: "canon-colca",
    name: "Cañón del Colca",
    category: "Destinos de Ecoturismo",
    region: "Sierra",
    department: "Arequipa",
    price: 80,
    gallery: [
      "colca.jpg",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800"
    ],
    shortDesc: "Uno de los cañones más profundos del planeta, hogar del majestuoso cóndor andino.",
    description: "Combina paisajes volcánicos, andenería preincaica viva y rutas de senderismo sostenible que impulsan el turismo rural comunitario en el valle.",
    biodiversity: "Cóndor andino, vicuña, alpaca, flamenco andino y cactus gigantes.",
    bestSeason: "Abril a Noviembre."
  },
  {
    id: "lomas-lachay",
    name: "Lomas de Lachay",
    category: "Destinos de Ecoturismo",
    region: "Costa",
    department: "Lima",
    price: 35,
    gallery: [
      "lachay.jpg",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800"
    ],
    shortDesc: "Oasis de neblina costera que transforma el desierto en un manto verde lleno de vida.",
    description: "Ecosistema único en la costa peruana alimentado por las neblinas invernales del océano Pacífico, ideal para caminatas interpretativas y observación de aves.",
    biodiversity: "Zorro costeño, turtupilín, aguilucho grande, tara y flor de Amancaes.",
    bestSeason: "Julio a Octubre (época húmeda cuando reverdecen las lomas)."
  }
];

// ==========================================
// COLORES POR REGIÓN NATURAL (COSTA, SIERRA, SELVA)
// ==========================================
function getRegionBadgeStyle(region) {
  switch (region) {
    case "Costa":
      return "bg-sky-500 text-white border border-sky-300/70";
    case "Sierra":
      return "bg-[#E07A5F] text-white border border-[#F2A68D]/70";
    case "Selva":
      return "bg-[#2E7D32] text-white border border-emerald-400/60";
    default:
      return "bg-slate-900/80 text-white";
  }
}

function getRegionDotColor(region) {
  switch (region) {
    case "Costa":
      return "bg-sky-400 shadow-[0_0_8px_#38bdf8]";
    case "Sierra":
      return "bg-[#F4A261] shadow-[0_0_8px_#f4a261]";
    case "Selva":
      return "bg-emerald-400 shadow-[0_0_8px_#34d399]";
    default:
      return "bg-amber-300";
  }
}

// ==========================================
// REFERENCIAS Y GARANTÍA DE DOM PARA EL CARRUSEL
// ==========================================
const grid = document.getElementById('destinationsGrid');
const searchInput = document.getElementById('searchInput');
const regionFilter = document.getElementById('regionFilter');
const categoryFilter = document.getElementById('categoryFilter');
const noResults = document.getElementById('noResults');
const modal = document.getElementById('modal');

let carouselSection = null;
let carouselWrapper = null;
let carouselTrack = null;
let carouselProgressBar = null;
let carouselCounter = null;
let btnViewCarousel = null;
let btnViewGrid = null;

let currentViewMode = 'carousel'; // 'carousel' o 'grid'
let currentFilteredItems = [...destinations];
let currentModalImages = [];
let currentModalIndex = 0;
let selectedDestination = null;

// Variables de control del Drag-to-Scroll y Wheel Scroll
let isMouseDown = false;
let hasDragged = false;
let dragStartX = 0;
let dragStartScrollLeft = 0;
let dragVelocity = 0;
let lastDragX = 0;
let inertiaFrameId = null;
let targetWheelScrollLeft = null;
let wheelFrameId = null;

// Inyecta automáticamente los estilos y nodos del carrusel si no están en el HTML
function ensureCarouselDOM() {
  // 1. Estilos CSS del carrusel
  if (!document.getElementById('nativa-carousel-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'nativa-carousel-styles';
    styleEl.textContent = `
      .carousel-track {
        display: flex;
        gap: 24px;
        overflow-x: auto;
        padding: 14px 6px 22px 6px;
        scrollbar-width: none;
        -ms-overflow-style: none;
        cursor: grab;
        user-select: none;
      }
      .carousel-track::-webkit-scrollbar {
        display: none;
      }
      .carousel-track.is-dragging {
        cursor: grabbing;
      }
      .slider-card {
        flex: 0 0 85%;
      }
      @media (min-width: 768px) {
        .slider-card {
          flex: 0 0 calc((100% - 48px) / 2.25);
        }
      }
      @media (min-width: 1024px) {
        .slider-card {
          flex: 0 0 calc((100% - 72px) / 3.35);
        }
      }
      .carousel-edge-fade {
        -webkit-mask-image: linear-gradient(to right, #000 0%, #000 94%, transparent 100%);
        mask-image: linear-gradient(to right, #000 0%, #000 94%, transparent 100%);
        transition: mask-image 0.25s ease;
      }
      .carousel-edge-fade.fade-both {
        -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 3.5%, #000 94%, transparent 100%);
        mask-image: linear-gradient(to right, transparent 0%, #000 3.5%, #000 94%, transparent 100%);
      }
      .carousel-edge-fade.fade-left-only {
        -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 3.5%, #000 100%);
        mask-image: linear-gradient(to right, transparent 0%, #000 3.5%, #000 100%);
      }
      .carousel-edge-fade.fade-none {
        -webkit-mask-image: none;
        mask-image: none;
      }
    `;
    document.head.appendChild(styleEl);
  }

  // 2. Selector Carrusel / Cuadrícula en la barra de filtros
  if (!document.getElementById('btnViewCarousel') && searchInput) {
    const filterGrid = searchInput.closest('.grid');
    if (filterGrid) {
      filterGrid.className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto] gap-4 items-center";
      const switcher = document.createElement('div');
      switcher.id = 'viewSwitcherGroup';
      switcher.className = "inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 justify-self-start lg:justify-self-end";
      switcher.setAttribute('role', 'group');
      switcher.setAttribute('aria-label', 'Modo de visualización');
      switcher.innerHTML = `
        <button type="button" id="btnViewCarousel"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 bg-[#1B4D24] text-white shadow-sm cursor-pointer">
          <i data-lucide="gallery-horizontal" class="w-4 h-4 text-[#F5D77F]"></i>
          <span>Carrusel</span>
        </button>
        <button type="button" id="btnViewGrid"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 text-slate-600 hover:text-slate-900 cursor-pointer">
          <i data-lucide="layout-grid" class="w-4 h-4"></i>
          <span>Cuadrícula</span>
        </button>
      `;
      filterGrid.appendChild(switcher);
    }
  }

  // 3. Contenedor del Horizontal Card Slider encima de #destinationsGrid
  if (!document.getElementById('carouselSection') && grid && grid.parentNode) {
    const mainEl = document.querySelector('main');
    if (mainEl && mainEl.classList.contains('max-w-6xl')) {
      mainEl.classList.remove('max-w-6xl');
      mainEl.classList.add('max-w-7xl');
    }

    const sec = document.createElement('div');
    sec.id = 'carouselSection';
    sec.className = 'space-y-2';
    sec.innerHTML = `
      <div class="flex items-center justify-between px-1 text-xs text-slate-500">
        <span class="inline-flex items-center gap-1.5 font-medium">
          <i data-lucide="mouse" class="w-3.5 h-3.5 text-[#1B4D24]"></i>
          Usa la rueda del ratón o mantén clic y arrastra para explorar
        </span>
        <span id="carouselCounter" class="font-bold text-[#1B4D24]">12 destinos disponibles</span>
      </div>
      <div id="carouselWrapper" class="carousel-edge-fade relative">
        <div id="destinationsCarousel" class="carousel-track"></div>
      </div>
      <div class="pt-1 pb-2 flex flex-col items-center">
        <div class="w-full max-w-md h-1.5 bg-[#E5DFD3] rounded-full overflow-hidden shadow-inner">
          <div id="carouselProgressBar"
               class="h-full w-1/4 bg-gradient-to-r from-[#1B4D24] via-[#2E7D32] to-[#C49A2B] rounded-full transition-[width] duration-150 ease-out">
          </div>
        </div>
      </div>
    `;
    grid.parentNode.insertBefore(sec, grid);
  }

  // Asignar referencias definitivas
  carouselSection = document.getElementById('carouselSection');
  carouselWrapper = document.getElementById('carouselWrapper');
  carouselTrack = document.getElementById('destinationsCarousel');
  carouselProgressBar = document.getElementById('carouselProgressBar');
  carouselCounter = document.getElementById('carouselCounter');
  btnViewCarousel = document.getElementById('btnViewCarousel');
  btnViewGrid = document.getElementById('btnViewGrid');

  if (btnViewCarousel) {
    btnViewCarousel.onclick = () => setViewMode('carousel');
  }
  if (btnViewGrid) {
    btnViewGrid.onclick = () => setViewMode('grid');
  }
}

// ==========================================
// CAMBIO ENTRE VISTA CARRUSEL Y VISTA CUADRÍCULA
// ==========================================
function setViewMode(mode) {
  currentViewMode = mode;

  if (mode === 'carousel') {
    if (btnViewCarousel) {
      btnViewCarousel.className = "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 bg-[#1B4D24] text-white shadow-sm cursor-pointer";
      const icon = btnViewCarousel.querySelector('svg');
      if (icon) icon.classList.add('text-[#F5D77F]');
    }
    if (btnViewGrid) {
      btnViewGrid.className = "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 text-slate-600 hover:text-slate-900 cursor-pointer";
      const icon = btnViewGrid.querySelector('svg');
      if (icon) icon.classList.remove('text-[#F5D77F]');
    }
  } else {
    if (btnViewGrid) {
      btnViewGrid.className = "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 bg-[#1B4D24] text-white shadow-sm cursor-pointer";
      const icon = btnViewGrid.querySelector('svg');
      if (icon) icon.classList.add('text-[#F5D77F]');
    }
    if (btnViewCarousel) {
      btnViewCarousel.className = "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 text-slate-600 hover:text-slate-900 cursor-pointer";
      const icon = btnViewCarousel.querySelector('svg');
      if (icon) icon.classList.remove('text-[#F5D77F]');
    }
  }

  renderDestinations(currentFilteredItems);
}

window.setViewMode = setViewMode;

// ==========================================
// RENDERIZADO DINÁMICO (CARRUSEL GLASSMORPHISM Y CUADRÍCULA)
// ==========================================
function renderDestinations(items) {
  currentFilteredItems = items;

  if (items.length === 0) {
    if (noResults) noResults.classList.remove('hidden');
    if (carouselSection) carouselSection.classList.add('hidden');
    if (grid) {
      grid.classList.add('hidden');
      grid.classList.remove('grid');
    }
    return;
  } else if (noResults) {
    noResults.classList.add('hidden');
  }

  if (currentViewMode === 'carousel' && carouselTrack) {
    if (grid) {
      grid.classList.add('hidden');
      grid.classList.remove('grid');
    }
    if (carouselSection) {
      carouselSection.classList.remove('hidden');
    }
    renderCarouselCards(items);
  } else {
    if (carouselSection) {
      carouselSection.classList.add('hidden');
    }
    if (grid) {
      grid.classList.remove('hidden');
      grid.classList.add('grid');
    }
    renderGridCards(items);
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

// 1. Tarjetas del Horizontal Card Slider (Imagen de fondo + Glassmorphism + Hover Reveal)
function renderCarouselCards(items) {
  if (!carouselTrack) return;
  carouselTrack.innerHTML = '';

  if (carouselCounter) {
    carouselCounter.innerText = `${items.length} ${items.length === 1 ? 'destino disponible' : 'destinos disponibles'}`;
  }

  items.forEach(item => {
    const coverImage = (item.gallery && item.gallery.length > 0) ? item.gallery[0] : item.image;
    const dotColor = getRegionDotColor(item.region);

    const card = document.createElement('article');
    card.className = "slider-card group relative h-[430px] rounded-2xl overflow-hidden border border-white/25 hover:border-[#C49A2B] shadow-[0_12px_28px_rgba(0,0,0,0.18)] hover:shadow-[0_22px_42px_rgba(6,46,27,0.38)] hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col justify-between p-6 cursor-pointer select-none";

    // Evita abrir el modal si el usuario acaba de arrastrar el carrusel
    card.addEventListener('click', (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      openModal(item);
    });

    card.innerHTML = `
      <!-- Imagen de fondo con zoom suave en hover -->
      <img src="${coverImage}" alt="${item.name}" draggable="false"
           class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 pointer-events-none">

      <!-- Degradado oscuro elegante -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 group-hover:via-black/55 transition-colors duration-300 pointer-events-none"></div>

      <!-- Fila superior: Etiqueta tipo píldora (Glassmorphism) + Precio -->
      <div class="relative z-10 flex items-center justify-between gap-2 pointer-events-none">
        <span class="inline-flex items-center gap-2 backdrop-blur-md bg-white/15 border border-white/30 text-white text-[11px] font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
          <span class="w-2 h-2 rounded-full ${dotColor}"></span>
          ${item.region}
        </span>

        <span class="backdrop-blur-md bg-black/40 border border-[#C49A2B]/65 text-[#F5D77F] text-sm font-black px-3.5 py-1 rounded-full shadow-lg" style="font-family: 'Cinzel', serif;">
          S/ ${item.price}
        </span>
      </div>

      <!-- Fila inferior: Categoría, Título, Descripción corta y Botón oculto revelado en hover -->
      <div class="relative z-10 mt-auto pointer-events-none">
        <span class="text-[11px] font-bold text-[#F5D77F] uppercase tracking-widest drop-shadow-sm">
          ${item.category}
        </span>
        <h3 class="text-xl font-extrabold text-white mt-1 leading-snug drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
          ${item.name}
        </h3>
        <p class="text-xs text-emerald-200/95 flex items-center gap-1.5 mt-1 font-medium">
          <i data-lucide="map-pin" class="w-3.5 h-3.5 text-[#F5D77F] shrink-0"></i> ${item.department}
        </p>
        <p class="text-xs text-slate-200/90 mt-2.5 line-clamp-2 leading-relaxed">
          ${item.shortDesc}
        </p>

        <!-- Botón de acción oculto que se revela suavemente al pasar el ratón -->
        <div class="max-h-0 opacity-0 overflow-hidden translate-y-3 group-hover:max-h-16 group-hover:opacity-100 group-hover:translate-y-0 group-hover:mt-4 transition-all duration-300 ease-out">
          <span class="w-full inline-flex items-center justify-center gap-2 bg-[#C49A2B] text-slate-950 font-extrabold text-sm py-2.5 px-4 rounded-xl shadow-[0_6px_18px_rgba(196,154,43,0.45)]">
            <span>Explorar destino</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </span>
        </div>
      </div>
    `;

    carouselTrack.appendChild(card);
  });

  carouselTrack.scrollLeft = 0;
  targetWheelScrollLeft = null;
  requestAnimationFrame(updateCarouselUI);
}

// 2. Tarjetas de la Vista Cuadrícula tradicional
function renderGridCards(items) {
  if (!grid) return;
  grid.innerHTML = '';

  items.forEach(item => {
    const regionStyle = getRegionBadgeStyle(item.region);
    const coverImage = (item.gallery && item.gallery.length > 0) ? item.gallery[0] : item.image;

    const card = document.createElement('article');
    card.className = "group bg-white rounded-2xl overflow-hidden border-2 border-[#C49A2B]/80 shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_32px_rgba(196,154,43,0.24)] hover:border-[#C49A2B] hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer";
    card.onclick = () => openModal(item);

    card.innerHTML = `
      <div class="relative h-48 overflow-hidden">
        <img src="${coverImage}" alt="${item.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
        <span class="absolute top-3 left-3 ${regionStyle} backdrop-blur-md text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
          ${item.region}
        </span>
      </div>
      <div class="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div>
          <span class="text-xs font-bold text-[#C49A2B] uppercase tracking-wider">${item.category}</span>
          <h3 class="text-lg font-extrabold text-slate-800 mt-1 leading-snug">${item.name}</h3>
          <p class="text-xs text-slate-500 flex items-center gap-1.5 mt-1.5 font-medium">
            <i data-lucide="map-pin" class="w-4 h-4 text-[#C49A2B] shrink-0"></i> ${item.department}
          </p>
          <p class="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">${item.shortDesc}</p>
        </div>
        <div class="pt-4 border-t border-[#E5DFD3] flex items-center justify-between gap-2">
          <span class="inline-flex items-center gap-2 text-base font-bold text-[#1B4D24] bg-[#FAF7F2] group-hover:bg-[#1B4D24] group-hover:text-white px-4 py-2 rounded-xl transition-colors duration-200">
            Ver detalle <i data-lucide="chevron-right" class="w-5 h-5"></i>
          </span>
          <div class="text-right leading-none">
            <span class="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Boleto</span>
            <span class="text-2xl font-black text-[#C49A2B] tracking-tight drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)]" style="font-family: 'Cinzel', serif;">
              S/ ${item.price}
            </span>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ==========================================
// LÓGICA DEL CARRUSEL: WHEEL SCROLL, DRAG-TO-SCROLL, EDGE FADE Y PROGRESO
// ==========================================
function updateCarouselUI() {
  if (!carouselTrack || !carouselProgressBar || !carouselWrapper) return;

  const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth;

  if (maxScroll <= 2) {
    carouselProgressBar.style.width = '100%';
    carouselWrapper.classList.remove('fade-both', 'fade-left-only');
    carouselWrapper.classList.add('fade-none');
    return;
  }

  carouselWrapper.classList.remove('fade-none');

  const currentScroll = carouselTrack.scrollLeft;
  const ratio = Math.min(1, Math.max(0, currentScroll / maxScroll));

  // Barra de progreso inferior mínima (de 25% inicial hasta 100% al final)
  const minPercent = 25;
  const progressPercent = minPercent + ratio * (100 - minPercent);
  carouselProgressBar.style.width = `${progressPercent}%`;

  // Difuminado suave dinámico en los bordes izquierdo y derecho
  const atStart = currentScroll <= 6;
  const atEnd = currentScroll >= maxScroll - 6;

  carouselWrapper.classList.remove('fade-both', 'fade-left-only');
  if (!atStart && !atEnd) {
    carouselWrapper.classList.add('fade-both');
  } else if (atEnd) {
    carouselWrapper.classList.add('fade-left-only');
  }
}

function initHorizontalSlider() {
  if (!carouselTrack) return;

  // 1. WHEEL SCROLL: Convierte el giro vertical de la rueda del ratón en desplazamiento horizontal fluido
  carouselTrack.addEventListener('wheel', (e) => {
    const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth;
    if (maxScroll <= 0) return;

    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (delta === 0) return;

    const atStart = carouselTrack.scrollLeft <= 0 && delta < 0;
    const atEnd = Math.ceil(carouselTrack.scrollLeft) >= maxScroll && delta > 0;

    if (atStart || atEnd) {
      targetWheelScrollLeft = null;
      return;
    }

    e.preventDefault();

    if (inertiaFrameId) {
      cancelAnimationFrame(inertiaFrameId);
      inertiaFrameId = null;
    }

    if (targetWheelScrollLeft === null) {
      targetWheelScrollLeft = carouselTrack.scrollLeft;
    }

    targetWheelScrollLeft = Math.max(0, Math.min(maxScroll, targetWheelScrollLeft + delta * 1.15));

    if (!wheelFrameId) {
      const animateWheel = () => {
        if (targetWheelScrollLeft === null) {
          wheelFrameId = null;
          return;
        }
        const diff = targetWheelScrollLeft - carouselTrack.scrollLeft;
        if (Math.abs(diff) < 0.6) {
          carouselTrack.scrollLeft = targetWheelScrollLeft;
          targetWheelScrollLeft = null;
          wheelFrameId = null;
          updateCarouselUI();
          return;
        }
        carouselTrack.scrollLeft += diff * 0.18;
        updateCarouselUI();
        wheelFrameId = requestAnimationFrame(animateWheel);
      };
      wheelFrameId = requestAnimationFrame(animateWheel);
    }
  }, { passive: false });

  // 2. DRAG-TO-SCROLL: Arrastrar las tarjetas haciendo clic sostenido y moviendo el ratón
  carouselTrack.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;

    if (inertiaFrameId) {
      cancelAnimationFrame(inertiaFrameId);
      inertiaFrameId = null;
    }
    targetWheelScrollLeft = null;

    isMouseDown = true;
    hasDragged = false;
    dragStartX = e.pageX;
    lastDragX = e.pageX;
    dragVelocity = 0;
    dragStartScrollLeft = carouselTrack.scrollLeft;
    carouselTrack.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isMouseDown) return;

    const dx = e.pageX - dragStartX;
    if (Math.abs(dx) > 6) {
      hasDragged = true;
    }

    if (hasDragged) {
      e.preventDefault();
      dragVelocity = e.pageX - lastDragX;
      lastDragX = e.pageX;
      carouselTrack.scrollLeft = dragStartScrollLeft - dx * 1.25;
      updateCarouselUI();
    }
  });

  window.addEventListener('mouseup', () => {
    if (!isMouseDown) return;
    isMouseDown = false;
    carouselTrack.classList.remove('is-dragging');

    if (hasDragged && Math.abs(dragVelocity) > 1.5) {
      let velocity = dragVelocity * 1.1;
      const applyInertia = () => {
        velocity *= 0.92;
        if (Math.abs(velocity) < 0.5) {
          inertiaFrameId = null;
          return;
        }
        carouselTrack.scrollLeft -= velocity;
        updateCarouselUI();
        inertiaFrameId = requestAnimationFrame(applyInertia);
      };
      inertiaFrameId = requestAnimationFrame(applyInertia);
    }

    setTimeout(() => {
      hasDragged = false;
    }, 30);
  });

  carouselTrack.addEventListener('dragstart', (e) => e.preventDefault());
  carouselTrack.addEventListener('scroll', updateCarouselUI, { passive: true });
  window.addEventListener('resize', updateCarouselUI);
}

// ==========================================
// FILTRADO EN TIEMPO REAL
// ==========================================
function filterDestinations() {
  const search = searchInput.value.toLowerCase().trim();
  const selectedRegion = regionFilter.value;
  const selectedCategory = categoryFilter.value;

  const filtered = destinations.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search) || 
                          item.department.toLowerCase().includes(search) ||
                          item.biodiversity.toLowerCase().includes(search);

    const matchesRegion = selectedRegion === 'todos' || item.region === selectedRegion;
    const matchesCategory = selectedCategory === 'todas' || item.category === selectedCategory;

    return matchesSearch && matchesRegion && matchesCategory;
  });

  renderDestinations(filtered);
}

// ==========================================
// CARRUSEL Y CONTROL DEL MODAL
// ==========================================
function renderModalCarousel(animate = false) {
  const modalImg = document.getElementById('modalImg');
  const dotsContainer = document.getElementById('modalDots');

  if (modalImg) {
    if (animate) {
      modalImg.classList.add('opacity-40');
      setTimeout(() => {
        modalImg.src = currentModalImages[currentModalIndex];
        modalImg.classList.remove('opacity-40');
      }, 120);
    } else {
      modalImg.src = currentModalImages[currentModalIndex];
    }
  }

  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    currentModalImages.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Imagen ${idx + 1}`);
      dot.onclick = (e) => {
        e.stopPropagation();
        currentModalIndex = idx;
        renderModalCarousel(true);
      };

      if (idx === currentModalIndex) {
        dot.className = "w-3 h-3 rounded-full bg-[#C49A2B] ring-2 ring-white scale-110 transition-all duration-200 cursor-pointer";
      } else {
        dot.className = "w-2.5 h-2.5 rounded-full bg-white/60 hover:bg-white transition-all duration-200 cursor-pointer";
      }

      dotsContainer.appendChild(dot);
    });
  }
}

function prevModalImage(event) {
  if (event) event.stopPropagation();
  if (currentModalImages.length <= 1) return;
  currentModalIndex = (currentModalIndex - 1 + currentModalImages.length) % currentModalImages.length;
  renderModalCarousel(true);
}

function nextModalImage(event) {
  if (event) event.stopPropagation();
  if (currentModalImages.length <= 1) return;
  currentModalIndex = (currentModalIndex + 1) % currentModalImages.length;
  renderModalCarousel(true);
}

function openModal(item) {
  selectedDestination = item;
  currentModalImages = (item.gallery && item.gallery.length > 0) ? item.gallery : [item.image];
  currentModalIndex = 0;

  document.getElementById('modalCategory').innerText = item.category;
  document.getElementById('modalTitle').innerText = item.name;
  document.getElementById('modalLocation').querySelector('span').innerText = `${item.department} (${item.region})`;
  document.getElementById('modalDescription').innerText = item.description;
  document.getElementById('modalBiodiversity').innerText = item.biodiversity;
  document.getElementById('modalSeason').innerText = item.bestSeason;

  const modalPriceEl = document.getElementById('modalPrice');
  if (modalPriceEl) {
    modalPriceEl.innerText = `S/ ${item.price}`;
  }

  renderModalCarousel(false);

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';

  if (window.lucide) {
    lucide.createIcons();
  }
}

function closeModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = 'auto';
}

// ==========================================================================
// SISTEMA DE RESERVA NATIVO EN JAVASCRIPT (7 FASES)
// ==========================================================================
let datosReserva = {};

function esSoloLetras(texto) {
  const limpio = texto.trim();
  return limpio.length >= 2 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]+(?:\s+[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]+)*$/.test(limpio);
}

function fase1ConfirmarReserva() {
  if (!selectedDestination) return;

  const deseaContinuar = confirm(
    `¿Estás seguro de continuar con el proceso de reserva?\n\n` +
    `Destino: ${selectedDestination.name}\n` +
    `Precio por boleto (Adulto): S/ ${selectedDestination.price}.00\n\n` +
    `• Presiona "Aceptar" para continuar.\n` +
    `• Presiona "Cancelar" para volver.`
  );

  if (deseaContinuar) {
    datosReserva = {
      destino: selectedDestination,
      nombres: "",
      apellidos: "",
      correo: "",
      dni: "",
      celular: "",
      cantidad: "",
      tiposPasajeros: []
    };
    fase2PreparandoReserva();
  }
}

function fase2PreparandoReserva() {
  const btn = document.getElementById('btnReservarTour');
  const contenidoOriginal = btn ? btn.innerHTML : '';

  if (btn) {
    btn.disabled = true;
    btn.classList.add('opacity-80', 'cursor-wait');
    btn.innerHTML = `<span>⏳ Preparando tu reserva...</span>`;
  }

  setTimeout(() => {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('opacity-80', 'cursor-wait');
      btn.innerHTML = contenidoOriginal;
    }
    setTimeout(() => {
      paso3_1_Nombres();
    }, 50);
  }, 3000);
}

function paso3_1_Nombres() {
  const advertencia = "ADVERTENCIA: Ingrese datos verídicos y reales para su boleto oficial.\n\n";

  while (true) {
    const entrada = prompt(
      `LLENE SUS DATOS (1/3)\n` +
      advertencia +
      `Ingrese sus NOMBRES completos (solo letras):\n` +
      `(Presiona "Cancelar" para cancelar la reserva)`,
      datosReserva.nombres || ""
    );

    if (entrada === null) {
      alert("Has cancelado el proceso de reserva.");
      return;
    }

    if (esSoloLetras(entrada)) {
      datosReserva.nombres = entrada.trim();
      paso3_2_Apellidos();
      return;
    }

    alert("Error: Los nombres solo deben contener letras (no se permiten números ni símbolos).");
  }
}

function paso3_2_Apellidos() {
  const advertencia = "ADVERTENCIA: Ingrese datos verídicos y reales para su boleto oficial.\n\n";

  while (true) {
    const entrada = prompt(
      `LLENE SUS DATOS (2/3)\n` +
      advertencia +
      `Ingrese sus APELLIDOS completos (solo letras):\n` +
      `(Presiona "Cancelar" para regresar a Nombres)`,
      datosReserva.apellidos || ""
    );

    if (entrada === null) {
      paso3_1_Nombres();
      return;
    }

    if (esSoloLetras(entrada)) {
      datosReserva.apellidos = entrada.trim();
      paso3_3_Correo();
      return;
    }

    alert("Error: Los apellidos solo deben contener letras (no se permiten números ni símbolos).");
  }
}

function paso3_3_Correo() {
  const advertencia = "ADVERTENCIA: Ingrese datos verídicos y reales para su boleto oficial.\n\n";

  while (true) {
    const entrada = prompt(
      `LLENE SUS DATOS (3/3)\n` +
      advertencia +
      `Ingrese su CORREO ELECTRÓNICO:\n` +
      `(Presiona "Cancelar" para regresar a Apellidos)`,
      datosReserva.correo || ""
    );

    if (entrada === null) {
      paso3_2_Apellidos();
      return;
    }

    const limpio = entrada.trim();
    if (limpio !== "" && limpio.includes("@") && limpio.includes(".")) {
      datosReserva.correo = limpio;
      paso3_4_VerificarPersonales();
      return;
    }

    alert("Error: Ingrese un correo electrónico válido (ejemplo: usuario@gmail.com).");
  }
}

function paso3_4_VerificarPersonales() {
  const confirmarDatos = confirm(
    `Verifica tus datos personales:\n\n` +
    `• Nombres: ${datosReserva.nombres}\n` +
    `• Apellidos: ${datosReserva.apellidos}\n` +
    `• Correo: ${datosReserva.correo}\n\n` +
    `Presiona "Aceptar" para CONTINUAR.\n` +
    `Presiona "Cancelar" para REGRESAR y corregir.`
  );

  if (!confirmarDatos) {
    paso3_3_Correo();
    return;
  }

  paso4_1_Dni();
}

function paso4_1_Dni() {
  const advertencia = "ADVERTENCIA: Verifique que sus datos sean verídicos y reales.\n\n";

  while (true) {
    const entrada = prompt(
      `DATOS DE CONTACTO Y VIAJE (1/3)\n` +
      advertencia +
      `Ingrese su número de DNI (8 dígitos):\n` +
      `(Presiona "Cancelar" para regresar a Correo electrónico)`,
      datosReserva.dni || ""
    );

    if (entrada === null) {
      paso3_3_Correo();
      return;
    }

    const limpio = entrada.trim();
    if (/^\d{8}$/.test(limpio)) {
      datosReserva.dni = limpio;
      paso4_2_Celular();
      return;
    }

    alert("❌ Error: El DNI debe contener exactamente 8 números.");
  }
}

function paso4_2_Celular() {
  const advertencia = "ADVERTENCIA: Verifique que sus datos sean verídicos y reales.\n\n";

  while (true) {
    const entrada = prompt(
      `DATOS DE CONTACTO Y VIAJE (2/3)\n` +
      advertencia +
      `Ingrese su número de CELULAR (9 dígitos):\n` +
      `(Presiona "Cancelar" para regresar a DNI)`,
      datosReserva.celular || ""
    );

    if (entrada === null) {
      paso4_1_Dni();
      return;
    }

    const limpio = entrada.trim();
    if (/^\d{9}$/.test(limpio)) {
      datosReserva.celular = limpio;
      paso4_3_Cantidad();
      return;
    }

    alert("Error: El número de celular debe contener 9 dígitos.");
  }
}

function paso4_3_Cantidad() {
  while (true) {
    const entrada = prompt(
      `DATOS DE CONTACTO Y VIAJE (3/3)\n` +
      `Ingrese en NÚMEROS la cantidad de personas que viajarán (mínimo 1):\n` +
      `(Presiona "Cancelar" para regresar a Celular)`,
      datosReserva.cantidad ? String(datosReserva.cantidad) : ""
    );

    if (entrada === null) {
      paso4_2_Celular();
      return;
    }

    const limpio = entrada.trim();
    if (/^\d+$/.test(limpio)) {
      const numero = parseInt(limpio, 10);
      if (numero >= 1 && numero <= 30) {
        datosReserva.cantidad = numero;
        paso4_4_Terminos();
        return;
      }
    }

    alert("Error: Ingrese una cantidad válida en números (ejemplo: 1, 2, 3...).");
  }
}

function paso4_4_Terminos() {
  while (true) {
    const aceptaTerminos = confirm(
      `TÉRMINOS Y CONDICIONES\n\n` +
      `[  ] Acepto los Términos y Condiciones de Nativa Perú Eco Tours.\n\n` +
      `• Presiona "Aceptar" para marcar la casilla y CONTINUAR.\n` +
      `• Presiona "Cancelar" si no aceptas o deseas regresar.`
    );

    if (aceptaTerminos) {
      paso4_5_VerificarContacto();
      return;
    }

    alert("Obligatorio: No puedes continuar si no aceptas los Términos y Condiciones.");
    const reintentar = confirm(
      `¿Qué deseas hacer?\n\n` +
      `• Presiona "Aceptar" para volver a revisar los Términos y Condiciones.\n` +
      `• Presiona "Cancelar" para REGRESAR al paso anterior.`
    );

    if (!reintentar) {
      paso4_3_Cantidad();
      return;
    }
  }
}

function paso4_5_VerificarContacto() {
  const confirmarContacto = confirm(
    `Verifica tus datos de contacto:\n\n` +
    `• DNI: ${datosReserva.dni}\n` +
    `• Celular: ${datosReserva.celular}\n` +
    `• Cantidad de viajeros: ${datosReserva.cantidad} persona(s)\n` +
    `• Términos y Condiciones: [✓] Aceptados\n\n` +
    `Presiona "Aceptar" para CONTINUAR.\n` +
    `Presiona "Cancelar" para REGRESAR y corregir.`
  );

  if (!confirmarContacto) {
    paso4_3_Cantidad();
    return;
  }

  datosReserva.tiposPasajeros = datosReserva.tiposPasajeros.slice(0, datosReserva.cantidad);
  paso5_1_SeleccionarPasajero(1);
}

function paso5_1_SeleccionarPasajero(indice) {
  const precioBase = selectedDestination.price;
  const precioMenor = precioBase * 0.5;
  const precioMayor = precioBase * 0.7;

  while (true) {
    const opcion = prompt(
      `SELECCIONE SU TIPO DE PASAJERO (Viajero ${indice} de ${datosReserva.cantidad})\n\n` +
      `Escribe el número de la opción:\n` +
      `1 - Menor de edad (50% dcto. -> S/ ${precioMenor.toFixed(2)})\n` +
      `2 - Adulto (Tarifa normal -> S/ ${precioBase.toFixed(2)})\n` +
      `3 - Adulto mayor +60 años (30% dcto. -> S/ ${precioMayor.toFixed(2)})\n\n` +
      `(Presiona "Cancelar" para regresar)`,
      datosReserva.tiposPasajeros[indice - 1] || ""
    );

    if (opcion === null) {
      if (indice === 1) {
        paso4_3_Cantidad();
      } else {
        paso5_1_SeleccionarPasajero(indice - 1);
      }
      return;
    }

    const sel = opcion.trim();
    if (sel === "1" || sel === "2" || sel === "3") {
      datosReserva.tiposPasajeros[indice - 1] = sel;
      if (indice < datosReserva.cantidad) {
        paso5_1_SeleccionarPasajero(indice + 1);
      } else {
        paso5_2_ConfirmarCalculo();
      }
      return;
    }

    alert("Opción no válida. Escribe 1, 2 o 3 según el tipo de pasajero.");
  }
}

function paso5_2_ConfirmarCalculo() {
  const precioBase = selectedDestination.price;
  const precioMenor = precioBase * 0.5;
  const precioMayor = precioBase * 0.7;

  let totalPagar = 0;
  let countMenor = 0;
  let countAdulto = 0;
  let countMayor = 0;

  for (let i = 0; i < datosReserva.cantidad; i++) {
    const tipo = datosReserva.tiposPasajeros[i];
    if (tipo === "1") {
      totalPagar += precioMenor;
      countMenor++;
    } else if (tipo === "2") {
      totalPagar += precioBase;
      countAdulto++;
    } else if (tipo === "3") {
      totalPagar += precioMayor;
      countMayor++;
    }
  }

  datosReserva.totalPagar = totalPagar;
  datosReserva.countMenor = countMenor;
  datosReserva.countAdulto = countAdulto;
  datosReserva.countMayor = countMayor;

  const confirmarMonto = confirm(
    `CÁLCULO DE BOLETOS\n\n` +
    `La cantidad que pagará es de S/ ${totalPagar.toFixed(2)} soles.\n` +
    `¿Desea continuar con esta operación?\n\n` +
    `• Presiona "Aceptar" para elegir el método de pago.\n` +
    `• Presiona "Cancelar" para REGRESAR a seleccionar los pasajeros.`
  );

  if (!confirmarMonto) {
    paso5_1_SeleccionarPasajero(datosReserva.cantidad);
    return;
  }

  paso6_1_MetodoPago();
}

function paso6_1_MetodoPago() {
  let opcionPrevia = "";
  if (datosReserva.metodoPago === "Yape") opcionPrevia = "1";
  if (datosReserva.metodoPago === "Plin") opcionPrevia = "2";
  if (datosReserva.metodoPago === "Tarjeta") opcionPrevia = "3";

  while (true) {
    const opcion = prompt(
      `SELECCIONE SU MÉTODO DE PAGO\n` +
      `Monto a pagar: S/ ${datosReserva.totalPagar.toFixed(2)} soles\n\n` +
      `Escribe el número de la opción:\n` +
      `1 - Yape\n` +
      `2 - Plin\n` +
      `3 - Tarjeta (Crédito / Débito)\n\n` +
      `(Presiona "Cancelar" para regresar al cálculo)`,
      opcionPrevia
    );

    if (opcion === null) {
      paso5_2_ConfirmarCalculo();
      return;
    }

    const sel = opcion.trim();
    if (sel === "1") {
      datosReserva.metodoPago = "Yape";
      paso6_2_ConfirmarPago();
      return;
    } else if (sel === "2") {
      datosReserva.metodoPago = "Plin";
      paso6_2_ConfirmarPago();
      return;
    } else if (sel === "3") {
      datosReserva.metodoPago = "Tarjeta";
      paso6_2_ConfirmarPago();
      return;
    } else {
      alert("❌ Opción no válida. Escribe 1 para Yape, 2 para Plin o 3 para Tarjeta.");
    }
  }
}

function paso6_2_ConfirmarPago() {
  const metodoElegido = datosReserva.metodoPago;
  let detallePago = "";

  if (metodoElegido === "Yape" || metodoElegido === "Plin") {
    detallePago = `Número oficial ${metodoElegido} Nativa Perú: 987 654 321\n`;
  } else {
    detallePago = `Pasarela segura de pago con Tarjeta\n`;
  }

  const confirmarPago = confirm(
    `CONFIRMAR PAGO CON ${metodoElegido.toUpperCase()}\n\n` +
    detallePago +
    `Total a procesar: S/ ${datosReserva.totalPagar.toFixed(2)} soles\n\n` +
    `• Presiona "Aceptar" para finalizar el pago.\n` +
    `• Presiona "Cancelar" para REGRESAR y cambiar de método.`
  );

  if (!confirmarPago) {
    paso6_1_MetodoPago();
    return;
  }

  fase7ConfirmacionFinal();
}

function fase7ConfirmacionFinal() {
  const numeroAleatorio = Math.floor(1000 + Math.random() * 9000);
  const codigoReserva = `NPE-2026-${numeroAleatorio}`;

  const detalleViajeros = [];
  if (datosReserva.countAdulto > 0) detalleViajeros.push(`${datosReserva.countAdulto} Adulto(s)`);
  if (datosReserva.countMenor > 0) detalleViajeros.push(`${datosReserva.countMenor} Menor(es) de edad`);
  if (datosReserva.countMayor > 0) detalleViajeros.push(`${datosReserva.countMayor} Adulto(s) mayor(es)`);

  alert(
    `¡Felicidades! Tu reserva está confirmada. ¡Gracias por confiar en Nativa Perú Eco Tours!\n\n` +
    `CÓDIGO DE RESERVA: ${codigoReserva}\n` +
    `Guarda este código\n\n` +
    `--- RESUMEN DE TU RESERVA ---\n` +
    `• Destino: ${datosReserva.destino.name}\n` +
    `• Titular: ${datosReserva.nombres} ${datosReserva.apellidos} (DNI: ${datosReserva.dni})\n` +
    `• Pasajeros (${datosReserva.cantidad}): ${detalleViajeros.join(", ")}\n` +
    `• Total pagado: S/ ${datosReserva.totalPagar.toFixed(2)} soles\n` +
    `• Método de pago: ${datosReserva.metodoPago}`
  );

  closeModal();
}

// ==========================================
// EVENT LISTENERS E INICIALIZACIÓN
// ==========================================
const btnReservarTour = document.getElementById('btnReservarTour');
if (btnReservarTour) {
  btnReservarTour.addEventListener('click', (e) => {
    e.stopPropagation();
    fase1ConfirmarReserva();
  });
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (!modal || modal.classList.contains('hidden')) return;
  if (e.key === 'ArrowLeft') prevModalImage();
  if (e.key === 'ArrowRight') nextModalImage();
  if (e.key === 'Escape') closeModal();
});

if (searchInput) searchInput.addEventListener('input', filterDestinations);
if (regionFilter) regionFilter.addEventListener('change', filterDestinations);
if (categoryFilter) categoryFilter.addEventListener('change', filterDestinations);

document.addEventListener('DOMContentLoaded', () => {
  ensureCarouselDOM();
  initHorizontalSlider();
  renderDestinations(destinations);
  if (window.lucide) {
    lucide.createIcons();
  }
});