/**
 * Helper to parse various Brazilian and international date/time formats
 * entered by administrators into a valid JavaScript Date object.
 */
export function parseMatchDateTime(dateStr?: string, timeStr?: string): Date | null {
  if (!dateStr || typeof dateStr !== 'string') return null;

  const now = new Date();
  const currentYear = now.getFullYear();

  let hours = 15;
  let minutes = 0;

  // Extract hours and minutes from timeStr
  if (timeStr && typeof timeStr === 'string') {
    const timeMatch = timeStr.match(/(\d{1,2})[:hH.]?(\d{1,2})?/);
    if (timeMatch) {
      hours = parseInt(timeMatch[1], 10) || 0;
      minutes = parseInt(timeMatch[2], 10) || 0;
    }
  }

  const cleanDate = dateStr.trim();

  // 1. ISO format: YYYY-MM-DD or YYYY/MM/DD
  const isoMatch = cleanDate.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (isoMatch) {
    const year = parseInt(isoMatch[1], 10);
    const month = parseInt(isoMatch[2], 10) - 1;
    const day = parseInt(isoMatch[3], 10);
    return new Date(year, month, day, hours, minutes, 0, 0);
  }

  // 2. Brazilian format: DD/MM/YYYY or DD-MM-YYYY or DD.MM.YYYY
  const brMatch = cleanDate.match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/);
  if (brMatch) {
    const day = parseInt(brMatch[1], 10);
    const month = parseInt(brMatch[2], 10) - 1;
    let year = parseInt(brMatch[3], 10);
    if (year < 100) year += 2000;
    return new Date(year, month, day, hours, minutes, 0, 0);
  }

  // 3. Textual date: "15 de Agosto de 2026", "Sábado, 15 de Agosto", "15 de agosto"
  const ptMonths: { [key: string]: number } = {
    jan: 0, janeiro: 0,
    fev: 1, fevereiro: 1,
    mar: 2, marco: 2, março: 2,
    abr: 3, abril: 3,
    mai: 4, maio: 4,
    jun: 5, junho: 5,
    jul: 6, julho: 6,
    ago: 7, agosto: 7,
    set: 8, setembro: 8,
    out: 9, outubro: 9,
    nov: 10, novembro: 10,
    dez: 11, dezembro: 11,
  };

  const dayMatch = cleanDate.match(/(\d{1,2})/);
  const yearMatch = cleanDate.match(/20\d{2}/);

  const lowerDate = cleanDate.toLowerCase();
  let foundMonth: number | null = null;

  for (const [mName, mIdx] of Object.entries(ptMonths)) {
    if (lowerDate.includes(mName)) {
      foundMonth = mIdx;
      break;
    }
  }

  if (dayMatch && foundMonth !== null) {
    const day = parseInt(dayMatch[1], 10);
    const year = yearMatch ? parseInt(yearMatch[0], 10) : currentYear;
    return new Date(year, foundMonth, day, hours, minutes, 0, 0);
  }

  // 4. Try native Date constructor
  const nativeParsed = new Date(cleanDate);
  if (!isNaN(nativeParsed.getTime())) {
    nativeParsed.setHours(hours, minutes, 0, 0);
    return nativeParsed;
  }

  return null;
}

export function calculateTimeRemaining(targetDate: Date | null): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
} {
  if (!targetDate) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const now = new Date().getTime();
  const diff = targetDate.getTime() - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}
