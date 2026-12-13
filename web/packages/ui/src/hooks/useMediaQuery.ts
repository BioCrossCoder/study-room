"use client";

import { useCallback, useSyncExternalStore } from "react";

export const COMPACT_MEDIA = "(width < 48rem)";

const queries = new Map<string, MediaQueryList>();

function getMediaQuery(query: string) {
  let media = queries.get(query);
  if (!media) {
    media = window.matchMedia(query);
    queries.set(query, media);
  }
  return media;
}

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const media = getMediaQuery(query);
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    [query],
  );
  const getSnapshot = useCallback(() => getMediaQuery(query).matches, [query]);
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
