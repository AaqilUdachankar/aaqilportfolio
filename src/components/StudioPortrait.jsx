import { useState } from 'react';
import { PROFILE } from '../data/profile';

export default function StudioPortrait({ variant = 'hero', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed && PROFILE.portraitUrl) {
    return (
      <img
        src={PROFILE.portraitUrl}
        alt={`${PROFILE.fullName} — UI/UX Designer & Frontend Developer`}
        onError={() => setImgFailed(true)}
        className={`select-none object-contain object-bottom portrait-fade-mask grayscale ${variant === 'dark'
            ? 'brightness-110 contrast-105'
            : 'contrast-105 drop-shadow-[0_18px_34px_rgba(22,24,21,0.18)]'
          } ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex items-center justify-center text-ink ${className}`}
      aria-label={`${PROFILE.fullName} portrait`}
    >
      <span className="font-serif text-5xl italic">A.</span>
    </div>
  );
}
