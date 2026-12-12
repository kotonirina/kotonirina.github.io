import { useState } from 'react';
import { profile, ui, type Locale } from '../content';
import { Icon } from './Icon';
export function Contact({ lang }: { lang: Locale }) {
  const [status, setStatus] = useState('');
  const [phoneVisible, setPhoneVisible] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus(ui.copied[lang]);
    } catch {
      setStatus(ui.copyFailed[lang]);
    }
  }
  return (
    <section id="contact" className="shell contact">
      <div>
        <span className="eyebrow contact-label">
          <Icon name="mail" width={18} height={18} />
          05 / CONTACT
        </span>
        <h2>{ui.connect[lang]}</h2>
        <p>{ui.contactBody[lang]}</p>
        <p>
          {profile.location[lang]} · {profile.contract[lang]}
        </p>
      </div>
      <div className="contact-links">
        <div className="email-row">
          <a href={'mailto:' + profile.email}>
            <Icon name="mail" />
            {profile.email}
          </a>
          <button className="icon-button" onClick={copy} aria-label={ui.copy[lang]}>
            <Icon name="copy" />
          </button>
        </div>
        <span className="copy-status" role="status">
          {status}
        </span>
        {phoneVisible ? (
          <a href={'tel:' + profile.phone.replaceAll(' ', '')}>
            <Icon name="phone" />
            {profile.phone}
          </a>
        ) : (
          <button type="button" className="reveal-phone" onClick={() => setPhoneVisible(true)}>
            <Icon name="phone" />
            {ui.showPhone[lang]}
          </button>
        )}
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <Icon name="linkedin" />
          LinkedIn <Icon name="external" />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub <Icon name="external" />
        </a>
      </div>
    </section>
  );
}
