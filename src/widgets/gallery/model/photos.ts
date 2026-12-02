import garaPhoto from '~/shared/images/moments/gara-2026.jpg';
import atletaArtisticCup from '~/shared/images/gallery/atleta-artistic-cup.jpg';
import atletaEuropeo from '~/shared/images/gallery/atleta-europeo.jpg';
import atletaOroNero from '~/shared/images/gallery/atleta-oro-nero.jpg';
import atletaRosso from '~/shared/images/gallery/atleta-rosso.jpg';
import atletaTricolore from '~/shared/images/gallery/atleta-tricolore.jpg';
import atleteMedaglie from '~/shared/images/gallery/atlete-medaglie.jpg';
import saltoSpaccata from '~/shared/images/gallery/salto-spaccata.jpg';
import squadraCoppeSelfie from '~/shared/images/gallery/squadra-coppe-selfie.jpg';
import squadraPremiazione from '~/shared/images/gallery/squadra-premiazione.jpg';
import type { GalleryPhoto } from './types';

/** Rows fill the 3-column grid: each row's spans add up to 3. */
export const galleryPhotos: GalleryPhoto[] = [
  { id: 'g1', label: 'Atleta in salto con spaccata', photo: saltoSpaccata, span: 2, height: 'lg' },
  { id: 'g2', label: 'Atleta in gara', photo: garaPhoto, span: 1, height: 'lg' },
  { id: 'g3', label: 'Atleta in body blu davanti al tricolore', photo: atletaTricolore, span: 1, height: 'lg' },
  { id: 'g4', label: 'Squadra alla premiazione con le coppe', photo: squadraPremiazione, span: 1, height: 'lg' },
  { id: 'g5', label: 'Atleta in body nero e oro in gara', photo: atletaOroNero, span: 1, height: 'lg' },
  { id: 'g6', label: 'Atleta in gara alla Artistic Cup', photo: atletaArtisticCup, span: 1, height: 'lg' },
  { id: 'g7', label: 'Atlete in posa con le medaglie', photo: atleteMedaglie, span: 1, height: 'lg' },
  { id: 'g8', label: 'Atleta in body rosso in gara', photo: atletaRosso, span: 1, height: 'lg' },
  { id: 'g9', label: 'Squadra con coppe e allenatori, foto dall’alto', photo: squadraCoppeSelfie, span: 2, height: 'lg' },
  { id: 'g10', label: 'Atleta in gara a un campionato europeo', photo: atletaEuropeo, span: 1, height: 'lg' },
];
