import { warned } from '~/features/splash/showing';
import { painted } from '~/utils/time';

// Nothing may move before the epilepsy warning has been read. The scripts are here by then, so the page starts at once.
await warned();

// The prerendered page is complete without scripts, so it gets painted before hydration takes the main thread.
await painted();
