"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type PlaybackState = "starting" | "playing" | "blocked" | "error";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playbackState, setPlaybackState] =
    useState<PlaybackState>("starting");

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setPlaybackState("playing");
    } catch (error) {
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setPlaybackState("blocked");
        return;
      }

      console.error("Could not play the birthday song", error);
      setPlaybackState("error");
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let active = true;
    void audio
      .play()
      .then(() => {
        if (active) setPlaybackState("playing");
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof DOMException && error.name === "NotAllowedError") {
          setPlaybackState("blocked");
          return;
        }

        console.error("Could not play the birthday song", error);
        setPlaybackState("error");
      });

    return () => {
      active = false;
      audio.pause();
    };
  }, []);

  return (
    <>
      <div className="music-player">
        <div className="music-track">
          <span className="music-icon" aria-hidden="true">
            ♫
          </span>
          <div>
            <strong>Selamat Ulang Tahun</strong>
            <span>Jamrud</span>
          </div>
        </div>
        <audio
          ref={audioRef}
          autoPlay
          loop
          preload="auto"
          aria-label="Jamrud - Selamat Ulang Tahun"
        >
          <source src="/jamrud-selamat-ulang-tahun.mp3" type="audio/mpeg" />
        </audio>
      </div>
      {playbackState === "blocked" && (
        <button className="music-start-button" onClick={startPlayback}>
          Ketuk untuk memutar musik
        </button>
      )}
      {playbackState === "error" && (
        <p className="music-caption">Musik gagal diputar. Coba muat ulang halaman.</p>
      )}
    </>
  );
}
