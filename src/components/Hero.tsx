import { profile, ui, type Locale } from '../content';
import { Lifecycle } from './Lifecycle';
import { Icon } from './Icon';
export function Hero({ lang }: { lang: Locale }) {
  return (
    <section className="hero shell" id="top">
      <div className="hero-copy">
        <p className="hello">
          {ui.hello[lang]}
          <strong className="name">{profile.name}</strong>.
        </p>
        <p className="role">{profile.role[lang]}</p>
        <h1>{profile.headline[lang]}</h1>
        <p className="intro">{profile.intro[lang]}</p>
        <div className="actions">
          <a className="button primary" href="#contact">
            {ui.contact[lang]}
            <Icon name="arrow" />
          </a>
          <a className="button secondary" href="#experience">
            {ui.work[lang]}
          </a>
        </div>
        <div className="hero-meta">
          <span>
            <Icon name="location" />
            {profile.location[lang]}
          </span>
          <span>{profile.contract[lang]}</span>
          <span>{profile.workMode[lang]}</span>
          <span>{profile.languages[lang]}</span>
        </div>
      </div>
      <Lifecycle lang={lang} />
      <div className="sector-strip">
        <span className="eyebrow">{ui.industries[lang]}</span>
        <ul>
          {ui.sectors.map((sector) => (
            <li key={sector.en}>{sector[lang]}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
