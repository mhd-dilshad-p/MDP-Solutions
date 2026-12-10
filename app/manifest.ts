import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MDP Solutions — Flutter Apps & Websites',
    short_name: 'MDP Solutions',
    description:
      'Flutter mobile apps, responsive websites, and admin dashboards built end to end by Mohammed Dilshad P in Kerala, India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FBFCF8',
    theme_color: '#103B2B',
    icons: [
      {
        src: '/brand/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/brand/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
