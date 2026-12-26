export interface Tm47Window {
  /** Official 90-day report due date on the TM47 receipt (YYYY-MM-DD). */
  dueDate: string;
  /** Earliest in-person filing date (15 days before dueDate). */
  inPersonStart: string;
  /** Latest in-person filing date without late fine (7 days after dueDate). */
  inPersonEnd: string;
  /** Earliest online TM47 portal filing date (15 days before dueDate). */
  onlineStart: string;
  /** Latest online TM47 portal filing date (on dueDate). */
  onlineEnd: string;
  /** Recommended advance reminder date (3 days before dueDate). */
  reminderDate: string;
}

export interface Tm30Deadline {
  /** Check-in timestamp in Bangkok local time (YYYY-MM-DD HH:mm). */
  checkInBangkok: string;
  /** 24-hour legal notification deadline in Bangkok local time (YYYY-MM-DD HH:mm). */
  deadlineBangkok: string;
  /** ISO-8601 timestamp with +07:00 offset. */
  deadlineIso: string;
}

export declare function isoToDay(iso: string): number;
export declare function dayToIso(day: number): string;
export declare function tm47DueFromArrival(arrivalIso: string): string;
export declare function tm47Window(dueDateIso: string): Tm47Window;
export declare function tm30Deadline(checkInBangkokIso: string): Tm30Deadline;
