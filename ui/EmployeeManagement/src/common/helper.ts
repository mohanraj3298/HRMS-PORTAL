import dayjs from "dayjs";
import { VIEW_DATE_FORMAT } from "../../../Dashboard/src/common/constant";

export const convertToDateFormat = (value: any) => {
  return value ? dayjs(value).format(VIEW_DATE_FORMAT).toString() : null;
};
