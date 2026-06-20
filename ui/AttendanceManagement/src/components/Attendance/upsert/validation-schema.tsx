import * as yup from "yup";
import { FormValues } from "./field-schema";

export const ValidationSchema = (t) => {
  return yup.object().shape({
    employeeId: yup.string().required(t("employee_employee_id_required")),
    date: yup.string().required(t("attendance_date")),
    type: yup.string().required(t("attendance_type")),
    status: yup
      .string()
      .required(t("attendance_status"))
      .when("type", (type: any, schema) => {
        let typeString = String(type);
        return typeString === "Regular"
          ? schema.oneOf(["Present"], t("attendance_status_present_invalid"))
          : typeString === "Leave"
          ? schema.oneOf(["Absent"], t("attendance_status_absent_invalid"))
          : schema;
      }),
    leaveType: yup.string().when(["type", "status"], {
      is: (type, status) => type === "Leave" && status === "Absent",
      then: () => yup.string().required(t("attendance_leave_type_required")),
      otherwise: () => yup.string().notRequired(),
    }),
    reason: yup.string().when(["type", "status"], {
      is: (type, status) => type === "Leave" && status === "Absent",
      then: () => yup.string().required(t("attendance_leave_reason_required")),
      otherwise: () => yup.string().notRequired(),
    }),
  }) as yup.ObjectSchema<FormValues>;
};
