const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const pad = (number) => String(number).padStart(2, '0');

// Local time on purpose: toISOString() can shift the day
export function toDateString(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function parseDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function formatDayMonth(dateString) {
  const date = parseDate(dateString);
  return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

export function formatWeekdayYear(dateString) {
  const date = parseDate(dateString);
  return `${WEEKDAYS[date.getDay()]}, ${date.getFullYear()}`;
}

export function formatDateRange(start, end) {
  const startYear = start.slice(0, 4);
  const endYear = end.slice(0, 4);
  const endText = `${formatDayMonth(end)}, ${endYear}`;
  if (start === end) return endText;
  const startText = startYear === endYear ? formatDayMonth(start) : `${formatDayMonth(start)}, ${startYear}`;
  return `${startText} – ${endText}`;
}

export function countDays(start, end) {
  const toUTC = (dateString) => Date.parse(`${dateString}T00:00:00Z`);
  return Math.round((toUTC(end) - toUTC(start)) / 86400000) + 1;
}

export function keepEndOnOrAfterStart(start, end) {
  return end < start ? start : end;
}
