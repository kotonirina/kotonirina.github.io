import { renderToString } from 'react-dom/server';
import { App } from './App';
import { profile, type Locale } from './content';

export function render(lang: Locale) {
  return {
    html: renderToString(<App lang={lang} />),
    title: `${profile.name} | ${profile.role[lang]}`,
    description: profile.intro[lang],
    name: profile.name,
    role: profile.role[lang],
    site: profile.site,
    github: profile.github,
    linkedin: profile.linkedin,
  };
}
