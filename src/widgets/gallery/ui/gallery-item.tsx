import { tv } from 'tailwind-variants';
import { PhotoFrame, PhotoPlaceholder } from '~/shared/ui';
import type { GalleryPhoto } from '../model/types';

const galleryItemStyles = tv({
  slots: {
    root: `
      list-none
    `,
    frame: `
      h-[300px]
    `,
  },
  variants: {
    span: {
      1: {},
      2: { root: 'md:col-span-2' },
    },
    height: {
      sm: {},
      lg: { frame: 'md:h-[380px]' },
    },
  },
});

export const GalleryItem = ({ label, photo, span, height }: GalleryPhoto) => {
  const styles = galleryItemStyles({ span, height });

  return (
    <li className={styles.root()}>
      <PhotoFrame className={styles.frame()}>
        <PhotoPlaceholder shape='none' label={label} photo={photo} className='h-full' />
      </PhotoFrame>
    </li>
  );
};
