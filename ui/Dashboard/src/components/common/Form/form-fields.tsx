import { Grid } from "@mui/material";
import React from "react";
import DatePickerField from "./CustomDatePicker/date-picker";
import DocumentField from "./CustomDocumentField/document-field";
import SelectField from "./CustomSelectField/select-field";
import TextAreaField from "./CustomTextArea/text-area";
import TextField from "./CustomTextField/text-field";
import CheckBoxField from "./CustomCheckbox/checkbox";

interface IFormFieldsProps {
  fieldProperties?: any;
  form?: any;
  options?: any;
  subFieldQueryKey?: any;
}

const FormFields = React.memo(
  ({ fieldProperties, form, options, subFieldQueryKey }: IFormFieldsProps) => {
    return (
      <React.Fragment>
        {fieldProperties?.name && (
          <Grid item md={fieldProperties?.grid} style={{ display: "block" }}>
            <React.Fragment>
              {fieldProperties?.fieldtype === "TextField" && (
                <TextField fieldProperties={fieldProperties} form={form} />
              )}
              {fieldProperties?.fieldtype === "SelectField" && (
                <SelectField
                  fieldProperties={fieldProperties}
                  form={form}
                  options={options}
                  subFieldQueryKey={subFieldQueryKey}
                />
              )}
              {fieldProperties?.fieldtype === "TextArea" && (
                <TextAreaField fieldProperties={fieldProperties} form={form} />
              )}
              {fieldProperties?.fieldtype === "DatePicker" && (
                <DatePickerField
                  fieldProperties={fieldProperties}
                  form={form}
                />
              )}
              {fieldProperties?.fieldtype === "DocumentField" && (
                <DocumentField fieldProperties={fieldProperties} form={form} />
              )}
              {fieldProperties?.fieldtype === "CheckBox" && (
                <CheckBoxField fieldProperties={fieldProperties} form={form} />
              )}
            </React.Fragment>
          </Grid>
        )}
      </React.Fragment>
    );
  }
);

export default FormFields;
