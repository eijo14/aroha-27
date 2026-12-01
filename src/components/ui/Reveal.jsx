import { useEffect, useRef, useState } from 'react';

function prefersStaticRendering() {
  if (typeof window === 'undefined') return false;
  if (typeof IntersectionObserver === 'undefined') return true;
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

/**
 * Reveals its content as it scrolls into view. Renders as any element so it
 * can replace an existing wrapper instead of nesting a new one.
 * Reduced-motion and no-observer environments start settled.
 */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(prefersStaticRendering);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersStaticRendering()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classes = ['reveal', visible ? 'is-visible' : '', delay ? `reveal--d${delay}` : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
