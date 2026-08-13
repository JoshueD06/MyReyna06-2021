/* =========================================================
   NUESTRO CIELO — Logica principal
   ========================================================= */

/* ---------- Fecha de inicio de la relacion ---------- */
const INICIO_RELACION = new Date(2021, 11, 6, 0, 0, 0); // 6 de diciembre de 2021 (mes 11 = diciembre, 0-index)

/* Que fotos dibuja cada pagina de galeria (para volver a
   generarlas cada vez que se navega sin recargar) */
const CONFIG_GALERIAS = {
  'galeria-1.html': { id: 'galeria-mural',    desde: 1,  hasta: 13, tipo: 'mural'    },
  'galeria-2.html': { id: 'galeria-polaroid', desde: 14, hasta: 26, tipo: 'polaroid' },
  'galeria-3.html': { id: 'galeria-carrete',  desde: 27, hasta: 39, tipo: 'carrete'  },
  'galeria-4.html': { id: 'galeria-nube',     desde: 40, hasta: 52, tipo: 'nube'     },
  'galeria-5.html': { id: 'galeria-mosaico',  desde: 53, hasta: 65, tipo: 'mosaico'  }
};

/* ================= MENU RESPONSIVE ================= */
function iniciarMenu(){
  const boton = document.querySelector('.nav__hamb');
  const lista = document.querySelector('.nav__lista');
  if(!boton || !lista) return;
  boton.addEventListener('click', () => {
    boton.classList.toggle('abierto');
    lista.classList.toggle('abierta');
  });
  lista.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    boton.classList.remove('abierto');
    lista.classList.remove('abierta');
  }));

  const sub = document.querySelector('.submenu-wrap');
  if(sub){
    const disparador = sub.querySelector('.submenu-disparador');
    if(disparador){
      disparador.addEventListener('click', (e) => {
        if(window.innerWidth <= 780){
          e.preventDefault();
          sub.classList.toggle('abierta');
        }
      });
    }
  }
}

/* Marca el link activo del menu segun el archivo actual */
function actualizarNavActiva(nombreArchivo){
  document.querySelectorAll('.nav__lista a, .submenu a').forEach(a => a.classList.remove('activo'));
  document.querySelectorAll(`.nav__lista a[href="${nombreArchivo}"], .submenu a[href="${nombreArchivo}"]`)
    .forEach(a => a.classList.add('activo'));
  if(nombreArchivo.startsWith('galeria')){
    const disparador = document.querySelector('.submenu-disparador');
    if(disparador) disparador.classList.add('activo');
  }
}

/* ================= TEMA CLARO / NOCHE ================= */
function aplicarTema(esNoche){
  const fondo = document.querySelector('.fondo-cielo');
  const nav = document.querySelector('.nav');
  if(fondo){
    fondo.classList.toggle('noche', esNoche);
    fondo.innerHTML = '';
    iniciarFondo();
  }
  if(nav) nav.classList.toggle('nav--noche', esNoche);
}

/* ================= CONTADOR EN VIVO ================= */
let intervaloContador = null;
function iniciarContador(){
  const cont = document.querySelector('[data-contador]');
  if(intervaloContador){ clearInterval(intervaloContador); intervaloContador = null; }
  if(!cont) return;
  const els = {
    d: cont.querySelector('[data-dias]'),
    h: cont.querySelector('[data-horas]'),
    m: cont.querySelector('[data-min]'),
    s: cont.querySelector('[data-seg]')
  };
  function actualizar(){
    const ahora = new Date();
    let diff = Math.floor((ahora - INICIO_RELACION) / 1000);
    const dias = Math.floor(diff / 86400); diff -= dias*86400;
    const horas = Math.floor(diff / 3600); diff -= horas*3600;
    const min = Math.floor(diff / 60); diff -= min*60;
    const seg = diff;
    if(els.d) els.d.textContent = dias.toLocaleString('es-PE');
    if(els.h) els.h.textContent = String(horas).padStart(2,'0');
    if(els.m) els.m.textContent = String(min).padStart(2,'0');
    if(els.s) els.s.textContent = String(seg).padStart(2,'0');
  }
  actualizar();
  intervaloContador = setInterval(actualizar, 1000);
}

