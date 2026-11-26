import { Link } from 'react-router-dom';
import InviteCard from '../InviteCard/InviteCard';
import type { CardDesign, CardDetails } from '../../cards/types';
import './CardTile.css';

/** Gallery entry for one card design - links to the Card Studio. */
export default function CardTile({ design, details }: { design: CardDesign; details: CardDetails }) {
  return (
    <Link to={`/cards/${design.id}`} className="ctile" aria-label={`Customise the ${design.name} card`}>
      <div className="ctile__card">
        <InviteCard design={design} details={details} photoWidth={420} />
        {design.badge && <span className="ctile__badge">{design.badge}</span>}
        <span className="ctile__cta" aria-hidden="true">Customise →</span>
      </div>
      <div className="ctile__meta">
        <h3>{design.name}</h3>
        <p>{design.category}</p>
      </div>
    </Link>
  );
}
