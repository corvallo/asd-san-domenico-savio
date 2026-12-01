export interface GalleryPhoto {
  id: string;
  /** Accessible name: describe the photo, or a bracketed placeholder until it exists. */
  label: string;
  span: 1 | 2;
  height: 'sm' | 'lg';
  photo?: ImageMetadata;
}
