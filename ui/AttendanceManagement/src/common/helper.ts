import dayjs from "dayjs";
import { VIEW_DATE_FORMAT } from "../../../Dashboard/src/common/constant";

export const convertToDateFormat = (value: any) => {
  return value ? dayjs(value).format(VIEW_DATE_FORMAT).toString() : null;
};

export const convertDateFormat = (date: Date, format: string) =>
  dayjs(date).format(format);

export const isLeapYear = (year) => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};
