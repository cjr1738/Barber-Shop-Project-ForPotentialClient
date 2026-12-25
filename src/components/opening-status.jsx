"use client";

import { useEffect, useState } from "react";
import { hours, isHoliday } from "../data/visit-data";

const holidayLabel = "Closed for holiday";
const mondayFirst = [...hours.slice(1), hours[0]];

// Reads the current date and time in Virginia Beach.
function getVirginiaBeachTime() {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(new Date());
  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
    minutes: Number(values.hour) * 60 + Number(values.minute),
  };
}

// Converts minutes after midnight into a readable time.
function formatTime(minutes) {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const period = hour >= 12 ? "PM" : "AM";
  const twelveHour = hour % 12 || 12;

  return `${twelveHour}:${String(minute).padStart(2, "0")} ${period}`;
}

// Checks every date in the Virginia Beach week, starting on Monday.
function getWeekHours(now) {
  const today = new Date(Date.UTC(now.year, now.month - 1, now.day));
  const daysSinceMonday = (today.getUTCDay() + 6) % 7;

  return mondayFirst.map(({ day, label }, index) => {
    const date = new Date(Date.UTC(now.year, now.month - 1, now.day - daysSinceMonday + index));
    const holiday = isHoliday(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());

    return { day, label: holiday ? holidayLabel : label };
  });
}

// Finds today's status or the next opening day.
function getStatus(now) {
  const today = new Date(Date.UTC(now.year, now.month - 1, now.day));
  const todayIndex = today.getUTCDay();
  const todayHours = hours[todayIndex];

  const holiday = isHoliday(now.year, now.month, now.day);
  const closedLabel = holiday ? holidayLabel : "Closed";
  const openToday = todayHours.open !== null && !holiday;

  if (
    openToday &&
    now.minutes >= todayHours.open &&
    now.minutes < todayHours.close
  ) {
    return {
      day: todayHours.day,
      open: true,
      message: `Open Now · Closes at ${formatTime(todayHours.close)}`,
    };
  }

  // Check today first, then look ahead for the next open day.
  for (let offset = 0; offset <= 7; offset++) {
    const date = new Date(Date.UTC(now.year, now.month - 1, now.day + offset));
    const nextHours = hours[date.getUTCDay()];

    if (nextHours.open === null) continue;

    if (isHoliday(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate())) {
      continue;
    }

    if (offset === 0 && now.minutes >= nextHours.open) continue;

    const openingDay = offset === 0 ? "today" : nextHours.day;

    return {
      day: todayHours.day,
      open: false,
      message: `${closedLabel} · Opens ${openingDay} at ${formatTime(nextHours.open)}`,
    };
  }

  return {
    day: todayHours.day,
    open: false,
    message: closedLabel,
  };
}

export default function OpeningStatus() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    function updateStatus() {
      const now = getVirginiaBeachTime();
      setStatus({ ...getStatus(now), week: getWeekHours(now) });
    }

    updateStatus();
    const interval = setInterval(updateStatus, 60_000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <p role="status" aria-live="polite" aria-atomic="true">
        {status ? status.message : "Checking current hours…"}
      </p>

      <ul role="list" aria-label="This week’s business hours, Eastern time">
        {(status?.week ?? mondayFirst).map(({ day, label }) => (
          <li key={day} aria-current={status?.day === day ? "date" : undefined}>
            <span>{day}{status?.day === day && " (Today)"}</span>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
