import garaPhoto from '~/shared/images/moments/gara-2026.jpg';
import atletaOroNero from '~/shared/images/gallery/atleta-oro-nero.jpg';
import atletaRosso from '~/shared/images/gallery/atleta-rosso.jpg';
import atletaTricolore from '~/shared/images/gallery/atleta-tricolore.jpg';
import saltoSpaccata from '~/shared/images/gallery/salto-spaccata.jpg';
import squadraPremiazione from '~/shared/images/gallery/squadra-premiazione.jpg';
import type { Moment } from './types';

export const moments: Moment[] = [
  { id: 'm1', label: 'Atleta in gara', photo: garaPhoto },
  { id: 'm2', label: 'Atleta in salto con spaccata', photo: saltoSpaccata },
  { id: 'm3', label: 'Atleta in body nero e oro in gara', photo: atletaOroNero },
  { id: 'm4', label: 'Squadra alla premiazione con le coppe', photo: squadraPremiazione },
  { id: 'm5', label: 'Atleta in body blu davanti al tricolore', photo: atletaTricolore },
  { id: 'm6', label: 'Atleta in body rosso in gara', photo: atletaRosso },
];
