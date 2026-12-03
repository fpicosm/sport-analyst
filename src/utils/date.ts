import { DateInput, date as dateUtils } from "quasar";

export function startOfDay(day: DateInput) {
  return dateUtils.adjustDate(day, {
    hours: 6,
    minutes: 0,
    seconds: 0,
    milliseconds: 0,
  });
}

export function endOfDay(day: DateInput) {
  return dateUtils.subtractFromDate(
    startOfDay(dateUtils.addToDate(day, { days: 1 })),
    { milliseconds: 1 },
  );
}
