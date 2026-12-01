import { useId, useState } from 'react';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '~/shared/ui';
import { MenuToggle } from './menu-toggle';
import { isActivePath } from '../lib/is-active-path';
import { mobileNavigationStyles } from './mobile-navigation.style';
import type { NavigationItem } from '~/entities/navigation';
import { BrandMark } from '~/features/logo';

type MobileNavigationProps = {
  items: NavigationItem[];
  currentPath: string;
  title: string;
};

export const MobileNavigation = ({ items, currentPath, title }: MobileNavigationProps) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const styles = mobileNavigationStyles();
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<MenuToggle open={open} controls={panelId} className={styles.trigger()} />} />
      <SheetContent id={panelId} side='bottom' showCloseButton={false}>
        <SheetClose render={<MenuToggle open={open} controls={panelId} className={styles.close()} />} />
        <SheetHeader className={styles.header()}>
          <SheetTitle className={styles.title()}>
            <BrandMark size={48} />
            {title}
          </SheetTitle>
        </SheetHeader>
        <nav aria-label='Navigazione mobile' className={styles.nav()}>
          {items.map((item) => {
            const active = isActivePath(item.href, currentPath);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={active ? 'page' : undefined}
                className={styles.link({ active })}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};
