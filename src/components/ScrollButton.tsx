import { useEffect, useRef, useState } from 'react';
import { sectionIds, ui, type Locale } from '../content';
import { Icon } from './Icon';

type Direction = 'down' | 'up';

const steps = sectionIds;
const HEADER_OFFSET = 95;
const SETTLE_MS = 1000;

function currentStep() {
  let current = 0;
  steps.forEach((id, index) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
    if (top <= HEADER_OFFSET + 40) current = index;
  });
  return current;
}

export function ScrollButton({ lang }: { lang: Locale }) {
  const [direction, setDirection] = useState<Direction>('down');
  const last = useRef({ index: 0, time: 0 });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (scrollY <= 8) setDirection('down');
      else if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) setDirection('up');
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function scroll(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const settling = Date.now() - last.current.time < SETTLE_MS;
    const index = settling ? last.current.index : currentStep();
    let next = direction === 'down' ? index + 1 : index - 1;
    if (direction === 'up' && !settling) {
      const start = document.getElementById(steps[index])?.getBoundingClientRect().top ?? 0;
      if (start < HEADER_OFFSET - 40) next = index;
    }
    if (next >= steps.length) {
      scrollTo({ top: document.documentElement.scrollHeight, behavior });
      return;
    }
    next = Math.max(next, 0);
    last.current = { index: next, time: Date.now() };
    document.getElementById(steps[next])?.scrollIntoView({ behavior, block: 'start' });
  }

  const label = direction === 'down' ? ui.scrollDown[lang] : ui.scrollUp[lang];

  return (
    <a
      className="scroll-button"
      href={direction === 'down' ? '#expertise' : '#top'}
      data-direction={direction}
      aria-label={label}
      onClick={scroll}
    >
      <Icon name="arrow" />
    </a>
  );
}
