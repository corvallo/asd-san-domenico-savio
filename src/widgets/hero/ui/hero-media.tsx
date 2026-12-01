import { tv } from 'tailwind-variants';
import { PhotoCaption, PhotoPlaceholder } from '~/shared/ui';
import { useSlideshow } from '../model/use-slideshow';
import { HeroDots } from './hero-dots';
import { HeroTrail } from './hero-trail';

const heroMediaStyles = tv({
  slots: {
    root: `
      relative
      justify-self-center

      h-[360px]
      w-full
      max-w-[520px]

      md:h-[520px]
    `,
    mask: `
      absolute
      inset-[0_0_0_40px]

      overflow-hidden

      shape-blob
    `,
    track: `
      flex

      h-full
    `,
    slide: `
      min-w-0
      flex-[0_0_100%]

      overflow-hidden
    `,
    // Zoom lives on the photo, not the slide: Embla Fade positions the slide with `transform`.
    photo: `
      size-full

      transition-[scale]
      ease-out
      motion-reduce:transition-none
    `,
    caption: `
      bottom-[72px]
      left-11
    `,
  },
  variants: {
    active: {
      // Incoming photo settles from a slight zoom; the outgoing one keeps its scale while fading,
      // then resets out of sight so it is ready for its next turn.
      true: { photo: 'scale-100 duration-[5s]' },
      false: { photo: 'scale-108 duration-0 delay-1500' },
    },
  },
});

export type HeroSlide = { label: string; caption?: string };

type HeroMediaProps = { slides: HeroSlide[] };

/** Fading slideshow of photos inside the organic blob mask. */
export const HeroMedia = ({ slides }: HeroMediaProps) => {
  const { viewportRef, active, goTo } = useSlideshow();
  const styles = heroMediaStyles();

  return (
    <div className={styles.root()}>
      <div ref={viewportRef} className={styles.mask()}>
        <div className={styles.track()}>
          {slides.map(({ label, caption }, index) => (
            <div key={label} aria-hidden={index !== active} className={styles.slide()}>
              <PhotoPlaceholder label={label} className={heroMediaStyles({ active: index === active }).photo()}>
                {caption && <PhotoCaption className={styles.caption()}>{caption}</PhotoCaption>}
              </PhotoPlaceholder>
            </div>
          ))}
        </div>
      </div>
      <HeroTrail />
      {slides.length > 1 && <HeroDots labels={slides.map((slide) => slide.label)} active={active} onSelect={goTo} />}
    </div>
  );
};
