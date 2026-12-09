'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

import { animateMotion, motionDuration } from './lib/motionPreferences';

// Keep the actual list order untouched until drop, with a live visual insertion gap.
export function useReorderDrag(
  list: RefObject<HTMLOListElement | null>,
  onMove: (id: string, targetId: string) => void,
) {

  const geometry = useRef<{ id: string; top: number; height: number }[]>([]);
  const pointer = useRef<{ id: string; y: number; scroll: number } | null>(
    null,
  );
  const settling = useRef<Map<HTMLElement, number> | null>(null);
  const [drag, setDrag] = useState<{
    id: string;
    target: string;
    offset: number;
  }>();

  const cancel = useCallback(() => {

    if (pointer.current) {

      const rows = Array.from(list.current?.querySelectorAll<HTMLElement>(':scope > [data-motion-key]') ?? []);
      settling.current = new Map(rows.map((row) => [row, row.getBoundingClientRect().top]));

    }
    pointer.current = null;
    setDrag(undefined);

  }, [list]);

  useLayoutEffect(() => {

    if (drag || !settling.current) { return; }
    const rows = settling.current;
    settling.current = null;
    const duration = motionDuration('--motion-duration-base');
    const node = list.current;
    if (!node || !duration) { return; }
    const easing = getComputedStyle(node).getPropertyValue('--motion-ease-out').trim();
    for (const [row, top] of rows) {

      if (!node.contains(row)) { continue; }
      const difference = top - row.getBoundingClientRect().top;
      if (!difference) { continue; }
      animateMotion(row, [{ transform: `translateY(${difference}px)` }, { transform: 'none' }], { duration, easing });

    }

  }, [drag, list]);

  useEffect(() => {

    const escape = (event: KeyboardEvent) => {

      if (event.key === 'Escape') { cancel(); }

    };
    window.addEventListener('keydown', escape);
    const cleanup = () => window.removeEventListener('keydown', escape);
    return cleanup;

  }, [cancel]);

  function start(id: string, y: number) {

    geometry.current = Array.from(list.current?.children ?? []).map((node) => {

      const row = node as HTMLElement;
      row.getAnimations().forEach((animation) => animation.cancel());
      const rect = row.getBoundingClientRect();
      return { id: row.dataset.motionKey!, top: rect.top, height: rect.height };

    });
    pointer.current = { id, y, scroll: window.scrollY };
    setDrag({ id, target: id, offset: 0 });

  }

  function locate(y: number) {

    const origin = pointer.current;
    if (!origin) { return; }
    const offset = y - origin.y + window.scrollY - origin.scroll;
    const source = geometry.current.find((row) => row.id === origin.id)!;
    const center = source.top + source.height / 2 + offset;
    const nearest = geometry.current.reduce((best, row) =>
      Math.abs(center - row.top - row.height / 2) <
      Math.abs(center - best.top - best.height / 2)
        ? row
        : best,
    );
    return { id: origin.id, target: nearest.id, offset };

  }

  function move(y: number) {

    if (!pointer.current) { return; }
    if (y < 80) { window.scrollBy(0, -16); } else if (y > window.innerHeight - 80) { window.scrollBy(0, 16); }
    setDrag(locate(y));

  }

  function drop(y: number) {

    const result = locate(y);
    cancel();
    if (result && result.id !== result.target) {
      onMove(result.id, result.target);
    }

  }

  function offset(id: string) {

    if (!drag) { return 0; }
    if (id === drag.id) { return drag.offset; }
    const rows = geometry.current;
    const from = rows.findIndex((row) => row.id === drag.id);
    const to = rows.findIndex((row) => row.id === drag.target);
    const index = rows.findIndex((row) => row.id === id);
    if (from < index && index <= to) { return rows[from].top - rows[from + 1].top; }
    if (to <= index && index < from) {

      const previous = rows[from - 1];
      const gap = rows[from].top - previous.top - previous.height;
      return rows[from].height + gap;

    }
    return 0;

  }

  // Visual slot while dragging, so edge rows can take the group's outer corners.
  function position(id: string, index: number) {

    if (!drag) { return index; }
    const rows = geometry.current;
    const from = rows.findIndex((row) => row.id === drag.id);
    const to = rows.findIndex((row) => row.id === drag.target);
    const current = rows.findIndex((row) => row.id === id);
    if (id === drag.id) { return to; }
    if (from < current && current <= to) { return current - 1; }
    if (to <= current && current < from) { return current + 1; }
    return current;

  }

  return { drag, start, move, drop, cancel, offset, position };

}
