import { useEffect, useState } from 'react';

// Mounted (and therefore downloaded) only while `active`, so nothing loads until needed.
export default function PreviewVideo({ src, active }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { if (!active) setReady(false); }, [active]);
  if (!active || !src) return null;
  return (
    <video
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      tabIndex={-1}
      aria-hidden="true"
      onPlaying={() => setReady(true)}
    />
  );
}
