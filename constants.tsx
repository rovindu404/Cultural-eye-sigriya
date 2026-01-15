
import { PerformanceAct, ArtisanMask, Review } from './types';

export const PERFORMANCES: PerformanceAct[] = [
  {
    id: 'magul-bera',
    title: 'Magul Bera',
    description: 'The sacred sound of the ceremonial drums, echoing through the jungle air to welcome the legend.',
    imageUrl: 'https://images.unsplash.com/photo-1620619767323-b95a89183081?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'kandyan-dance',
    title: 'Kandyan Dance (Ves)',
    description: 'The highest form of traditional dance, showcasing agility, power, and the iconic silver headgear.',
    imageUrl: 'https://images.unsplash.com/photo-1543329049-7c156170d473?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fire-walking',
    title: 'Fire Walking',
    description: 'A breathtaking display of faith and devotion as dancers stride across glowing embers.',
    imageUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd458ad20?auto=format&fit=crop&q=80&w=800'
  }
];

export const ARTISAN_MASKS: ArtisanMask[] = [
  {
    id: 'gini-raksha',
    name: 'Gini Raksha',
    meaning: 'The Fire Demon. Representing anger and heat, it is believed to provide protection against evil and illness.',
    imageUrl: 'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'naga-raksha',
    name: 'Naga Raksha',
    meaning: 'The Cobra Demon. Characterized by cobra hoods, it symbolizes power and wards off enemies.',
    imageUrl: 'https://images.unsplash.com/photo-1642232128711-2092bc200a74?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'gurulu-raksha',
    name: 'Gurulu Raksha',
    meaning: 'The Bird Demon. Representing the mythical Garuda, it provides protection from snake bites.',
    imageUrl: 'https://images.unsplash.com/photo-1642232128825-f377df49964a?auto=format&fit=crop&q=80&w=600'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    user: 'Sarah M.',
    rating: 5,
    comment: 'The fire walking finale was absolutely stunning. A must-see in Sigiriya!',
    platform: 'TripAdvisor'
  },
  {
    id: '2',
    user: 'James Wilson',
    rating: 5,
    comment: 'Impeccable performance and the storytelling really brings the history to life.',
    platform: 'Google'
  }
];
