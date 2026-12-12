import { type Locale, profile, ui } from './content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Expertise } from './components/Expertise';
import { Career } from './components/Career';
import { Technologies } from './components/Technologies';
import { Value } from './components/Value';
import { Contact } from './components/Contact';
import { ScrollButton } from './components/ScrollButton';

export function App({ lang }: { lang: Locale }) {
  return (
    <>
      <a className="skip" href="#main">
        {ui.skip[lang]}
      </a>
      <Header lang={lang} />
      <main id="main">
        <Hero lang={lang} />
        <Expertise lang={lang} />
        <Career lang={lang} />
        <Value lang={lang} />
        <Technologies lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer className="shell footer">
        <span>
          © {profile.name} · {ui.tagline[lang]}
        </span>
        <a href={profile.github}>{ui.footerSource[lang]}</a>
        <a href="#top">{ui.footerTop[lang]} ↑</a>
      </footer>
      <ScrollButton lang={lang} />
    </>
  );
}
