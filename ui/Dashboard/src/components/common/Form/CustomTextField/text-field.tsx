import { Box, TextField as MuiTextField, TextFieldProps } from "@mui/material";
import React from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import { getError } from "../constant";

interface ITextFieldProps {
  fieldProperties: TextFieldProps;
  form: UseFormReturn;
}

function TextField({ fieldProperties, form }: ITextFieldProps) {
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
          <MuiTextField
            {...fieldProperties}
            {...register(name)}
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
            fullWidth
          />
        )}
      />
    </Box>
  );
}

export default TextField;
