// Vídeo central de la landing.
//
// De moment es mostra un vídeo que la FECAMM ja té publicat al seu canal de YouTube
// (Trailer FECAMM: historias no tan raras), perquè es vegi com quedarà. El vídeo nou
// (FECAMM_spot_V1) encara és privat: quan el pugin, només cal canviar aquí la plataforma i l'id.
//
// El vídeo no es carrega fins que es prem el botó (no hi ha reproducció automàtica ni
// galetes abans del clic). YouTube es carrega des de youtube-nocookie.com.
export const VIDEO: { plataforma: 'youtube' | 'vimeo' | null; id: string; titol: string } = {
  plataforma: 'youtube',
  id: 'esVsSWZyFPM',
  titol: 'Tràiler FECAMM: historias no tan raras',
};

export function urlInsercio(v = VIDEO): string | null {
  if (!v.plataforma || !v.id) return null;
  const id = encodeURIComponent(v.id);
  if (v.plataforma === 'youtube') {
    // cc_load_policy=1: subtítols activats si n'hi ha; rel=0: vídeos relacionats només del mateix canal
    return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&cc_load_policy=1&rel=0`;
  }
  return `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`;
}
