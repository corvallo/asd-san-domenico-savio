import { tv } from 'tailwind-variants';
import { PhotoPlaceholder } from '~/shared/ui';
import type { Moment } from '../model/types';

const momentItemStyles = tv({
  slots: {
    root: `
      flex-[0_0_min(420px,80%)]
      min-w-0
    `,
    photo: `
      h-[420px]
    `,
  },
});

export const MomentItem = ({ label, caption, shape, photo }: Moment) => {
  const styles = momentItemStyles();

  return (
    <li className={styles.root()}>
      <PhotoPlaceholder shape={shape} label={caption ?? label} photo={photo} className={styles.photo()} />
    </li>
  );
};
