import { CtaLink } from '../components/editorial';
import { ArtImg, BgVideo, Frame, Img } from '../components/media/Photo';
import { Reveal } from '../components/Reveal';
import { RiseLines } from '../components/RiseLines';
import { delay, display, grid, label, section, sectionTitle } from '../components/ui';
import { TURISMO, type Place } from '../content/turismo';
import { url } from '../lib/routes';

/*
 * Turismo: una página corta y visual.
 *   1. portada: el video del bosque nublado a todo el ancho, con el titular encima; debajo, la entradilla;
 *   2. sitios de interés turístico: una lista editorial numerada; cada sitio aparece al entrar en pantalla (son
 *      ocho). A la izquierda, el nombre en grande y, si el informe la asocia al sitio, su fotografía; a la derecha,
 *      la ubicación, lo que ofrece, quién guía y las coordenadas que da la fuente. Encima, el mapa del informe
 *      (en móvil se desliza en horizontal para que la leyenda siga legible). Sin rutas inventadas;
 *   2b. una franja con la cascada a todo el ancho (fotografía propia, sin pie ni ubicación);
 *   3. actividades: las tres que nombra el documento; el aviturismo, con el quetzal y su temporada;
 *   4. antes de visitar: un bloque discreto que remite a Contacto.
 */
/** Coordenadas en grados decimales, con el hemisferio en letra (O = oeste), como se leen en un GPS. */
const coord = ({ lat, lon }: NonNullable<Place['coords']>) =>
  `${Math.abs(lat).toFixed(6)}° ${lat < 0 ? 'S' : 'N'} · ${Math.abs(lon).toFixed(6)}° ${lon < 0 ? 'O' : 'E'}`;

/** Un sitio de la lista: número, nombre (y fotografía) a la izquierda; sus datos a la derecha. Solo se dibuja lo que trae. */
function PlaceItem({ p, n }: { p: Place; n: number }) {
  return (
    <Reveal as="li" threshold={0.12} className={`${grid} items-start gap-y-5 border-t border-rule py-[clamp(28px,4.6vh,48px)] last:border-b`}>
      <span aria-hidden="true" style={delay(0)} className={`${display} reveal-fade col-span-1 pt-[0.6em] text-[15px] text-gold max-md:hidden`}>{String(n).padStart(2, '0')}</span>
      <div className="col-span-5 max-md:col-span-1">
        <h3 style={delay(0.05)} className={`${display} reveal-fade m-0 text-[length:clamp(32px,3.4vw,58px)] leading-[0.98] tracking-[-0.035em] text-forest`}>{p.name}</h3>
        {p.alias && <p style={delay(0.1)} className="reveal-fade mt-3 mb-0 text-[length:clamp(17px,1.3vw,20px)] leading-[1.4] text-ink-dim">{p.alias}</p>}
        {p.photo && (
          // fotografías pequeñas en origen (tomadas del informe): un marco común de 3:2, sin ampliarlas más allá de 440 px
          <figure className="m-0 mt-7 max-w-[440px]">
            <Frame className="aspect-[3/2] w-full"><Img photo={p.photo} sizes="(max-width: 820px) 100vw, 440px" /></Frame>
          </figure>
        )}
      </div>
      {/* los sitios que solo figuran en el mapa no traen datos: sin columna vacía (en móvil dejaría un hueco) */}
      {(p.where || p.kind || p.offer || p.guides || p.note || p.coords) && <div style={delay(0.12)} className="reveal-fade col-span-6 max-md:col-span-1">
        {p.where && <p className="m-0 text-[15px] leading-[1.5] text-ink-dim">{p.where}</p>}
        {p.kind && <p className={`${label} mt-4 mb-0 text-moss`}>{p.kind}</p>}
        {p.offer && (
          <ul aria-label="Actividades y servicios" className="m-0 mt-3 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 text-[length:clamp(19px,1.6vw,24px)] font-medium leading-[1.35] text-forest">
            {/* el separador va detrás de cada elemento: si la lista salta de línea, ninguna empieza por un punto */}
            {p.offer.map((o, j, all) => (
              <li key={o} className="m-0">
                {o}
                {j < all.length - 1 && <span aria-hidden="true" className="ml-3 text-gold">·</span>}
              </li>
            ))}
          </ul>
        )}
        {p.guides && <p className="mt-4 mb-0 text-[16px] leading-[1.6] text-ink">{p.guides}</p>}
        {p.note && <p className="mt-4 mb-0 max-w-[52ch] text-[16px] leading-[1.6] text-ink">{p.note}</p>}
        {p.coords && (
          <p className="mt-5 mb-0 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className={`${label} text-ink-dim`}>Coordenadas</span>
            <span className="text-[15px] tabular-nums text-ink-dim">{coord(p.coords)}</span>
          </p>
        )}
      </div>}
    </Reveal>
  );
}

