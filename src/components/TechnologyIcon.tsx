import { useState } from 'react';
import assets from '../content/brand-assets.json';
import type { Skill } from '../content';
import { Icon, type IconName } from './Icon';

const brandAssets: Readonly<Record<string, string>> = assets;
const monochrome = new Set([
  'express',
  'flask',
  'nextjs',
  'github',
  'apachekafka',
  'ansible',
  'prisma',
  'django',
]);

export function TechnologyIcon({ skill, fallback }: { skill: Skill; fallback: IconName }) {
  const source = skill.brand ? brandAssets[skill.brand] : undefined;
  const [failed, setFailed] = useState(false);
  return (
    <span className="technology-icon" aria-hidden="true">
      {source && !failed ? (
        <img
          src={source}
          alt=""
          width={22}
          height={22}
          onError={() => setFailed(true)}
          loading="lazy"
          decoding="async"
          className={monochrome.has(skill.brand ?? '') ? 'brand-monochrome' : undefined}
        />
      ) : (
        <Icon name={fallback} width={18} height={18} />
      )}
    </span>
  );
}
