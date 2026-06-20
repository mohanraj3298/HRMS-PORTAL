import * as yup from "yup";

export const validationSchema = (t) =>
  yup.object().shape({
    name: yup.string().trim().required(t("project_name_required")),
    description: yup
      .string()
      .trim()
      .required(t("project_description_required")),
    status: yup.string(),
  });
