/* Contenido de la página «Turismo». Fuentes:
   - [PLAN] Plan de Manejo del Parque Nacional Montaña de Santa Bárbara 2026–2038, BORRADOR (p. 6, objetivos
     específicos; p. 49, diagnóstico de turismo; p. 4 y anexos 9 y 10, pp. 211–212, aldeas y municipios).
   - [INF] «Informe técnico: identificación y diagnóstico de sitios con potencial turístico en el PANAMOSAB»,
     Organización Árbol de Misericordia, diciembre de 2026 (documento de trabajo, fuera del repositorio). Una sola
     tabla de sitios (nombre, ubicación con coordenadas, actividades, contacto y fotografía) y un mapa de ubicación.
     El equipo confirmó (diciembre de 2026) que hay permiso para usar todas las imágenes del informe, mapa incluido.
   Solo se publica lo que dicen los documentos: sin rutas, distancias, tarifas ni horarios. El [INF] trae teléfonos
   de contacto de algunos sitios: no se publican hasta que el equipo lo confirme (ver el comentario de `places`).
   Ninguno de los dos documentos confirma que los servicios funcionen hoy. */
import mar900 from '../assets/turismo/mar-de-nubes-900.webp';
import mar1867 from '../assets/turismo/mar-de-nubes-1867.webp';
import bosqueVideo from '../assets/turismo/bosque-nublado-720.mp4';
import bosquePoster from '../assets/turismo/bosque-nublado-poster.webp';
import cascadaH1280 from '../assets/biblioteca/cascada-bosque-h-1280.webp';
import cascadaH1920 from '../assets/biblioteca/cascada-bosque-h-1920.webp';
import cascada640 from '../assets/biblioteca/cascada-bosque-640.webp';
import cascada1280 from '../assets/biblioteca/cascada-bosque-1280.webp';
import quetzal from '../assets/biodiversidad/quetzal-435.webp';
import cima from '../assets/turismo/cima-letrero-panamosab-846.webp';
import betEl from '../assets/turismo/bet-el-mirador-mano-447.webp';
import montserrat640 from '../assets/turismo/montserrat-casa-640.webp';
import montserrat1044 from '../assets/turismo/montserrat-casa-1044.webp';
import donAndres from '../assets/turismo/don-andres-vista-686.webp';
import cenote from '../assets/turismo/cenote-cueva-agua-459.webp';
import guacamaya from '../assets/turismo/guacamaya-pinos-valle-415.webp';
import pinequitas from '../assets/turismo/pinequitas-gansos-344.webp';
import mapa800 from '../assets/turismo/mapa-sitios-turisticos-800.webp';
import mapa1392 from '../assets/turismo/mapa-sitios-turisticos-1392.webp';
import { photo, single, sized, type Photo } from './media';

/** Un sitio de interés turístico. Solo lleva los campos que respaldan las fuentes. */
export interface Place {
  name: string;
  alias?: string;                       // segundo nombre con que lo cita el documento
  where?: string;                       // aldea o comunidad; el municipio, solo si lo confirma el Plan
  kind?: string;                        // tipo de sitio, cuando el documento lo indica
  offer?: string[];                     // actividades y servicios, tal como los enumera la fuente
  guides?: string;                      // quién guía la visita, según la columna «Contacto» del [INF]
  note?: string;
  coords?: { lat: number; lon: number }; // grados decimales del [INF]; solo si no contradicen su propio mapa
  photo?: Photo;
}

