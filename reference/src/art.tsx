import bagSource from './assets/art/bag.svg?raw';
import cupSource from './assets/art/cup.svg?raw';
import topoSource from './assets/art/topo.svg?raw';

const sources = {
  bag: bagSource,
  cup: cupSource,
  topo: topoSource
} as const;

export type ArtName = keyof typeof sources;

interface ArtProps {
  name: ArtName;
  className?: string;
}

export function Art({ name, className }: ArtProps) {
  return (
    <span
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: sources[name] }}
    />
  );
}
