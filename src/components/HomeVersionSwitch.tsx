"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { VersionToggle } from "@/components/VersionToggle";
import {
  parseHomeVersion,
  persistHomeVersion,
  readHomeVersion,
  subscribeHomeVersion,
  writeHomeVersion,
  type HomeVersion,
} from "@/lib/home-version";

function getServerSnapshot(): HomeVersion {
  return 1;
}

export function HomeVersionSwitch({ v1, v2 }: { v1: ReactNode; v2: ReactNode }) {
  const version = useSyncExternalStore(subscribeHomeVersion, readHomeVersion, getServerSnapshot);

  useEffect(() => {
    const fromUrl = parseHomeVersion(new URLSearchParams(window.location.search).get("v"));
    if (fromUrl) persistHomeVersion(fromUrl);
  }, [version]);

  return (
    <>
      <div className="pb-16">{version === 2 ? v2 : v1}</div>
      <VersionToggle version={version} onChange={writeHomeVersion} />
    </>
  );
}
