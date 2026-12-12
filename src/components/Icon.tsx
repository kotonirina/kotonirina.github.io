import type { SVGProps } from 'react';
const paths = {
  target:
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12m0 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
  briefcase: 'M3 7h18v14H3zM8 7V3h8v4M3 12h18m-11 0v3h4v-3',
  layers: 'm12 3 10 5-10 5L2 8zm-10 9 10 5 10-5m-20 4 10 5 10-5',
  spark: 'm12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5zM20 2v4m-2-2h4',
  graduation: 'm2 9 10-5 10 5-10 5zm4 2v6c4 3 8 3 12 0v-6m4-2v7',
  workflow: 'M3 3h7v7H3zM14 14h7v7h-7zM10 6h7v8M6 10v7h8',
  check: 'm5 12 4 4L19 6',
  linkedin: 'M4 9v11M4 4v1M9 20V9m0 5c0-7 11-7 11 0v6',
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2c-5 6-5 14 0 20m0-20c5 6 5 14 0 20',
  data: 'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0m0 0v12a8 3 0 1 0 16 0V6M4 12a8 3 0 1 0 16 0',
  network: 'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4H5v4m7-4h7v4',
  tools: 'M3 5h18v14H3zM7 9l3 3-3 3m6 0h4',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  external: 'M7 17 17 7M7 7h10v10',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  moon: 'M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11',
  menu: 'M4 6h16M4 12h16M4 18h16',
  copy: 'M8 8h12v12H8zM16 8V4H4v12h4',
  discover: 'M3 4h18v12H3zM8 21h8m-4-5v5M7 8h10m-10 4h6',
  build: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-16-4 20',
  verify: 'm12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6zM8 12l3 3 5-6',
  deliver: 'M4 12a8 8 0 0 1 14-5l2 2m0-5v5h-5m5 3a8 8 0 0 1-14 5l-2-2m0 5v-5h5',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  phone: 'M5 3h4l2 5-3 2c2 4 4 6 8 8l2-3 4 2v4C12 23 1 12 5 3z',
  location: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
} as const;
export type IconName = keyof typeof paths;
export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  );
}
