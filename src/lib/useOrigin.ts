import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getSnapshot = () => window.location.origin;
const getServerSnapshot = () => "";

// Returns "" on the server and during the first client render (matching, to
// avoid a hydration mismatch), then the real origin once mounted in the browser.
export function useOrigin() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
