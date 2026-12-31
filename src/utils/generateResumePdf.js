import { PROFILE } from '../data/profile';
import { EXPERIENCE_ITEMS } from '../data/experience';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';

function escapePdfText(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapText(text, maxChars = 84) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars) {
      if (current) lines.push(current.trim());
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines;
}

export function downloadResumePdf() {
  const ops = [];
  let y = 755;

  const addLine = (text, { font = 'F1', size = 10, gap = 14, indent = 54 } = {}) => {
    if (y < 52) return;
    ops.push(`BT /${font} ${size} Tf ${indent} ${y} Td (${escapePdfText(text)}) Tj ET`);
    y -= gap;
  };

  const addWrapped = (text, opts = {}, maxChars = 84) => {
    const lines = wrapText(text, maxChars);
    lines.forEach((line) => addLine(line, opts));
  };

  addLine(PROFILE.fullName.toUpperCase(), { font: 'F2', size: 18, gap: 20 });
  addLine('UI/UX Designer, Frontend Developer & AI-Powered Full-Stack Developer', {
    font: 'F1',
    size: 11,
    gap: 15,
  });
  addLine(`${PROFILE.location}  |  ${PROFILE.email}  |  ${PROFILE.availability}`, {
    font: 'F1',
    size: 9.5,
    gap: 20,
  });

  addLine('PROFILE', { font: 'F2', size: 11, gap: 14 });
  addWrapped(
    'Passionate about the intersection of design and technology - crafting clean interfaces in Figma, responsive applications with React, and AI-powered full-stack products.',
    { font: 'F1', size: 9.5, gap: 13 },
    88
  );
  y -= 8;

  addLine('EXPERIENCE & ACHIEVEMENTS', { font: 'F2', size: 11, gap: 14 });
  EXPERIENCE_ITEMS.slice(0, 2).forEach((item) => {
    addLine(`${item.role} - ${item.organization} (${item.duration})`, {
      font: 'F2',
      size: 10,
      gap: 13,
    });
    addWrapped(item.description, { font: 'F1', size: 9.2, gap: 12, indent: 62 }, 84);
    addLine(`Focus: ${item.highlights.join(', ')}`, {
      font: 'F1',
      size: 9,
      gap: 14,
      indent: 62,
    });
  });
  y -= 6;

  addLine('SELECTED PROJECTS', { font: 'F2', size: 11, gap: 14 });
  PROJECTS.forEach((p) => {
    addLine(`${p.index}. ${p.title} - ${p.category}`, { font: 'F2', size: 9.8, gap: 12 });
    addWrapped(p.description, { font: 'F1', size: 9, gap: 11.5, indent: 62 }, 84);
    addLine(`Stack: ${p.technologies.join(', ')}`, {
      font: 'F1',
      size: 8.8,
      gap: 13,
      indent: 62,
    });
  });
  y -= 6;

  addLine('CAPABILITIES', { font: 'F2', size: 11, gap: 14 });
  SKILL_CATEGORIES.forEach((cat) => {
    const names = cat.skills.map((s) => s.name).join(', ');
    addWrapped(`${cat.title}: ${names}`, { font: 'F1', size: 9, gap: 12 }, 88);
  });

  const stream = ops.join('\n');
  const objects = [];

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n'
  );
  objects.push(`4 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`);
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Aaqil-Udachankar-Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
