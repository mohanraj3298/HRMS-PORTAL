import * as yup from "yup";

export const validationSchema = (t, role, Role): any => {
  return role === Role.Employee
    ? yup.object({
        leaveTypeId: yup.string().required(t("leave_type_id_required")),
        dateFrom: yup.date().nullable().required(t("leave_from_date_required")),
        dateTo: yup
          .date()
          .nullable()
          .required(t("leave_to_date_required"))
          .when("dateFrom", (startDate, schema) => {
            if (startDate) {
              return schema.test(
                "isAfterDay",
                t("leave_to_date_invalid_format"),
                (value) => {
                  return startDate[0] <= value;
                }
              );
            }
            return schema;
          }),
        reason: yup.string().trim().required(t("leave_reason_required")),
      })
    : yup.object({
        status: yup.string().required(t("status_required")),
        additionalComment: yup
          .string()
          .trim()
          .when("status", {
            is: (val) => val == "Rejected",
            then: (schema) =>
              schema.required(t("leave_additional_comment_required")),
            otherwise: (schema) => schema.notRequired(),
          }),
      });
};
