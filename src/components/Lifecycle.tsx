import { useState } from 'react';
import { type Locale, l, ui } from '../content';

const stations = [
  {
    x: 65,
    y: 62,
    title: l('Discover', 'Comprendre'),
    detail: l(
      'Clarify the need, users and constraints.',
      'Clarifier le besoin, les usages et les contraintes.',
    ),
  },
  {
    x: 176,
    y: 62,
    title: l('Design', 'Concevoir'),
    detail: l(
      'Evaluate options and define practical architecture.',
      'Évaluer les options et définir une architecture adaptée.',
    ),
  },
  {
    x: 290,
    y: 115,
    title: l('Build', 'Développer'),
    detail: l(
      'Implement the application, APIs and integrations.',
      'Développer l’application, les API et les intégrations.',
    ),
  },
  {
    x: 405,
    y: 115,
    title: l('Validate', 'Valider'),
    detail: l(
      'Test behavior, security and maintainability.',
      'Vérifier le comportement, la sécurité et la maintenabilité.',
    ),
  },
  {
    x: 475,
    y: 218,
    title: l('Deliver', 'Livrer'),
    detail: l(
      'Automate builds and contribute to reliable releases.',
      'Automatiser les builds et contribuer à des livraisons fiables.',
    ),
  },
  {
    x: 65,
    y: 218,
    title: l('Improve', 'Améliorer'),
    detail: l(
      'Learn from feedback and evolve the solution.',
      'Exploiter les retours et faire évoluer la solution.',
    ),
  },
] as const;

export function Lifecycle({ lang }: { lang: Locale }) {
  const [selected, setSelected] = useState(2);
  return (
    <div className="cycle">
      <div className="cycle-top">
        <span className="eyebrow">{ui.lifecycleLabel[lang]}</span>
        <span className="cycle-badge">SDLC</span>
      </div>
      <h2>{ui.lifecycle[lang]}</h2>
      <p className="cycle-note">{ui.lifecycleNote[lang]}</p>
      <div className="metro-map">
        <svg viewBox="0 0 540 286" className="metro-lines" aria-hidden="true">
          <path
            d="M65 62H176Q195 62 208 75L248 102Q260 115 290 115H405Q435 115 435 145V185Q435 218 475 218"
            className="metro-track engineering"
          />
          <path
            d="M65 218H170Q190 218 190 198V145Q190 115 220 115H405Q435 115 435 145V185Q435 218 475 218"
            className="metro-track delivery"
          />
          <path d="M475 218V248Q475 260 460 260H80Q65 260 65 245V218M65 218V62" className="metro-feedback" />
          {stations.map((s, i) => (
            <g key={s.title.en}>
              <circle
                cx={s.x}
                cy={s.y}
                r={i === selected ? 13 : 10}
                className={i === selected ? 'metro-stop active' : 'metro-stop'}
              />
              <circle cx={s.x} cy={s.y} r="3" fill="#d5edc2" />
            </g>
          ))}
        </svg>
        {stations.map((s, i) => (
          <button
            key={s.title.en}
            type="button"
            className={`metro-label ${i === selected ? 'active' : ''}`}
            style={{ left: `${(s.x / 540) * 100}%`, top: `${(s.y / 286) * 100}%` }}
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
          >
            {s.title[lang]}
          </button>
        ))}
      </div>
      <div className="metro-legend">
        <span>
          <i />
          {ui.legendEngineering[lang]}
        </span>
        <span>
          <i />
          {ui.legendDelivery[lang]}
        </span>
      </div>
      <div className="cycle-detail" aria-live="polite">
        <span className="eyebrow">0{selected + 1} / 06</span>
        <strong>{stations[selected].title[lang]}</strong>
        <p>{stations[selected].detail[lang]}</p>
      </div>
    </div>
  );
}
