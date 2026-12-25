import { CARS } from '~/content/cars';

/** The sections of the page, in the order of the flight. */
export const NAVIGATION = [
  {
    id: 'work',
    icon: 'M5 4H19V17H5ZM5 11H19M8 21L6 17M16 21L18 17',
    badge: { count: CARS.length, label: `${CARS.length} projects` },
  },
  { id: 'stack', icon: 'M5 18L12 5L19 18ZM5 18H5.1M12 5H12.1M19 18H19.1' },
  { id: 'jobs', icon: 'M3 6L21 14M8 8V20M16 12V20' },
  { id: 'about', icon: 'M8 4H16V11H8ZM4 20V15H20V20' },
  { id: 'contact', icon: 'M3 6H21V18H3ZM3 6L12 13L21 6' },
];
