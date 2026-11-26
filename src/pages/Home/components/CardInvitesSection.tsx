import { useMemo, useState } from 'react';
import CardTile from '../../../components/CardTile/CardTile';
import CategoryFilter from '../../../components/CategoryFilter/CategoryFilter';
import Ornament from '../../../components/common/Ornament';
import { cardCategories, cardDesigns } from '../../../cards/designs';
import { useCardDetails } from '../../../cards/useCardDetails';
import type { CardCategory } from '../../../cards/types';
import './CardInvitesSection.css';

type Filter = CardCategory | 'All';
const PAGE = 12;

/** Home-page gallery of animated, printable wedding card invitations. */
export default function CardInvitesSection() {
  const { details } = useCardDetails();
  const [filter, setFilter] = useState<Filter>('All');
  const [limit, setLimit] = useState(PAGE);

  const options = useMemo(() => [
    { value: 'All' as Filter, label: 'All', count: cardDesigns.length },
    ...cardCategories.map((c) => ({ value: c as Filter, label: c, count: cardDesigns.filter((d) => d.category === c).length })),
  ], []);

  const visible = filter === 'All' ? cardDesigns : cardDesigns.filter((d) => d.category === filter);
  const shown = visible.slice(0, limit);

  const choose = (f: Filter) => { setFilter(f); setLimit(PAGE); };

  return (
    <section className="sec cards-sec" id="cards">
      <header className="sec__head">
        <p className="eyebrow">Wedding Invitation Cards</p>
        <h2>Animated Card Invites</h2>
        <Ornament />
        <p>{cardDesigns.length} single-page cards to share on WhatsApp or print. Pick a design, add your names and dates, and send it in minutes.</p>
      </header>

      <CategoryFilter label="Filter card designs" options={options} value={filter} onChange={choose} />

      <div className="ctile-grid">
        {shown.map((d) => <CardTile key={d.id} design={d} details={details} />)}
      </div>

      {visible.length > shown.length && (
        <div className="cards-more">
          <button type="button" className="btn btn--ghost" onClick={() => setLimit(visible.length)}>
            Show all {visible.length} designs
          </button>
        </div>
      )}
    </section>
  );
}
