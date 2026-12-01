import type { ComponentProps } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

const bandSectionStyles = tv({
  slots: {
    root: ``,
    wave: `
      -mb-px
      block

      h-24
      w-full

      fill-band
    `,
    band: `
      pt-14
      pb-28

      bg-band
      text-band-foreground
    `,
  },
  variants: {
    /** Look in dark mode: `invert` = white/navy band (see `.band-invert` in shadcn.css); `background` = page background. */
    dark: {
      invert: { root: 'band-invert' },
      background: { wave: 'dark:fill-background', band: 'dark:bg-background' },
    },
  },
  defaultVariants: {
    dark: 'invert',
  },
});

type BandSectionProps = ComponentProps<'section'> & VariantProps<typeof bandSectionStyles>;

/** Section on the night-blue band with a wave rising into it. */
export const BandSection = ({ dark, className, children, ...props }: BandSectionProps) => {
  const styles = bandSectionStyles({ dark });

  return (
    <section {...props} className={styles.root({ className })}>
      <svg viewBox='0 0 1440 120' preserveAspectRatio='none' aria-hidden='true' className={styles.wave()}>
        <path d='M0 120V70C240 0 480 0 720 60S1200 120 1440 30V120Z' />
      </svg>
      <div className={styles.band()}>{children}</div>
    </section>
  );
};
