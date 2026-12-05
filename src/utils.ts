import Logger from 'js-logger';

export function isValidISODate(date: string) {
  const regex = /^\d{4}-\d{2}-\d{2}$/;

  if (!regex.test(date)) return false;
  const [year, month, day] = date.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);

  // 4. Verify no calendar rollover occurred
  return (
    dateObj.getFullYear() === year &&
    dateObj.getMonth() === month - 1 &&
    dateObj.getDate() === day
  );
}

export function getISOToday() {
  const date = new Date();

  const day =
    date.getDate() < 10 ? `0${date.getDate()}` : date.getDate().toString();

  return `${date.getFullYear()}-${date.getMonth() + 1}-${day}`;
}

const isoDateRegex = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;

export function getApiDateString(date: string) {
  if (isoDateRegex.test(date)) {
    const removeDash = date.replaceAll('-', '');
    const result = removeDash.slice(2);

    return result;
  } else {
    Logger.warn('getApiDateString invalid date', date);

    return null;
  }
}
