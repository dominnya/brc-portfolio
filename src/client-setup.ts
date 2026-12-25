import { painted } from '~/utils/time';

// The prerendered page is complete without scripts, so it gets painted before hydration takes the main thread.
await painted();
