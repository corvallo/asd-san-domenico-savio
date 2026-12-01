import garaPhoto from '~/shared/images/moments/gara-2026.jpg';
import type { GalleryPhoto } from './types';

export const galleryPhotos: GalleryPhoto[] = [
  { id: 'g1', label: '[FOTO 1]', span: 2, height: 'sm' },
  { id: 'g2', label: '[FOTO 2]', span: 1, height: 'sm' },
  { id: 'g3', label: 'Atleta in gara', photo: garaPhoto, span: 1, height: 'lg' },
  { id: 'g4', label: '[FOTO 4]', span: 2, height: 'lg' },
  { id: 'g5', label: '[FOTO 5]', span: 1, height: 'sm' },
  { id: 'g6', label: '[FOTO 6]', span: 2, height: 'sm' },
];
