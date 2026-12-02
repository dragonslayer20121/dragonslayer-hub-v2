import { useCallback, useEffect, useRef, useState } from "react";

const ON_KEY = "dragonslayerAmbientMusic";
const VOLUME_KEY = "dragonslayerAmbientVolume";
const POSITION_KEY = "dragonslayerAmbientPosition";

export function useAmbientMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [enabled, setEnabled] = useState(() => localStorage.getItem(ON_KEY) === "on");
  const [volume, setVolume] = useState(() => {
    const value = Number(localStorage.getItem(VOLUME_KEY) ?? 35);
    return Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 35;
  });
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const audio = new Audio("/assets/dragonslayer-dark-ambient.mp3");
    audio.loop = true;
    audio.preload = "metadata";
    audio.volume = volume / 100;
    audioRef.current = audio;

    const restore = () => {
      const position = Number(sessionStorage.getItem(POSITION_KEY) || 0);
      if (Number.isFinite(position) && position > 0 && position < audio.duration) audio.currentTime = position;
      if (localStorage.getItem(ON_KEY) === "on") audio.play().catch(() => setEnabled(false));
    };
    const onError = () => { setMissing(true); setEnabled(false); };
    const savePosition = () => {
      if (!audio.paused && Number.isFinite(audio.currentTime)) sessionStorage.setItem(POSITION_KEY, String(audio.currentTime));
    };
    audio.addEventListener("loadedmetadata", restore);
    audio.addEventListener("error", onError);
    window.addEventListener("pagehide", savePosition);
    return () => {
      savePosition();
      window.removeEventListener("pagehide", savePosition);
      audio.removeEventListener("loadedmetadata", restore);
      audio.removeEventListener("error", onError);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
    localStorage.setItem(VOLUME_KEY, String(volume));
  }, [volume]);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setEnabled(false);
      localStorage.setItem(ON_KEY, "off");
      sessionStorage.removeItem(POSITION_KEY);
      return;
    }
    try {
      await audio.play();
      setEnabled(true);
      setMissing(false);
      localStorage.setItem(ON_KEY, "on");
    } catch {
      setEnabled(false);
      setMissing(true);
      localStorage.setItem(ON_KEY, "off");
    }
  }, []);

  return { enabled, volume, setVolume, toggle, missing };
}
