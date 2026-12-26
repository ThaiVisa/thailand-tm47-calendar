// @ts-self-types="../index.d.ts"
const MS_PER_DAY = 86_400_000;

/** Convert an ISO calendar date string ("YYYY-MM-DD") to an integer UTC day index. */
export function isoToDay(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new RangeError(`Invalid ISO date: ${iso}`);
  }
  const [y, m, d] = iso.split('-').map(Number);
  if (y < 2000 || y > 2099) throw new RangeError(`Year out of range (2000-2099): ${iso}`);
  const ms = Date.UTC(y, m - 1, d);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) {
    throw new RangeError(`Non-existent calendar date: ${iso}`);
  }
  return ms / MS_PER_DAY;
}

/** Convert an integer UTC day index back to an ISO calendar date string ("YYYY-MM-DD"). */
export function dayToIso(day) {
  if (!Number.isSafeInteger(day)) throw new RangeError(`Invalid day index: ${day}`);
  return new Date(day * MS_PER_DAY).toISOString().slice(0, 10);
}

/**
 * Estimate the 90th inclusive day from an arrival or last TM47 filing date.
 * Arrival/filing day counts as day 1, so day 90 is dayIndex + 89.
 */
export function tm47DueFromArrival(arrivalIso) {
  return dayToIso(isoToDay(arrivalIso) + 89);
}

/**
 * Compute official Thailand Immigration TM47 90-day reporting windows around a due date.
 * In-person: 15 days before through 7 days after due date.
 * Online portal: 15 days before through due date.
 * Reminder: 3 days before due date.
 */
export function tm47Window(dueDateIso) {
  const due = isoToDay(dueDateIso);
  return {
    dueDate: dueDateIso,
    inPersonStart: dayToIso(due - 15),
    inPersonEnd: dayToIso(due + 7),
    onlineStart: dayToIso(due - 15),
    onlineEnd: dueDateIso,
    reminderDate: dayToIso(due - 3),
  };
}

/**
 * Compute the 24-hour TM30 accommodation notification deadline in Bangkok time (UTC+07:00).
 * Accepts "YYYY-MM-DDTHH:mm" or "YYYY-MM-DD HH:mm".
 */
export function tm30Deadline(checkInBangkokIso) {
  if (typeof checkInBangkokIso !== 'string') {
    throw new RangeError('Invalid TM30 check-in timestamp');
  }
  const m = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}):(\d{2})$/.exec(checkInBangkokIso.trim());
  if (!m) throw new RangeError(`Expected YYYY-MM-DDTHH:mm or YYYY-MM-DD HH:mm, got: ${checkInBangkokIso}`);
  const day = isoToDay(m[1]);
  const hh = Number(m[2]);
  const mm = Number(m[3]);
  if (hh > 23 || mm > 59) throw new RangeError(`Invalid clock time: ${m[2]}:${m[3]}`);
  const nextDate = dayToIso(day + 1);
  const timePart = `${m[2]}:${m[3]}`;
  return {
    checkInBangkok: `${m[1]} ${timePart}`,
    deadlineBangkok: `${nextDate} ${timePart}`,
    deadlineIso: `${nextDate}T${timePart}:00+07:00`,
  };
}
