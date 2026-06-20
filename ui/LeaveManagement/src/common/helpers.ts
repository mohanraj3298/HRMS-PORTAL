import dayjs from "dayjs";

export const convertDateFormat = (date: Date, format: string) =>
  dayjs(date).format(format);

export const isLeapYear = (year) => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};
