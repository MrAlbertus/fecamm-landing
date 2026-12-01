// Vídeo central de la landing.
//
// El vídeo real (FECAMM_spot_V1) és privat i no es publica a la web de prova (límit de
// l'exercici). Quan la FECAMM el pugi a YouTube (no llistat) o a Vimeo, només cal posar aquí
// la plataforma i l'identificador, per exemple { plataforma: 'youtube', id: 'dQw4w9WgXcQ' }.
//
// El vídeo no es carrega fins que es prem el botó (no hi ha reproducció automàtica ni
// galetes abans del clic). YouTube es carrega des de youtube-nocookie.com.
export const VIDEO: { plataforma: 'youtube' | 'vimeo' | null; id: string; titol: string } = {
  plataforma: null,
  id: '',
  titol: 'Vídeo de la FECAMM',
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