export const TURISMO = {
  eyebrow: 'Turismo',
  title: ['Descubre', 'la montaña.'],
  hero: photo(mar1867, mar900, 1867, 900, 1867, 805,
    'Atardecer sobre un mar de nubes; al fondo, la silueta de las montañas contra el cielo anaranjado.',
    { focus: '50% 40%' }),
  // portada en prueba: el video sustituye a la fotografía (que se conserva para volver a ella). Video propio
  // (sin pie de crédito), 9 s en bucle, sin audio; se reproduce más lento (`rate`) para que la neblina avance despacio
  heroVideo: {
    src: bosqueVideo, poster: bosquePoster, width: 1280, height: 720, rate: 0.6,
    label: 'Neblina que avanza sobre el dosel del bosque nublado.',
  },
  // p. 6
  lead:
    'Entre sus objetivos, el Plan de Manejo propone promover el turismo ecológico y la recreación al aire libre, ' +
    'respetando las características y capacidades del ecosistema y asegurando su sostenibilidad.',

  placesTitle: 'Sitios de interés turístico',
  placesLabel: 'Informe de Árbol de Misericordia · 2026',
  /* [INF], tabla de sitios, en su orden (solo estos ocho; los sitios que únicamente aparecen en el mapa del [INF] o
     en el [PLAN] p. 49 no se listan).
     Criterios:
     - Actividades: se corrigen solo erratas evidentes («cañabas» → cabañas, «espelialismo» → espeleología,
       «aventurismo» → aventura, «Orquidiario» → orquideario) y la «cabaña estilo Air B&B» queda como «cabaña».
     - Ubicación: la del [INF]; el municipio se añade solo donde lo dan los anexos 9 y 10 del [PLAN] (pp. 211–212).
       «Las Flores, Santa Bárbara» se deja como lo escribe el [INF]: el anexo 9 (p. 211) sitúa una comunidad Las
       Flores en Las Vegas y no consta que sea la misma.
     - Coordenadas: se omiten las de Finca Montserrat y Finca Las Pinequitas. El [INF] da a las dos la misma
       (14.86360395, −88.16079855), y en su mapa ese punto es el de «La Vueltoza», mientras «Monserrat» aparece unos
       4 km al norte (el mapa no da cifras, solo la retícula UTM: no resuelve cuál es la buena). Finca Don Andrés no
       trae coordenadas. Tampoco se publican posiciones leídas sobre el mapa.
     - Contacto: el [INF] da teléfonos (PANAMOSAB Adventure, Sendero Bet-El, Finca Montserrat, Finca Las
       Pinequitas) y una cuenta de Instagram (El Cenote). No se publican: el sitio no ha publicado nunca teléfonos y
       no constan verificados. Solo se conserva quién guía la visita.
     - Fotografías: las del [INF], solo donde la tabla las asocia al sitio. Ninguna es propia del equipo: según su
       descripción en el documento, proceden de sitios web y redes sociales de terceros (ver cada una); el permiso
       de uso está confirmado. Las capturas de TikTok y Facebook se recortan hasta dejar fuera el texto sobreimpreso.
       El logotipo de PANAMOSAB Adventure no se usa: es un cuadrado de 225 px que no encaja en el marco fotográfico
       (se vería ampliado y recortado), y el sitio ya cuenta con texto propio. */
  places: [
    {
      name: 'Cerro Maroncho',
      alias: 'Cima PANAMOSAB',
      offer: ['Senderismo', 'Aventura', 'Vista panorámica'],
      guides: 'Con PANAMOSAB Adventure y guías locales.',
      coords: { lat: 14.913363, lon: -88.114144 },
      // [INF] tabla; según su descripción, la imagen procede de Eco Rutas Honduras. DUDA PENDIENTE: se ve un letrero
      // con el nombre del parque junto a una cabaña; el informe la pone en la fila de la cima, pero no consta que se
      // tomara allí (podría ser de las cabañas de PANAMOSAB Adventure, en El Cedral). Se mantiene donde la pone el [INF]
      photo: single(cima, 846, 326,
        'Letras grandes con la palabra PANAMOSAB sobre una plataforma de madera, junto a una cabaña, en una ladera cubierta de bosque.',
        { focus: '40% 50%' }),
    },
    {
      // [PLAN] p. 49 lo escribe «PANAMOSAB AVENTURE»; el [INF] (texto, logotipo y cuenta @panamosabadventure) da
      // la grafía «PANAMOSAB Adventure», que es la que se usa (resuelve T-1 de la auditoría integral)
      name: 'PANAMOSAB Adventure',
      where: 'El Cedral, municipio de Las Vegas',                    // [PLAN] p. 4 y anexo 9, p. 211
      offer: ['Camping', 'Cabañas', 'Senderismo', 'Aviturismo', 'Vista panorámica', 'Visita al orquideario'],
      guides: 'Con guías locales.',
      note:
        'El Plan de Manejo destaca la observación de quetzales en El Cedral en diciembre y enero, temporada de mucha ' +
        'demanda.',                                       // [PLAN] p. 49
      coords: { lat: 14.908812, lon: -88.094318 },
    },
    {
      name: 'El Cenote',
      alias: 'Cueva de agua',
      where: 'San Luis Planes, municipio de Santa Bárbara', // [PLAN] anexo 10, p. 212 («San Luis de Planes»)
      offer: ['Senderismo', 'Vista panorámica', 'Espeleología'],
      guides: 'Con guías locales.',
      coords: { lat: 14.975573, lon: -88.118222 },
      // [INF] tabla; según su descripción, captura de TikTok: se conserva solo la mitad inferior, bajo el rótulo
      // sobreimpreso con el nombre del lugar
      photo: single(cenote, 459, 334,
        'Interior de una cueva: bóveda de roca con estalactitas sobre un agua quieta de color turquesa.'),
    },
    {
      name: 'Sendero Bet-El',
      where: 'Concepción del Sur',
      offer: ['Camping', 'Cabañas', 'Eventos', 'Senderismo', 'Aviturismo', 'Restaurante y café'],
      // el [INF] da 14.805160100000002, −88.1644859: se redondea a seis decimales, como el resto
      coords: { lat: 14.80516, lon: -88.164486 },
      // [INF] tabla; su descripción en el documento solo repite el nombre del sendero: procedencia sin confirmar
      photo: single(betEl, 447, 447,
        'Escultura de una mano gigante sobre una base con escalones, rodeada por una baranda de troncos, entre la niebla.',
        { focus: '50% 45%' }),
    },
    {
      name: 'Picacho Guacamaya',
      where: 'Guacamaya, municipio de Gualala',           // [PLAN] anexo 10, p. 212
      offer: ['Senderismo', 'Vista panorámica', 'Aviturismo'],
      guides: 'Con guías locales; no hay oficina ni empresa de turismo local.',
      coords: { lat: 14.966563, lon: -88.133329 },
      // [INF] tabla; según su descripción, captura de TikTok: se recorta la franja superior con el rótulo sobreimpreso
      photo: single(guacamaya, 415, 557,
        'Pinos altos en primer plano y, detrás, un valle verde con casas dispersas entre cafetales y bosque.',
        { focus: '50% 55%' }),
    },
    {
      name: 'Finca Montserrat',
      where: 'El Aguacatal, municipio de Santa Bárbara',  // [PLAN] anexo 10, p. 212
      kind: 'Finca agroturística',
      offer: ['Café', 'Senderismo', 'Cabaña'],
      // [INF] tabla; la imagen no trae descripción: es una captura de pantalla de teléfono (se recortan sus bandas negras)
      photo: sized([[montserrat640, 640], [montserrat1044, 1044]], 1044, 591,
        'Casa de madera de dos plantas con techo de lámina y corredor con baranda en la planta alta, rodeada de vegetación.'),
    },
    {
      name: 'Finca Las Pinequitas',
      where: 'El Aguacatal, municipio de Santa Bárbara',  // [PLAN] anexo 10, p. 212
      kind: 'Finca agroturística',
      offer: ['Café', 'Senderismo', 'Aviturismo', 'Piscina', 'Cabañas'],
      // [INF] tabla; según su descripción, captura de Facebook: se conserva la parte derecha, sin el rótulo
      // sobreimpreso de la esquina inferior izquierda
      photo: single(pinequitas, 344, 480,
        'Gansos blancos en un terreno de tierra junto a una cerca de madera y un corral techado, al pie de una ladera con bosque.',
        { focus: '50% 70%' }),
    },
    {
      name: 'Finca Don Andrés',
      where: 'Las Flores, Santa Bárbara',
      kind: 'Finca cafetalera',
      // [INF] tabla; según su descripción, la imagen procede del sitio web de un importador de café. No se nombra
      // el lago: el documento no lo hace
      photo: single(donAndres, 686, 447,
        'Vista desde una ladera con plantas de plátano y árboles hacia un lago rodeado de montañas, bajo un cielo azul.'),
    },
  ] as Place[],
  placesNote:
    'Sitios recogidos por la organización Árbol de Misericordia en el parque y su área de influencia. Las ' +
    'actividades y los servicios son los que enumera su informe, que no confirma su disponibilidad actual.',

  // mapa del [INF], con permiso de uso. Se borró el logotipo de la organización (estaba sobre fondo blanco, aparte);
  // se conservan el título, la leyenda, la escala y el crédito de autoría. En móvil se desliza en horizontal a un
  // ancho que mantiene legible la leyenda (el mismo patrón que la galería de orquídeas de Biodiversidad)
  map: {
    photo: sized([[mapa800, 800], [mapa1392, 1392]], 1392, 987,
      'Mapa satelital del parque con su límite en línea verde y puntos de colores que señalan los sitios de interés ' +
      'turístico; a la derecha, la leyenda con sus nombres, la rosa de los vientos y una escala de 0 a 6 km.'),
    caption: 'Mapa de ubicación de los sitios de interés turístico. Fuente: informe de Árbol de Misericordia, 2026.',
    hint: 'Pulsa el mapa para verlo en grande',
  },

  // franja entre los lugares y las actividades (fotografía propia): horizontal en pantallas anchas, vertical en
  // móvil. No se sitúa en ningún punto de interés: el lugar de la toma no consta
  walk: {
    wide: sized([[cascadaH1280, 1280], [cascadaH1920, 1920]], 1920, 1080,
      'Cascada que baja entre rocas cubiertas de musgo, rodeada de helechos y bosque.'),
    tall: sized([[cascada640, 640], [cascada1280, 1280]], 1280, 1707,
      'Cascada que baja entre rocas cubiertas de musgo, rodeada de helechos y bosque.'),
  },

  activitiesTitle: 'Actividades',
  // p. 49: las tres actividades que nombra el documento, sin descripciones añadidas
  activities: ['Caminatas en el bosque', 'Campamentos', 'Aviturismo'],
  birding: {
    title: 'Aviturismo',
    text:
      'De las actividades que se realizan en la zona, el Plan de Manejo destaca la observación de quetzales en la ' +
      'aldea El Cedral.',
    season: { months: ['Diciembre', 'Enero'], label: 'Temporada de observación' },
    caveat: 'La temporada no garantiza avistamientos: el quetzal es un ave silvestre.',
    photo: single(quetzal, 435, 332, 'Quetzal posado en una rama cubierta de musgo, con su larga cola verde iridiscente.'),
  },

  visit: {
    title: 'Antes de visitar',
    text:
      'Este sitio no publica rutas, horarios ni tarifas, ni confirma qué servicios están disponibles. Consulta ' +
      'previamente las condiciones de acceso y la disponibilidad de los servicios.',
  },
};
