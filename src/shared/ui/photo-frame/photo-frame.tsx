import type { ReactNode } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

export const photoFrameStyles = tv({
  slots: {
    root: `
      relative
      isolate
    `,
    inner: `
      h-full
    `,
  },
  variants: {
    mask: {
      /**
       * Rounded parallelogram: the frame leans left by --frame-skew and clips; the content is
       * skewed back so it stays upright. Tune the shape here only (--frame-skew, --frame-radius).
       * The content is 7% wider than the frame: at 2deg the slant moves each edge by ≈3.5% of
       * the height, so no empty corners show. Leave ~8px of room on each side for the slant.
       */
      parallelogram: {
        root: `
          [--frame-skew:2deg]
          [--frame-radius:32px]

          overflow-hidden

          skew-x-[calc(var(--frame-skew)*-1)]

          rounded-(--frame-radius)
          shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)]
        `,
        inner: `
          -mx-[3.5%]
          w-[107%]

          skew-x-(--frame-skew)
        `,
      },
    },
  },
  defaultVariants: {
    mask: 'parallelogram',
  },
});

type PhotoFrameProps = VariantProps<typeof photoFrameStyles> & {
  /** Size the frame here (height, width). */
  className?: string;
  children: ReactNode;
};

/** Masks its content with a photo shape; pair it with `PhotoPlaceholder shape='none'`. */
export const PhotoFrame = ({ mask, className, children }: PhotoFrameProps) => {
  const { root, inner } = photoFrameStyles({ mask });

  return (
    // data-photo-frame: the lightbox morphs this (masked) element instead of the bare photo.
    <div data-photo-frame className={root({ className })}>
      <div className={inner()}>{children}</div>
    </div>
  );
};
