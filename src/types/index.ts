export interface Dinosaur {
  id: string;
  name: string;
  scientificName: string;
  period: string;
  diet: string;
  habitat: string;
  description: string;
  image: string;
  stats?: {
    height?: number;
    weight?: number;
    speed?: number;
  };
}

export const DIET_ICONS: Record<string, string> = {
  carnivore: '🥩',
  herbivore: '🌿',
  omnivore: '🥬',
};

export const HABITAT_ICONS: Record<string, string> = {
  terrestrial: '🌋',
  aquatic: '🌊',
  aerial: '☁️',
};

export const PERIOD_COLORS: Record<string, string> = {
  Triassic: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  Jurassic: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  Cretaceous: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
};

export function formatNumber(num?: number): string {
  if (!num) return 'N/A';
  return num.toLocaleString();
}
