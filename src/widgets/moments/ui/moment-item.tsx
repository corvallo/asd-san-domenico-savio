import { tv } from 'tailwind-variants';
import { PhotoFrame, PhotoPlaceholder } from '~/shared/ui';
import type { Moment } from '../model/types';

const momentItemStyles = tv({
  slots: {
    /** Side padding leaves room for the frame's slant inside Embla's clipped viewport. */
    root: `
      flex-[0_0_66%]
      min-w-0
      px-2

      md:flex-[0_0_min(460px,80%)]
    `,
    frame: `
      h-[420px]
    `,
  },
});

export const MomentItem = ({ label, photo }: Moment) => {
  const styles = momentItemStyles();

  return (
    <li className={styles.root()}>
      <PhotoFrame className={styles.frame()}>
        <PhotoPlaceholder shape='none' label={label} photo={photo} className='h-full' />
      </PhotoFrame>
    </li>
  );
};
