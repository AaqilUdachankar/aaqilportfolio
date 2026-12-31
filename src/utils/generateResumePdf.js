import { PROFILE } from '../data/profile';

export function downloadResumePdf() {
  if (!PROFILE.resumeUrl) return;
  const link = document.createElement('a');
  link.href = PROFILE.resumeUrl;
  link.download = PROFILE.resumeFileName || 'Aaqil_Udachankar_Resume.pdf';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
