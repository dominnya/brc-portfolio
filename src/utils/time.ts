/** Resolves after `delay` milliseconds. */
export function pause(delay = 0): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, delay));
}

/** Resolves once the browser has painted what is on its way. */
export function painted(): Promise<void> {
  return new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve)));
}
