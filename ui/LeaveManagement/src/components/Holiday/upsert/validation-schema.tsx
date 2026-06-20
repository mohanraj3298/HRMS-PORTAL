import * as yup from "yup";
import { validationRegex } from "../../../../../Dashboard/src/common/constant";

export const validationSchema = (t): any => {
  return yup.object({
    eventName: yup
      .string()
      .required(t("holiday_event_name_required"))
      .matches(
        validationRegex.NAME_REGEX,
        t("holiday_event_name_invalid_format")
      ),
    eventDate: yup.date().nullable().required(t("holiday_event_date_required")),
    optional: yup.boolean(),
  });
};
