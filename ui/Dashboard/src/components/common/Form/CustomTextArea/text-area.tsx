import { Box, TextField, TextFieldProps } from "@mui/material";
import React from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import { getError } from "../constant";

interface ITextAreaFieldProps {
  fieldProperties: TextFieldProps;
  form: UseFormReturn;
}

const TextAreaField = ({ fieldProperties, form }: ITextAreaFieldProps) => {
  const { formState, register, control } = form;
  const { name = "" } = fieldProperties;
  const isError = Boolean(
    formState?.errors[name]?.message || getError(formState, name)?.message
  );

  return (
    <Box>
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, onBlur } }) => (
          <TextField
            {...fieldProperties}
            {...register(name)}
            multiline={true}
            rows={5}
            fullWidth
            variant="outlined"
            error={isError}
            helperText={
              isError
                ? String(
                    formState.errors[name]?.message ||
                      getError(formState, name)?.message
                  )
                : ""
            }
            onChange={onChange}
            onBlur={onBlur}
          />
        )}
      />
    </Box>
  );
};

export default TextAreaField;
