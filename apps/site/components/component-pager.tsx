'use client';

import { Link as AriaLink } from 'react-aria-components';
import { ArrowRight } from './icons';

type Neighbor = { href: string; title: string };

/** Previous and next pages in the sidebar's order, at the foot of a page. */
export function Pager({ previous, next }: { previous?: Neighbor; next?: Neighbor }) {
  return (
    <nav aria-label="Pagination" className="pager">
      {previous ? (
        <AriaLink href={previous.href} className="pager__link pager__link--previous">
          <span className="pager__label">Previous</span>
          <span className="pager__title">
            <ArrowRight className="pager__arrow" width={16} height={16} />
            {previous.title}
          </span>
        </AriaLink>
      ) : (
        <span />
      )}
      {next && (
        <AriaLink href={next.href} className="pager__link pager__link--next">
          <span className="pager__label">Next</span>
          <span className="pager__title">
            {next.title}
            <ArrowRight className="pager__arrow" width={16} height={16} />
          </span>
        </AriaLink>
      )}
    </nav>
  );
}
