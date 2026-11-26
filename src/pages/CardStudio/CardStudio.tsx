import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import InviteCard from '../../components/InviteCard/InviteCard';
import CardTile from '../../components/CardTile/CardTile';
import { cardDesigns, getCardDesign } from '../../cards/designs';
import { useCardDetails } from '../../cards/useCardDetails';
import type { CardDesign, CardStyleOverrides } from '../../cards/types';
import DetailsForm from './components/DetailsForm';
import StylePanel from './components/StylePanel';
import ShareActions from './components/ShareActions';
import './CardStudio.css';

type Tab = 'details' | 'style';

function neighbours(design: CardDesign) {
  const i = cardDesigns.indexOf(design);
  const n = cardDesigns.length;
  return { prev: cardDesigns[(i - 1 + n) % n], next: cardDesigns[(i + 1) % n] };
}

/** Edit a card design: live animated preview, details, style and sharing. */
export default function CardStudio() {
  const { cardId = '' } = useParams();
  const design = getCardDesign(cardId);
  if (!design) {
    return (
      <div className="route-loading">
        <p>This card design could not be found.</p>
        <Link to="/#cards">Back to card designs</Link>
      </div>
    );
  }
  // Remount per design so style overrides start fresh.
  return <Studio key={design.id} design={design} />;
}

function Studio({ design }: { design: CardDesign }) {
  const { details, update, reset } = useCardDetails();
  const [overrides, setOverrides] = useState<CardStyleOverrides>({});
  const [tab, setTab] = useState<Tab>('details');
  const [replay, setReplay] = useState(0);
  const { prev, next } = neighbours(design);
  const related = cardDesigns.filter((d) => d.category === design.category && d.id !== design.id).slice(0, 4);

  return (
    <div className="studio">
      <Navbar />
      <main className="studio__main">
        <nav className="studio__crumbs" aria-label="Card navigation">
          <Link to="/#cards">← All card designs</Link>
          <span>
            <Link to={`/cards/${prev.id}`} aria-label={`Previous design: ${prev.name}`}>‹ Prev</Link>
            <Link to={`/cards/${next.id}`} aria-label={`Next design: ${next.name}`}>Next ›</Link>
          </span>
        </nav>

        <div className="studio__grid">
          <section className="studio__preview" aria-label="Card preview">
            <div className="studio__card">
              <InviteCard key={replay} design={design} details={details} overrides={overrides} photoWidth={900} />
            </div>
            <button type="button" className="slink" onClick={() => setReplay((r) => r + 1)}>↻ Replay animation</button>
          </section>

          <section className="studio__panel" aria-label="Customise card">
            <p className="studio__cat">{design.category} card</p>
            <h1>{design.name}</h1>
            <p className="studio__lead">Your changes appear on the card instantly and are saved on this device for all designs.</p>

            <div className="studio__tabs" role="tablist">
              {(['details', 'style'] as Tab[]).map((t) => (
                <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
                  {t === 'details' ? 'Details' : 'Style'}
                </button>
              ))}
            </div>

            <div role="tabpanel">
              {tab === 'details'
                ? <DetailsForm details={details} onChange={update} />
                : (
                  <StylePanel
                    palette={overrides.palette ?? design.palette}
                    fonts={overrides.fonts ?? design.fonts}
                    particles={overrides.particles ?? design.particles}
                    onChange={(patch) => setOverrides((o) => ({ ...o, ...patch }))}
                  />
                )}
            </div>

            <div className="studio__resets">
              <button type="button" className="slink" onClick={reset}>Reset wording</button>
              <button type="button" className="slink" onClick={() => setOverrides({})}>Reset style</button>
            </div>

            <ShareActions details={details} />
          </section>
        </div>

        {related.length > 0 && (
          <section className="studio__related">
            <h2>More {design.category} designs</h2>
            <div className="ctile-grid">{related.map((d) => <CardTile key={d.id} design={d} details={details} />)}</div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
