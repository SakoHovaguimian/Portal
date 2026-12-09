import { useEffect, useState } from 'react';

import { anchorsInDocumentOrder, overviewAnchor } from './devSettingsNavigation';

export function useDevSettingsActiveSection() {

  const [activeId, setActiveId] = useState(overviewAnchor);

  useEffect(() => {

    const sections = anchorsInDocumentOrder
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const overview = sections[0];
    if (!overview) { return; }
    let currentId = overviewAnchor;
    let sectionStarts = measureSectionStarts();
    let frame = 0;

    function measureSectionStarts() {

      const scrollY = window.scrollY;
      const offset = parseFloat(getComputedStyle(overview).scrollMarginBlockStart);
      const starts = sections.map((section) => ({
        id: section.id,
        scrollTop: scrollY + section.getBoundingClientRect().top - offset - 32,
      }));

      return starts;

    }

    function updateActiveSection() {

      frame = 0;
      const scrollY = window.scrollY;
      let nextId = overviewAnchor;
      for (const section of sectionStarts) {

        if (section.scrollTop > scrollY) { break; }
        nextId = section.id;

      }
      if (nextId !== currentId) {

        currentId = nextId;
        setActiveId(nextId);

      }

    }

    function scheduleUpdate() {

      if (!frame) { frame = window.requestAnimationFrame(updateActiveSection); }

    }

    function refreshSectionStarts() {

      sectionStarts = measureSectionStarts();
      scheduleUpdate();

    }

    const observer = new ResizeObserver(refreshSectionStarts);
    for (const section of sections) { observer.observe(section); }
    const page = overview.parentElement?.parentElement;
    const topbar = document.querySelector('.ui-app-topbar');
    if (page) { observer.observe(page); }
    if (topbar) { observer.observe(topbar); }
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', refreshSectionStarts);
    scheduleUpdate();

    const cleanup = () => {

      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', refreshSectionStarts);
      window.cancelAnimationFrame(frame);

    };

    return cleanup;

  }, []);

  return activeId;

}
