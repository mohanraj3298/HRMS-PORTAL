import * as yup from "yup";
import { validationRegex } from "../../../../../Dashboard/src/common/constant";
import { FormValues } from "./form-data";

export const ValidationSchema = (t): any => {
  return yup.object().shape({
    name: yup
      .string()
      .required(t("meta_data_name_required"))
      .matches(validationRegex.NAME_REGEX, t("meta_data_name_invalid_format")),
    collectionItems: yup
      .array()
      .required()
      .of(
        yup.object({
          key: yup.string().required(t("meta_data_key_required")),
          value: yup
            .string()
            .required(t("meta_data_value_required"))
            .when("key", (keydata, schema: any) => {
              if (keydata) {
                return schema.test(
                  "key-unique",
                  t("meta_data_key_unique_validation"),
                  (value) => {
                    return value === keydata[0];
                  }
                );
              }
              return schema;
            }),
        })
      )
      .test((value) => {
        return value.length > 0;
      }),
  }) as yup.ObjectSchema<FormValues>;
};
