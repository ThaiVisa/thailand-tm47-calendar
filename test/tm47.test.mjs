import test from 'node:test';
import assert from 'node:assert/strict';
import { isoToDay, dayToIso, tm47DueFromArrival, tm47Window, tm30Deadline } from '../src/index.mjs';

test('tm47DueFromArrival counts arrival as day 1 (90 inclusive days)', () => {
  assert.equal(tm47DueFromArrival('2026-01-01'), '2026-03-31');
  assert.equal(tm47DueFromArrival('2024-01-01'), '2024-03-30'); // leap year
});

test('tm47Window computes 15-before, 7-after, online, and 3-day reminder dates', () => {
  assert.deepEqual(tm47Window('2026-06-15'), {
    dueDate: '2026-06-15',
    inPersonStart: '2026-05-31',
    inPersonEnd: '2026-06-22',
    onlineStart: '2026-05-31',
    onlineEnd: '2026-06-15',
    reminderDate: '2026-06-12',
  });
});

test('tm47Window crosses year boundaries cleanly', () => {
  const w = tm47Window('2027-01-05');
  assert.equal(w.inPersonStart, '2026-12-21');
  assert.equal(w.inPersonEnd, '2027-01-12');
  assert.equal(w.reminderDate, '2027-01-02');
});

test('tm30Deadline adds exact 24 hours in Bangkok local time across month/leap boundaries', () => {
  assert.deepEqual(tm30Deadline('2026-12-31T14:30'), {
    checkInBangkok: '2026-12-31 14:30',
    deadlineBangkok: '2027-01-01 14:30',
    deadlineIso: '2027-01-01T14:30:00+07:00',
  });
  assert.equal(tm30Deadline('2024-02-28 23:59').deadlineBangkok, '2024-02-29 23:59');
});

test('rejects invalid dates and clock times', () => {
  assert.throws(() => isoToDay('2026-02-29'), RangeError);
  assert.throws(() => tm30Deadline('2026-05-01T24:00'), RangeError);
  assert.throws(() => tm30Deadline('2026-05-01'), RangeError);
  assert.equal(dayToIso(isoToDay('2026-12-26')), '2026-12-26');
});
