import type { ComponentProps } from 'react';
import { Button } from '~/shared/ui';
import { MenuToggleIcon } from './menu-toggle-icon';

type MenuToggleProps = Omit<ComponentProps<'button'>, 'children'> & {
  /** Whether the menu it controls is open; owned by the parent. */
  open: boolean;
  /** Id of the menu panel, for `aria-controls`. */
  controls: string;
};

/** Round gold menu button (hamburger ↔ X). Stateless: pass `open` and wire the click from the parent. */
export const MenuToggle = ({ open, controls, className, ...props }: MenuToggleProps) => (
  <Button
    {...props}
    type='button'
    size='icon-xl'
    aria-label={open ? 'Chiudi menu' : 'Apri menu'}
    aria-expanded={open}
    aria-controls={controls}
    className={className}
  >
    <MenuToggleIcon open={open} />
  </Button>
);