export function TurismoPage() {
  const T = TURISMO;
  return (
    <>
      {/* 1 · portada */}
      <Reveal as="header" threshold={0.05} className="relative -mx-gutter">
        <Frame className="relative h-[clamp(460px,74vh,780px)] max-md:h-[72svh]">
          <BgVideo video={T.heroVideo} />
          {/* velo para leer el titular sobre la neblina */}
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgb(12_30_27/0.78)_0%,rgb(12_30_27/0.35)_38%,transparent_64%)]" />
        </Frame>
        {/* el titular ocupa todo el ancho sobre el video: no debe capturar los clics del botón de pausa */}
        <div className="pointer-events-none absolute inset-x-gutter bottom-[clamp(36px,8vh,80px)]">
          <p style={delay(0)} className={`${label} reveal-fade m-0 mb-5 text-hero-cream/85`}>{T.eyebrow}</p>
          <RiseLines
            lines={T.title}
            tone="text-hero-cream"
            accent="text-gold"
            className="text-[length:clamp(56px,8vw,148px)] font-medium leading-[0.95] tracking-[-0.04em] max-md:text-[length:clamp(46px,13.4vw,68px)]"
          />
        </div>
      </Reveal>

      <Reveal className={`${grid} mt-[clamp(48px,8vh,88px)] gap-y-6`}>
        <p style={delay(0.1)} className="reveal-fade col-span-6 m-0 text-[length:clamp(19px,1.5vw,23px)] leading-[1.55] text-ink max-md:col-span-1">{T.lead}</p>
      </Reveal>

      {/* 2 · sitios de interés turístico */}
      <section aria-labelledby="lugares-title" className={section}>
        <Reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 id="lugares-title" style={delay(0)} className={`${sectionTitle} reveal-fade m-0 text-forest`}>{T.placesTitle}</h2>
          <p style={delay(0.08)} className={`${label} reveal-fade m-0 text-ink-dim`}>{T.placesLabel}</p>
        </Reveal>
        {/* mapa del informe, centrado y más contenido que el texto (máx. 860 px), dentro de una caja verde muy tenue
            con un halo difuminado detrás para que se funda con el fondo marfil; la imagen lleva bordes redondeados.
            En móvil se reduciría hasta no poder leer la leyenda: ahí conserva 680 px de ancho y se desliza en
            horizontal (como la galería de orquídeas de Biodiversidad); la caja ocupa el ancho de la pantalla */}
        <Reveal as="figure" threshold={0.1} className="relative isolate m-0 mx-auto mt-[clamp(32px,5vh,56px)] max-w-[860px]">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-[clamp(12px,3vw,40px)] -z-1 rounded-[48px] bg-[radial-gradient(closest-side,rgb(24_58_50/0.14),rgb(93_125_71/0.08)_60%,transparent)] blur-2xl" />
          <div className="rounded-[clamp(16px,2vw,24px)] border border-rule bg-[linear-gradient(160deg,rgb(227_233_218/0.75),rgb(241_240_232/0.55))] p-[clamp(10px,1.4vw,18px)] shadow-[0_24px_60px_-28px_rgb(12_30_27/0.35)] max-md:-mx-[calc(var(--spacing-gutter)/2)] max-md:p-2">
            <div
              tabIndex={0}
              role="group"
              aria-label={T.map.caption}
              className="focus-ring max-md:overflow-x-auto max-md:overscroll-x-contain max-md:rounded-[12px]"
            >
              <Frame className="aspect-[1392/987] w-full rounded-[clamp(10px,1.4vw,16px)] max-md:w-[680px] max-md:rounded-[12px]">
                <Img photo={T.map.photo} sizes="(max-width: 767px) 680px, 860px" />
              </Frame>
            </div>
          </div>
          <figcaption style={delay(0.2)} className="reveal-fade mt-4 flex flex-wrap justify-between gap-x-8 gap-y-1 text-[14px] leading-[1.5] text-ink-dim">
            <span>{T.map.caption}</span>
            <span aria-hidden="true" className="md:hidden">{T.map.hint} →</span>
          </figcaption>
        </Reveal>
        <ol className="m-0 mt-[clamp(40px,6vh,72px)] list-none p-0">
          {T.places.map((p, i) => <PlaceItem key={p.name} p={p} n={i + 1} />)}
        </ol>
        <Reveal>
          <p className="reveal-fade mt-6 mb-0 max-w-[80ch] text-[15px] leading-[1.6] text-ink-dim">{T.placesNote}</p>
        </Reveal>
      </section>

      {/* 2b · el bosque: la cascada a todo el ancho (horizontal en pantallas anchas, vertical en móvil) */}
      <Reveal as="figure" threshold={0.15} className={`${section} -mx-gutter mb-0`}>
        <Frame className="h-[clamp(420px,72vh,820px)] max-md:h-[min(125vw,680px)]">
          <ArtImg wide={T.walk.wide} tall={T.walk.tall} />
        </Frame>
      </Reveal>

      {/* 3 · actividades */}
      <Reveal as="section" aria-labelledby="actividades-title" className={`${section} ${grid} items-start gap-y-14`}>
        <div className="col-span-5 max-md:col-span-1">
          <h2 id="actividades-title" style={delay(0)} className={`${sectionTitle} reveal-fade m-0 text-forest`}>{T.activitiesTitle}</h2>
          <ol className="m-0 mt-8 list-none p-0">
            {T.activities.map((a, i) => (
              <li key={a} style={delay(0.1 + i * 0.08)} className="reveal-fade grid grid-cols-[2.6em_1fr] items-baseline border-t border-rule py-5 last:border-b">
                <span aria-hidden="true" className={`${display} text-[15px] text-gold`}>{String(i + 1).padStart(2, '0')}</span>
                <span className={`text-[length:clamp(24px,2.2vw,34px)] font-medium leading-[1.15] tracking-[-0.02em] ${a === T.birding.title ? 'text-moss' : 'text-forest'}`}>{a}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* aviturismo: el quetzal y la temporada que menciona el documento */}
        <article id="aviturismo" aria-labelledby="aviturismo-title" className="col-span-6 col-start-7 scroll-mt-8 max-md:col-span-1 max-md:col-start-auto">
          <figure style={delay(0.2)} className="reveal-fade m-0">
            <div className="aspect-[435/332] w-full max-w-[435px] overflow-hidden"><Img photo={T.birding.photo} sizes="435px" /></div>
          </figure>
          <h3 id="aviturismo-title" style={delay(0.28)} className={`${label} reveal-fade mt-10 mb-0 text-moss`}>{T.birding.title}</h3>
          <p style={delay(0.32)} className="reveal-fade mt-4 mb-0 max-w-[46ch] text-[length:clamp(19px,1.5vw,22px)] leading-[1.5] text-ink">{T.birding.text}</p>
          <div style={delay(0.4)} className="reveal-fade mt-8 border-t border-rule pt-6">
            <p className={`${label} m-0 text-ink-dim`}>{T.birding.season.label}</p>
            <p className={`${display} mt-3 mb-0 text-[length:clamp(40px,4.6vw,76px)] leading-[0.95] tracking-[-0.04em] text-forest`}>
              {T.birding.season.months.join(' · ')}
            </p>
            <p className="mt-4 mb-0 text-[15px] leading-[1.55] text-ink-dim">{T.birding.caveat}</p>
          </div>
          <div style={delay(0.5)} className="reveal-fade mt-8">
            <CtaLink href={url('biodiversidad', '#quetzal')}>Conocer al quetzal</CtaLink>
          </div>
        </article>
      </Reveal>

      {/* 4 · antes de visitar */}
      <Reveal as="section" aria-labelledby="visita-title" className={`${section} -mx-gutter bg-sage px-gutter py-[clamp(56px,9vh,96px)]`}>
        <div className={`${grid} items-center gap-y-8`}>
          <h2 id="visita-title" style={delay(0)} className={`${sectionTitle} reveal-fade col-span-4 m-0 text-forest max-md:col-span-1`}>{T.visit.title}</h2>
          <p style={delay(0.1)} className="reveal-fade col-span-5 m-0 text-[18px] leading-[1.6] text-ink max-md:col-span-1">{T.visit.text}</p>
          <div style={delay(0.2)} className="reveal-fade col-span-3 justify-self-end max-nav:col-span-12 max-nav:justify-self-start max-md:col-span-1">
            <CtaLink href={url('contacto')}>Contacto</CtaLink>
          </div>
        </div>
      </Reveal>

    </>
  );
}
