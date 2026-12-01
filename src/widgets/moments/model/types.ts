export interface Moment {
  id: string;
  /** Accessible name: describe the photo, or a bracketed placeholder until it exists. */
  label: string;
  photo?: ImageMetadata;
}
