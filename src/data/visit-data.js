// Remember, Sunday is always first in Javascript because it starts with 0
export const hours = [
  { day: "Sunday", open: 600, close: 960, label: "10:00 AM – 4:00 PM" },
  { day: "Monday", open: 720, close: 1020, label: "12:00 PM – 5:00 PM" },
  { day: "Tuesday", open: null, close: null, label: "Closed" },
  { day: "Wednesday", open: null, close: null, label: "Closed" },
  { day: "Thursday", open: 600, close: 1080, label: "10:00 AM – 6:00 PM" },
  { day: "Friday", open: 600, close: 1080, label: "10:00 AM – 6:00 PM" },
  { day: "Saturday", open: 600, close: 960, label: "10:00 AM – 4:00 PM" },
];

// Checks the calendar date in Virginia Beach for a holiday.
export function isHoliday(year, month, day) {
  const firstOfNovember = new Date(Date.UTC(year, 10, 1)).getUTCDay();

  // Thanksgiving = fourth Thursday in November.
  const thanksgiving = 22 + ((4 - firstOfNovember + 7) % 7);

  return (
    (month === 1 && day === 1) ||
    (month === 7 && day === 4) ||
    (month === 11 && day === thanksgiving) ||
    (month === 12 && day === 24) ||
    (month === 12 && day === 25)
  );
}
