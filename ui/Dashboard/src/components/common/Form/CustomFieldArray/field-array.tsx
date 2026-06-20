import { Button, Grid } from "@mui/material";
import React from "react";
import { useFieldArray } from "react-hook-form";
import { useTranslation } from "react-i18next";
import FormFields from "../form-fields";

interface IFieldArrayProps {
  form: any;
  fieldArrays: any;
  name?: string | any;
  initialValues?: any;
}

const FieldArray = ({
  form,
  name,
  fieldArrays,
  initialValues,
}: IFieldArrayProps) => {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: name,
  });
  const { t } = useTranslation();

  return (
    <React.Fragment key={name}>
      {fields?.map((item, fieldIndex) => (
        <Grid item key={fieldIndex} container spacing={2}>
          {fieldArrays?.map((subField: any) => (
            <FormFields
              key={`${name}.${fieldIndex}.${subField?.name}`}
              fieldProperties={{
                ...subField,
                name: `${name}.${fieldIndex}.${subField.name}`,
              }}
              subFieldQueryKey={subField.subFieldQueryKey}
              form={form}
            />
          ))}
          <Grid item xs={12} container justifyContent="flex-end">
            <Button
              sx={{ width: "200px", height: "40px" }}
              onClick={() => remove(fieldIndex)}
              color="error"
              variant="contained"
            >
              {`${t("remove")} ${name}`}
            </Button>
          </Grid>
        </Grid>
      ))}
      <Grid item xs={12} container justifyContent="flex-end">
        <Button
          onClick={() => append(initialValues)}
          color="success"
          variant="contained"
          sx={{ width: "200px", height: "40px" }}
        >
          {`${t("add")} ${name}`}
        </Button>
      </Grid>
    </React.Fragment>
  );
};

export default FieldArray;
