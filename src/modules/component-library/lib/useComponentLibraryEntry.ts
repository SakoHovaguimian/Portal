'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

import { componentCategories, componentReferences, componentSpecimens } from '../componentSpecimens';
import {
  componentCategoryAnchor,
  componentLibraryAnchor,
  componentSpecimenAnchor,
} from './showcaseAnchors';

export function useComponentLibraryEntry() {

  const pathname = usePathname();
  const params = useSearchParams();

  useEffect(() => {

    // Legacy routes can select a family or category through query parameters.
    const specimen = [...componentReferences, ...componentSpecimens].find((item) => item.id === params.get('component'));
    const category = componentCategories.find((item) => item === params.get('category'));
    const fallback = specimen
      ? componentSpecimenAnchor(specimen)
      : category
        ? componentCategoryAnchor(category)
        : pathname === '/dev-settings/components' ? componentLibraryAnchor : null;
    let frame = 0;

    function moveToSection(target: string | null) {

      window.cancelAnimationFrame(frame);
      if (!target) { return; }
      const section = document.getElementById(target);
      if (!section?.matches('section[tabindex="-1"], #runtime-settings')) { return; }
      frame = window.requestAnimationFrame(() => {

        section.scrollIntoView({ block: 'start', behavior: 'instant' });
        section.focus({ preventScroll: true });

      });

    }

    function readFragment() {

      const fragment = window.location.hash.slice(1);
      return fragment === 'empty' ? 'empty-states' : fragment;

    }

    function handleHashChange() {
      moveToSection(readFragment());
    }

    moveToSection(readFragment() || fallback);
    window.addEventListener('hashchange', handleHashChange);

    const cleanup = () => {

      window.removeEventListener('hashchange', handleHashChange);
      window.cancelAnimationFrame(frame);

    };

    return cleanup;

  }, [params, pathname]);

}
