"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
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
  const [headerHeight, setHeaderHeight] = useState(57);

  useEffect(() => {
    const fromUrl = parseHomeVersion(new URLSearchParams(window.location.search).get("v"));
    if (fromUrl) persistHomeVersion(fromUrl);
  }, [version]);

  useEffect(() => {
    const header = document.getElementById("site-header");
    if (!header) return;
    const update = () => setHeaderHeight(header.offsetHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="sticky z-30 border-b border-line/70 bg-canvas/90 backdrop-blur-md" style={{ top: headerHeight }}>
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Layout</p>
          <VersionToggle version={version} onChange={writeHomeVersion} />
        </div>
      </div>
      {version === 2 ? v2 : v1}
    </>
  );
}