/* ================= TEXTOS DE "X AÑOS Y X MESES" (siempre exactos) =================
   En vez de escribir a mano "5 años y 4 meses" (que se desactualiza
   con el tiempo), estos textos se calculan solos desde la fecha real
   de inicio, asi que siempre muestran el numero correcto sin que
   tengas que volver a editar el codigo. */
function calcularDuracionTexto(){
  const ahora = new Date();
  let anios = ahora.getFullYear() - INICIO_RELACION.getFullYear();
  let meses = ahora.getMonth() - INICIO_RELACION.getMonth();
  if(ahora.getDate() < INICIO_RELACION.getDate()) meses--;
  if(meses < 0){ anios--; meses += 12; }
  const txtAnios = `${anios} año${anios === 1 ? '' : 's'}`;
  const txtMeses = `${meses} mes${meses === 1 ? '' : 'es'}`;
  if(anios <= 0) return txtMeses;
  if(meses === 0) return txtAnios;
  return `${txtAnios} y ${txtMeses}`;
}
function iniciarDuracionTexto(){
  const texto = calcularDuracionTexto();
  document.querySelectorAll('[data-duracion]').forEach(el => { el.textContent = texto; });
}

/* ================= REVELAR AL HACER SCROLL ================= */
let observadorRevelado = null;
function iniciarRevelado(){
  const els = document.querySelectorAll('.revelar');
  if(!els.length) return;
  if(observadorRevelado) observadorRevelado.disconnect();
  if(!('IntersectionObserver' in window)){
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  observadorRevelado = new IntersectionObserver((entradas) => {
    entradas.forEach(en => {
      if(en.isIntersecting){
        en.target.classList.add('visible');
        observadorRevelado.unobserve(en.target);
      }
    });
  }, { threshold: .18 });
  els.forEach(el => observadorRevelado.observe(el));
}

/* ================= PUERTA DE ENTRADA (hero) ================= */
function iniciarPuerta(){
  const puerta = document.querySelector('.puerta');
  const boton = document.querySelector('.boton-abrir');
  if(!puerta || !boton) return;
  document.body.style.overflow = 'hidden';
  boton.addEventListener('click', () => {
    puerta.classList.add('oculta');
    document.body.style.overflow = '';
    reproducirMusica();
  });
}

/* ================= ESCENA "EL CIELO SE DESPEJA" ================= */
let observadorEscena = null;
function iniciarEscenaCielo(){
  const escena = document.querySelector('.escena-cielo');
  if(observadorEscena) observadorEscena.disconnect();
  if(!escena) return;
  escena.classList.remove('despejado');
  observadorEscena = new IntersectionObserver((entradas) => {
    entradas.forEach(en => {
      if(en.isIntersecting){
        setTimeout(() => escena.classList.add('despejado'), 600);
        observadorEscena.unobserve(en.target);
      }
    });
  }, { threshold: .5 });
  observadorEscena.observe(escena);
}

/* ================= CORAZONES CAYENDO (carta) ================= */
let intervaloCorazones = null;
function iniciarCorazones(){
  const capa = document.querySelector('.corazones-caen');
  if(intervaloCorazones){ clearInterval(intervaloCorazones); intervaloCorazones = null; }
  if(!capa) return;
  capa.innerHTML = '';
  const simbolos = ['♡','✦','☁'];
  function crear(){
    const el = document.createElement('span');
    el.className = 'corazon-cae';
    el.textContent = simbolos[Math.floor(Math.random()*simbolos.length)];
    el.style.left = Math.random()*100 + 'vw';
    el.style.fontSize = (14 + Math.random()*18) + 'px';
    const duracion = 7 + Math.random()*6;
    el.style.animationDuration = duracion + 's';
    capa.appendChild(el);
    setTimeout(() => el.remove(), duracion*1000);
  }
  for(let i=0;i<6;i++) setTimeout(crear, i*900);
  intervaloCorazones = setInterval(crear, 2200);
}

/* ================= MUSICA DE FONDO (archivo local) =================
   Usa un <audio> nativo del navegador con tu propio mp3, en vez de
   YouTube: cero errores de consola y funciona sin internet.
   Vive fuera de #contenido, asi que sigue sonando sin cortes al
   navegar entre paginas. */
const RUTA_CANCION = 'assets/musica/nuestra-cancion.mp3';
let audioFondo = null;

function obtenerAudio(){
  if(audioFondo) return audioFondo;
  audioFondo = document.createElement('audio');
  audioFondo.id = 'audio-fondo';
  audioFondo.loop = true;
  audioFondo.preload = 'auto';
  audioFondo.src = RUTA_CANCION;

  const tiempoGuardado = parseFloat(localStorage.getItem('musica_tiempo') || '0');
  if(tiempoGuardado > 0){
    audioFondo.addEventListener('loadedmetadata', () => {
      try { audioFondo.currentTime = tiempoGuardado; } catch(e){}
    }, { once: true });
  }

  audioFondo.addEventListener('play', () => marcarSonando(true));
  audioFondo.addEventListener('pause', () => marcarSonando(false));
  audioFondo.addEventListener('timeupdate', () => {
    localStorage.setItem('musica_tiempo', audioFondo.currentTime);
  });

  document.body.appendChild(audioFondo);
  return audioFondo;
}

function marcarSonando(si){
  document.querySelectorAll('.musica-flotante').forEach(boton => {
    boton.classList.toggle('sonando', si);
    boton.setAttribute('aria-label', si ? 'Pausar música' : 'Reproducir música');
    const texto = boton.querySelector('.musica-flotante__texto small');
    if(texto) texto.textContent = si ? 'sonando ahora' : 'en pausa';
  });
  localStorage.setItem('musica_activa', si ? '1' : '0');
}

function reproducirMusica(){
  const audio = obtenerAudio();
  audio.play().catch(() => { /* el navegador puede pedir otra interaccion; no pasa nada */ });
}

function alternarMusica(){
  const audio = obtenerAudio();
  if(audio.paused){ reproducirMusica(); }
  else { audio.pause(); }
}

document.addEventListener('click', (e) => {
  const boton = e.target.closest('.musica-flotante');
  if(!boton) return;
  alternarMusica();
});

/* ================= NUBES Y ESTRELLAS DE FONDO ================= */
function iniciarFondo(){
  const fondo = document.querySelector('.fondo-cielo');
  if(!fondo) return;
  const svgNube = `<svg viewBox="0 0 200 100" fill="currentColor"><path d="M40 70a25 25 0 010-50 32 32 0 0160-8 26 26 0 0135 32 22 22 0 01-4 44H45a20 20 0 01-5-18z"/></svg>`;

  const cantidad = window.innerWidth < 700 ? 2 : 4;
  for(let i=0;i<cantidad;i++){
    const n = document.createElement('div');
    n.className = 'nube';
    n.style.color = fondo.classList.contains('noche') ? 'rgba(255,255,255,.06)' : '#ffffff';
    n.style.width = (140 + Math.random()*160) + 'px';
    n.style.height = (70 + Math.random()*60) + 'px';
    n.style.top = (Math.random()*70) + '%';
    n.style.animationDuration = (55 + Math.random()*45) + 's';
    n.style.animationDelay = (-Math.random()*60) + 's';
    n.innerHTML = svgNube;
    fondo.appendChild(n);
  }

  if(fondo.classList.contains('noche')){
    for(let i=0;i<60;i++){
      const e = document.createElement('div');
      e.className = 'estrella';
      e.style.left = Math.random()*100 + '%';
      e.style.top = Math.random()*100 + '%';
      e.style.animationDelay = (Math.random()*4) + 's';
      fondo.appendChild(e);
    }
  }
}

/* =========================================================
   NAVEGACION SIN RECARGA
   Para que la musica nunca se corte al cambiar de pagina,
   el contenido de cada seccion se trae con fetch() y se
   inyecta en #contenido, sin recargar toda la web.
   Si el navegador no lo permite (por ejemplo, al abrir el
   archivo con doble clic en vez de un servidor), cae de
   vuelta a la navegacion normal, sin romper nada.
   ========================================================= */
let navegando = false;

async function cargarPagina(nombreArchivo, agregarHistorial){
  const contenedor = document.getElementById('contenido');
  if(!contenedor || navegando) return false;

  try{
    navegando = true;
    const respuesta = await fetch(nombreArchivo, { cache: 'no-store' });
    if(!respuesta.ok) throw new Error('No se pudo cargar ' + nombreArchivo);
    const html = await respuesta.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const nuevoContenido = doc.getElementById('contenido');
    if(!nuevoContenido) throw new Error('La pagina no tiene #contenido');

    contenedor.classList.add('cargando');
    await new Promise(r => setTimeout(r, 180));

    contenedor.innerHTML = nuevoContenido.innerHTML;
    document.title = doc.title;

    const esNoche = doc.body.dataset.tema === 'noche';
    aplicarTema(esNoche);
    actualizarNavActiva(nombreArchivo);

    if(agregarHistorial){
      history.pushState({ pagina: nombreArchivo }, '', nombreArchivo);
    }

    // Vuelve a activar todo lo interactivo de la pagina nueva
    iniciarRevelado();
    iniciarContador();
    iniciarDuracionTexto();
    iniciarEscenaCielo();
    iniciarCorazones();
    if(CONFIG_GALERIAS[nombreArchivo]){
      const g = CONFIG_GALERIAS[nombreArchivo];
      dibujarGaleria(g.id, g.desde, g.hasta, g.tipo);
      iniciarRevelado();
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    contenedor.classList.remove('cargando');
    navegando = false;
    return true;
  } catch(err){
    navegando = false;
    return false;
  }
}

function iniciarNavegacionSPA(){
  document.addEventListener('click', async (e) => {
    const a = e.target.closest('a');
    if(!a) return;
    const href = a.getAttribute('href');
    if(!href || !href.endsWith('.html')) return;
    if(a.target === '_blank' || a.hasAttribute('download')) return;
    if(href.startsWith('http') || href.startsWith('//')) return;

    e.preventDefault();
    const funciono = await cargarPagina(href, true);
    if(!funciono) window.location.href = href; // respaldo si fetch no esta disponible
  });

  window.addEventListener('popstate', (e) => {
    const pagina = (e.state && e.state.pagina) || location.pathname.split('/').pop() || 'index.html';
    cargarPagina(pagina, false);
  });

  const actual = location.pathname.split('/').pop() || 'index.html';
  history.replaceState({ pagina: actual }, '', location.href);
}

document.addEventListener('DOMContentLoaded', () => {
  iniciarMenu();
  iniciarContador();
  iniciarDuracionTexto();
  iniciarRevelado();
  iniciarFondo();
  iniciarEscenaCielo();
  iniciarCorazones();
  iniciarPuerta();
  iniciarNavegacionSPA();

  // Si esta pagina se abrio directamente (no por navegacion interna),
  // hay que dibujar sus fotos igual
  const actual = location.pathname.split('/').pop() || 'index.html';
  if(CONFIG_GALERIAS[actual]){
    const g = CONFIG_GALERIAS[actual];
    dibujarGaleria(g.id, g.desde, g.hasta, g.tipo);
    iniciarRevelado();
  }

  // Si no hay puerta de entrada en esta pagina (se abrio directo en
  // una pagina interior) y ya habia musica sonando antes, la retoma
  if(!document.querySelector('.puerta') && localStorage.getItem('musica_activa') === '1'){
    reproducirMusica();
  }
});
