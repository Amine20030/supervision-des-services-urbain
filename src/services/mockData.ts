import { Report } from '../types';

export const mockReports: Report[] = [
  {
    id: 'RPT-001',
    title: 'Pothole on Boulevard Zerktouni',
    description: 'Deep pothole causing traffic slowing down.',
    category: 'road',
    location: {
      lat: 33.589886,
      lng: -7.603869,
      address: 'Boulevard Zerktouni',
      city: 'Casablanca'
    },
    status: 'pending',
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    userId: 'USR-123',
    votes: 12
  },
  {
    id: 'RPT-002',
    title: 'Broken Street Light',
    description: 'Street light is out for 3 days.',
    category: 'light',
    location: {
      lat: 33.5925,
      lng: -7.6329,
      address: 'Anfa',
      city: 'Casablanca'
    },
    status: 'in_progress',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    userId: 'USR-456',
    votes: 5
  },
  {
    id: 'RPT-003',
    title: 'Trash accumulation',
    description: 'Garbage bins overflowing',
    category: 'waste',
    location: {
      lat: 33.5855,
      lng: -7.6012,
      address: 'Gauthier',
      city: 'Casablanca'
    },
    status: 'resolved',
    createdAt: new Date(Date.now() - 500000000).toISOString(),
    updatedAt: new Date(Date.now() - 100000000).toISOString(),
    userId: 'USR-789',
    votes: 40
  }
];
