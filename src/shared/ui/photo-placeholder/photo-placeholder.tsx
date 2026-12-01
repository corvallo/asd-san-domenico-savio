import type { ReactNode } from 'react';
import type { VariantProps } from 'tailwind-variants';
import { photoPlaceholderStyles } from './photo-placeholder.style';

export type PhotoShape = NonNullable<VariantProps<typeof photoPlaceholderStyles>['shape']>;

export type PhotoPlaceholderProps = VariantProps<typeof photoPlaceholderStyles> & {
  label?: string;
  /** When set, the photo fills the shape and opens in the site lightbox on click (features/lightbox). */
  photo?: ImageMetadata;
  className?: string;
  children?: ReactNode;
};

/** Shaped photo frame: shows `photo` when given, otherwise a wood block with a bracketed label. */
export const PhotoPlaceholder = ({ label = '[FOTO]', photo, shape, className, children }: PhotoPlaceholderProps) => {
  const frameClass = photoPlaceholderStyles({ shape, className });

  if (!photo) {
    return (
      <div role='img' aria-label={label} className={frameClass}>
        <span aria-hidden='true'>{label}</span>
        {children}
      </div>
    );
  }

  return (
    <div className={frameClass}>
      <button
        type='button'
        data-lightbox={label}
        aria-label={`Ingrandisci foto: ${label}`}
        className='absolute inset-0 cursor-pointer overflow-hidden rounded-[inherit] border-0 bg-transparent p-0 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-gold-text'
      >
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt=''
          loading='lazy'
          decoding='async'
          className='size-full object-cover object-[center_30%] transition-transform duration-500 hover:scale-[1.03]'
        />
      </button>
      {children}
    </div>
  );
};
