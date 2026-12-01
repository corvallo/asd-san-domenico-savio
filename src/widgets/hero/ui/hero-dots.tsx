import { tv } from 'tailwind-variants';

const heroDotsStyles = tv({
  slots: {
    root: `
      absolute
      right-0
      -bottom-10
      left-10

      flex
      items-center
      justify-center

      gap-2.5
    `,
    dot: `
      block

      h-2.5
      w-2.5

      rounded-full
      border-2
      border-gold

      transition-[width,background-color]
      duration-500
      motion-reduce:transition-none
    `,
  },
  variants: {
    active: {
      true: { dot: 'w-8 bg-gold' },
      false: { dot: 'bg-transparent' },
    },
  },
});

type HeroDotsProps = { labels: string[]; active: number; onSelect: (index: number) => void };

/** Progress dots for the hero slideshow; the active one stretches into a pill. */
export const HeroDots = ({ labels, active, onSelect }: HeroDotsProps) => {
  const { root } = heroDotsStyles();

  return (
    <div className={root()}>
      {labels.map((label, index) => (
        <button
          key={label}
          type='button'
          aria-label={`Mostra ${label}`}
          aria-current={index === active}
          onClick={() => onSelect(index)}
          className={heroDotsStyles({ active: index === active }).dot()}
        />
      ))}
    </div>
  );
};
