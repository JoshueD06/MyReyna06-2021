/* =========================================================
   Generador de fotos para las paginas de galeria.
   Cada foto debe llamarse foto-01.jpg ... foto-65.jpg
   y vivir en assets/fotos/
   ========================================================= */

const FRASES_FOTOS = [
  'Justo así te quiero mirar siempre',
  'Un instante que guardo para siempre',
  'Mi lugar favorito: tu sonrisa',
  'Contigo hasta el fin del cielo',
  'Ese brillo tuyo que me enamora',
  'Otro recuerdo que atesoro',
  'Mi persona favorita',
  'Así de bonita, así de tuya mi vida',
  'Un momento nuestro, para siempre',
  'Te miro y sé que elegí bien',
  'Mi calma en medio de todo',
  'La razón de mi sonrisa',
  'Cada foto tuya es mi tesoro'
];

function numFoto(n){ return String(n).padStart(2, '0'); }

/* Si una foto no carga (o todavia no la pusiste en la carpeta),
   esto muestra un marco de repuesto en vez de dejarlo vacio */
function marcarSinFoto(el){
  const contenedor = el.closest('figure, .marco-nube, .polaroid');
  if(contenedor) contenedor.classList.add('sin-foto');
}

/**
 * Dibuja las fotos dentro de un contenedor.
 * @param {string} idContenedor - id del elemento donde se insertan las fotos
 * @param {number} desde - numero de la primera foto (ej. 1)
 * @param {number} hasta - numero de la ultima foto (ej. 13)
 * @param {string} tipo - 'mural' | 'polaroid' | 'carrete' | 'nube' | 'mosaico'
 */
function dibujarGaleria(idContenedor, desde, hasta, tipo){
  const cont = document.getElementById(idContenedor);
  if(!cont) return;
  cont.innerHTML = '';
  const frag = document.createDocumentFragment();
  const tamanosMosaico = ['g','m','p','p','m','g','p','m','p','g','m','p','p'];

  for(let i = desde, idx = 0; i <= hasta; i++, idx++){
    const src = `assets/fotos/foto-${numFoto(i)}.jpg`;
    const frase = FRASES_FOTOS[idx % FRASES_FOTOS.length];
    const alt = `Foto ${i} de nosotros`;

    if(tipo === 'mural'){
      const fig = document.createElement('figure');
      const img = new Image();
      img.src = src; img.alt = alt;
      img.onerror = () => marcarSinFoto(img);
      fig.appendChild(img);
      frag.appendChild(fig);
    }

    if(tipo === 'polaroid'){
      const fig = document.createElement('figure');
      fig.className = 'polaroid';
      const img = new Image();
      img.src = src; img.alt = alt;
      img.onerror = () => marcarSinFoto(img);
      const cap = document.createElement('figcaption');
      cap.textContent = frase;
      fig.appendChild(img);
      fig.appendChild(cap);
      frag.appendChild(fig);
    }

    if(tipo === 'carrete'){
      const fig = document.createElement('figure');
      const img = new Image();
      img.src = src; img.alt = alt;
      img.onerror = () => marcarSinFoto(img);
      fig.appendChild(img);
      frag.appendChild(fig);
    }

    if(tipo === 'nube'){
      const div = document.createElement('div');
      div.className = 'marco-nube';
      const img = new Image();
      img.src = src; img.alt = alt;
      img.onerror = () => marcarSinFoto(img);
      div.appendChild(img);
      frag.appendChild(div);
    }

    if(tipo === 'mosaico'){
      const fig = document.createElement('figure');
      fig.className = tamanosMosaico[idx % tamanosMosaico.length];
      const img = new Image();
      img.src = src; img.alt = alt;
      img.onerror = () => marcarSinFoto(img);
      fig.appendChild(img);
      frag.appendChild(fig);
    }
  }
  cont.appendChild(frag);
}
