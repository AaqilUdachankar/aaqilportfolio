import { useState } from 'react';
import { PROFILE } from '../data/profile';

export default function StudioPortrait({ variant = 'hero', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed && PROFILE.portraitUrl) {
    return (
      <img
        src={PROFILE.portraitUrl}
        alt={`${PROFILE.fullName} — UI/UX Designer & Frontend Developer`}
        loading="eager"
        decoding={variant === 'hero' ? 'sync' : 'async'}
        fetchPriority={variant === 'hero' ? 'high' : 'auto'}
        onError={() => setImgFailed(true)}
        className={`select-none object-contain object-bottom portrait-fade-mask grayscale ${variant === 'dark' ? 'brightness-110 contrast-105' : 'contrast-105'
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
