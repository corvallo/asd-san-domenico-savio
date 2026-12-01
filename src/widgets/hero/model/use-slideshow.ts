import Autoplay from 'embla-carousel-autoplay';
import Fade from 'embla-carousel-fade';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '~/shared/hooks/use-prefers-reduce-motion';

/** Embla fading slideshow that advances every `interval` ms; no autoplay when the user prefers reduced motion. */
export const useSlideshow = (interval = 5000) => {
  const reducedMotion = usePrefersReducedMotion();
  const [viewportRef, api] = useEmblaCarousel({ loop: true, duration: 30 }, [
    Fade(),
    Autoplay({ delay: interval, stopOnInteraction: false, playOnInit: false }),
  ]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!api) return;
    const sync = () => setActive(api.selectedScrollSnap());
    sync();
    api.on('select', sync).on('reInit', sync);
    return () => {
      api.off('select', sync).off('reInit', sync);
    };
  }, [api]);

  useEffect(() => {
    const autoplay = api?.plugins().autoplay;
    if (!autoplay) return;
    if (reducedMotion) autoplay.stop();
    else autoplay.play();
  }, [api, reducedMotion]);

  const goTo = useCallback(
    (index: number) => {
      api?.scrollTo(index);
      api?.plugins().autoplay?.reset();
    },
    [api],
  );

  return { viewportRef, active, goTo };
};
