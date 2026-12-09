'use client';

import Image from 'next/image';
import { useState } from 'react';

import { AspectRatio, Badge, Marquee, Pagination, SegmentedTabs } from '@/components/ui';
import type { SegmentedTab } from '@/components/ui/models/segmentedTab';
import { collectionMotionStrings as copy } from '@/strings';

import { ShowcaseSection } from './ShowcaseSection';

const ratios = { landscape: 16 / 9, square: 1, portrait: 4 / 5 };
const landscape = 'landscape';
const square = 'square';
const portrait = 'portrait';
const ratioOptions: SegmentedTab<keyof typeof ratios>[] = [
  { value: landscape, label: copy.aspect.landscapeLabel },
  { value: square, label: copy.aspect.squareLabel },
  { value: portrait, label: copy.aspect.portraitLabel },
];
const totalPages = 24;

export function AspectRatioShowcase() {

  const [shape, setShape] = useState<keyof typeof ratios>('landscape');
  return (
    <ShowcaseSection id="aspect-ratio" title={copy.aspect.title} description={copy.aspect.description} icon="image">
      <div className="grid max-w-sm gap-4">
        <SegmentedTabs tabs={ratioOptions} value={shape} onValueChange={setShape} label={copy.aspect.title} />
        <AspectRatio ratio={ratios[shape]} className="rounded-control bg-secondary_subtle">
          <Image src="/component-library/ridge.webp" alt={copy.aspect.mountainAlt} fill sizes="(max-width: 420px) 100vw, 380px" className="object-cover" />
        </AspectRatio>
      </div>
    </ShowcaseSection>
  );

}

export function PaginationShowcase() {

  const [page, setPage] = useState(6);
  return (
    <ShowcaseSection id="pagination" title={copy.pagination.title} description={copy.pagination.description} icon="listNumbered">
      <Pagination totalPages={totalPages} page={page} onPageChange={setPage} />
    </ShowcaseSection>
  );

}

export function MarqueeShowcase() {

  const chips = copy.marquee.examples.map((label) => (
    <Badge key={label} intent="brand" className="whitespace-nowrap px-4 py-2">
      {label}
    </Badge>
  ));

  return (
    <ShowcaseSection id="marquee" title={copy.marquee.title} description={copy.marquee.description} icon="layers">
      <Marquee label={copy.marquee.title} speed={20}>{chips}</Marquee>
    </ShowcaseSection>
  );

}
