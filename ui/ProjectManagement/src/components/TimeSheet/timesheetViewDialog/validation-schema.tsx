import * as yup from "yup";
import { FormValues } from "./form-data";

export const ValidationSchema = (t) => {
  return yup.object().shape({
    comments: yup.string().required(t("timeSheet_comments_required")),
  }) as yup.ObjectSchema<FormValues>;
};
