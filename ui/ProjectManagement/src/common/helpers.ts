import dayjs from "dayjs";

export const convertDateFormat = (date: Date, format: string) =>
  dayjs(date).format(format);
