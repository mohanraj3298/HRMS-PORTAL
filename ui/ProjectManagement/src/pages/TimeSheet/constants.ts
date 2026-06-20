import dayjs from "dayjs";
import isLeapYear from "dayjs/plugin/isLeapYear";
import isoWeek from "dayjs/plugin/isoWeek";
import weekOfYear from "dayjs/plugin/weekOfYear";

dayjs.extend(weekOfYear);
dayjs.extend(isLeapYear);
dayjs.extend(isoWeek);

export const getWeekDatesFromDate = (date) => {
  const startOfWeek = dayjs(date).startOf("week");
  let dates: any = [];
  for (let i = 0; i < 7; i++) {
    dates.push(startOfWeek.add(i, "day").format("YYYY-MM-DD"));
  }
  return dates;
};

export const isWeekend = (date) => [0, 6].includes(new Date(date).getDay());

export const daysOfWeek = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

export const tableColumns = [
  "Task ID",
  "Emp ID",
  "Employee Name",
  "Description",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const getBgColor = (workedHours, date, holidays) => {
  const holiday = holidays?.some(
    (holiday: any) => dayjs(holiday.eventDate).format("YYYY-MM-DD") === date
  );

  if (isWeekend(date)) {
    return workedHours > 0 ? "yellow" : "";
  }
  return (holiday && workedHours) > 0 ? "yellow" : "";
};

export const getShortDayName = (day) => {
  if (
    [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ].includes(day)
  ) {
    return day.slice(0, 3);
  }
  return day;
};

export const formatHours = (hours) => {
  return hours.toFixed(2);
};

export const getWeekRangesFromStartOfYear = () => {
  const firstDayOfYear = dayjs().startOf("year");
  const today = dayjs().endOf("day");
  const weekRanges: any = [];

  for (
    let date = firstDayOfYear;
    date.isBefore(today);
    date = date.add(1, "week")
  ) {
    const weekStart = date.startOf("week");
    const weekEnd = date.endOf("week");
    weekRanges.push(
      `${weekStart.format("YYYY/MM/DD")} - ${weekEnd.format("YYYY/MM/DD")}`
    );
  }

  return weekRanges;
};

export const filterDropdownSchema = [
  {
    name: "date",
    label: "Time Period",
    multiple: true,
    fieldtype: "Select",
    isDate: true,
  },
];

export const initialFilterState = {
  date: [],
};

export const getFilterDropdowns = () => ({
  date: getWeekRangesFromStartOfYear().map((range) => ({
    key: range,
    value: range,
  })),
});
