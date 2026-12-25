/** The one way state changes outside of signals: a typed `Object.assign` onto an object that a runtime owns. */
export function patch<Target extends object>(target: Target, change: Partial<Target>): Target {
  return Object.assign(target, change);
}
