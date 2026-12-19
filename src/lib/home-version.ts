export type HomeVersion = 1 | 2;

export const HOME_VERSION_STORAGE_KEY = "alexdwu3-home-version";
export const HOME_VERSION_EVENT = "alexdwu3-home-version";

export function parseHomeVersion(value: string | null | undefined): HomeVersion | null {
  if (value === "1" || value === "2") return Number(value) as HomeVersion;
  return null;
}

export function readHomeVersion(): HomeVersion {
  if (typeof window === "undefined") return 1;

  const fromUrl = parseHomeVersion(new URLSearchParams(window.location.search).get("v"));
  if (fromUrl) return fromUrl;

  try {
    const stored = parseHomeVersion(window.localStorage.getItem(HOME_VERSION_STORAGE_KEY));
    if (stored) return stored;
  } catch {
    // Private mode or blocked storage should fall through to the default.
  }

  return 1;
}

export function persistHomeVersion(version: HomeVersion) {
  try {
    window.localStorage.setItem(HOME_VERSION_STORAGE_KEY, String(version));
  } catch {
    // Ignore quota / private-mode failures; the URL still carries the choice.
  }
}

export function writeHomeVersion(version: HomeVersion) {
  persistHomeVersion(version);

  const url = new URL(window.location.href);
  url.searchParams.set("v", String(version));
  window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new Event(HOME_VERSION_EVENT));
}

export function subscribeHomeVersion(onStoreChange: () => void) {
  const onChange = () => onStoreChange();
  window.addEventListener("popstate", onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener(HOME_VERSION_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener(HOME_VERSION_EVENT, onChange);
  };
}
