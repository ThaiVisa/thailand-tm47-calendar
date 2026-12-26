# thailand-tm47-calendar

Zero-dependency JavaScript & TypeScript library for calculating **Thailand Immigration TM47 90-day reporting windows** and **TM30 24-hour accommodation notification deadlines** using timezone-safe integer civil-date arithmetic.

- **Online 90-Day Report Reminder (EN / ZH / JA / RU):** [ThaiVisa.net TM47 Tool](https://thaivisa.net/tools/90-day-report/)
- **Online TM30 24-Hour Timer:** [ThaiVisa.net TM30 Tool](https://thaivisa.net/tools/tm30/)

## Usage

```js
import { tm47DueFromArrival, tm47Window, tm30Deadline } from 'thailand-tm47-calendar';

const due = tm47DueFromArrival('2026-01-01'); // "2026-03-31" (90 inclusive days)
console.log(tm47Window(due));
// {
//   dueDate: "2026-03-31",
//   inPersonStart: "2026-03-16",
//   inPersonEnd: "2026-04-07",
//   onlineStart: "2026-03-16",
//   onlineEnd: "2026-03-31",
//   reminderDate: "2026-03-28"
// }

console.log(tm30Deadline('2026-12-31T14:30'));
// { checkInBangkok: "2026-12-31 14:30", deadlineBangkok: "2027-01-01 14:30", deadlineIso: "2027-01-01T14:30:00+07:00" }
```

## Running Tests

```bash
npm test
```

## License

MIT © [ThaiVisa.net](https://thaivisa.net/)
