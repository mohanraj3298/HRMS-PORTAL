import * as yup from "yup";
import { validationRegex } from "../../../../../Dashboard/src/common/constant";

export const validationSchema = (t): any => {
  return yup.object({
    leaveType: yup.string().required(t("leave_type_required")),
    leaveDaysCount: yup
      .string()
      .required(t("leave_type_leave_days_count_required"))
      .matches(
        validationRegex.NUMBER_REGEX,
        t("leave_type_leave_days_count_invalid_format")
      ),
  });
};
