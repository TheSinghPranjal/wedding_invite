import { useEffect, useRef, useState } from 'react';

/**
 * `inView` is true while the element is on screen (used to pause animations);
 * `seen` turns true the first time it appears (used to play the reveal once).
 */
export function useInView<T extends Element>(rootMargin = '100px') {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ inView: false, seen: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setState((s) => ({ inView: entry.isIntersecting, seen: s.seen || entry.isIntersecting }));
    }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return { ref, ...state };
}
