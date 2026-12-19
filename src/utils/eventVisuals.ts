import type { CamporaEvent } from '../types/campora';

export function getEventVisualPath(event: Pick<CamporaEvent, 'posterPath' | 'clubId' | 'domain'>): string {
  if (event.posterPath) return event.posterPath;

  if (event.domain === 'gaming') return '/generated/gaming-arena.jpg';
  if (event.domain === 'sports') return '/generated/sports-stadium.jpg';
  if (event.domain === 'festival' || event.domain === 'party') {
    return event.clubId === 'menace' ? '/generated/menace-dance.jpg' : '/generated/festival-lights.jpg';
  }

  switch (event.clubId) {
    case 'ecell':
      return '/generated/ecell-startup.jpg';
    case 'mitaero':
      return '/generated/aero-drone.jpg';
    case 'gfg':
    case 'girlscript':
    case 'gdg':
      return '/generated/coding-matrix.jpg';
    case 'menace':
      return '/generated/menace-dance.jpg';
    case 'mac':
      return '/generated/mac-culture.jpg';
    case 'goonj':
      return '/generated/festival-lights.jpg';
    case 'nss':
    case 'kartavya':
      return '/generated/social-community.jpg';
    default:
      return '/generated/coding-matrix.jpg';
  }
}
