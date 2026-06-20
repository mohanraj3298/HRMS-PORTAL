import { Box, FormControlLabel, Checkbox } from "@mui/material";
import React from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import { color } from "../../../../theme/base/light-colors";

interface ICheckBoxProps {
  fieldProperties: any;
  form: UseFormReturn;
}

function CheckBoxField({ fieldProperties, form }: ICheckBoxProps) {
  const { register, control } = form;
  const { name = "" } = fieldProperties;

  return (
    <Box>
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <FormControlLabel
            control={
              <Checkbox
                {...fieldProperties}
                {...register(name)}
                onChange={onChange}
                onBlur={onBlur}
                checked={value}
                sx={{
                  "&.MuiCheckbox-root.Mui-checked": {
                    color: color.success,
                  },
                }}
              />
            }
            label={fieldProperties?.label}
          />
        )}
      />
    </Box>
  );
}

export default CheckBoxField;
