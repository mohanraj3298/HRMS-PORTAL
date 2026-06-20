import dayjs from "dayjs";
import * as yup from "yup";

export const validationSchema = (t, role: string, isUpdate, Role): any => {
  let baseSchema = {
    name: yup.string().trim().required(t("task_name_required")),
    sprintId: yup.string().trim(),
    description: yup.string().trim().required(t("task_description_required")),
    startDate: yup
      .mixed()
      .test(
        "isValid",
        t("task_start_date_required"),
        (value: any) => value === null || dayjs(value).isValid()
      )
      .required(t("task_start_date_required")),
    endDate: yup
      .mixed()
      .test(
        "isValid",
        t("task_end_date_required"),
        (value: any) => value === null || dayjs(value).isValid()
      )
      .required(t("task_end_date_required"))
      .when("startDate", (startDate: any, schema) =>
        startDate
          ? schema.test(
              "isAfterStartDate",
              t("task_end_date_invalid_format"),
              function (value: any) {
                return !value || dayjs(value).isAfter(dayjs(startDate));
              }
            )
          : schema
      ),
    priority: yup.string().required(t("task_priority_required")),
  };

  return role !== Role.Employee
    ? yup.object(baseSchema).concat(
        yup.object(
          isUpdate
            ? { status: yup.string().required(t("status_required")) }
            : {
                projectId: yup.string().required(t("task_project_id_required")),
              }
        )
      )
    : yup.object({
        status: yup.string().required(t("status_required")),
        notes: yup.string().trim(),
      });
};
