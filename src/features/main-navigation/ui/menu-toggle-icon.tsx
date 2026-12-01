import { tv } from 'tailwind-variants';

/** Each state is an SVG group; switching crossfades them with a small turn around the centre. */
const groupStyles = tv({
  base: `
    origin-center
    [transform-box:view-box]

    transition-[opacity,rotate]
    duration-200
    ease-out

    motion-reduce:transition-none
  `,
  variants: {
    shown: {
      true: 'rotate-0 opacity-100',
      false: 'opacity-0',
    },
    turn: {
      clockwise: '',
      counter: '',
    },
  },
  compoundVariants: [
    { shown: false, turn: 'clockwise', class: 'rotate-45' },
    { shown: false, turn: 'counter', class: '-rotate-45' },
  ],
});

/** Two lines that turn into an X when `open`. Decorative: the button carries the label. */
export const MenuToggleIcon = ({ open }: { open: boolean }) => (
  <svg viewBox='0 0 48 48' aria-hidden='true' focusable='false' className='fill-none stroke-current stroke-3 [stroke-linecap:round]'>
    <g className={groupStyles({ shown: !open, turn: 'clockwise' })}>
      <path d='M15 19H33' />
      <path d='M15 29H27' />
    </g>
    <g className={groupStyles({ shown: open, turn: 'counter' })}>
      <path d='M16 16L32 32' />
      <path d='M32 16L16 32' />
    </g>
  </svg>
);
