import { useCallback, useState } from "react";

const VOLUME_KEY = "dragonslayerAmbientVolume";

/* Background music is intentionally unavailable until a licensed track is added. */
export function useAmbientMusic() {
  const [volume, setVolumeState] = useState(() => {
    const value = Number(localStorage.getItem(VOLUME_KEY) ?? 35);
    return Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 35;
  });
  const setVolume = useCallback((value: number) => {
    const next = Math.max(0, Math.min(100, value));
    setVolumeState(next);
    localStorage.setItem(VOLUME_KEY, String(next));
  }, []);
  const toggle = useCallback(() => {}, []);
  return { enabled: false, volume, setVolume, toggle, missing: true };
}
