import { Box } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import React from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import { color } from "../../../../theme/base/light-colors";
import { getError } from "../constant";

interface IDatePickerFieldProps {
  fieldProperties: any;
  form: UseFormReturn;
}

const DatePickerField = ({ fieldProperties, form }: IDatePickerFieldProps) => {
  const { formState, control, register } = form;
  const { name = "", disableWeekDays = false } = fieldProperties;
  const isError = Boolean(
    formState?.errors[name]?.message || getError(formState, name)?.message
  );

  const disableWeekendDays = (date) => {
    if (disableWeekDays) {
      return [0, 6].includes(dayjs(date).day());
    }
    return false;
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box>
        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, onBlur, value } }) => (
            <DatePicker
              {...(disableWeekDays && {
                shouldDisableDate: disableWeekendDays,
              })}
              {...fieldProperties}
              {...register(name)}
              value={value && dayjs(value).isValid() ? dayjs(value) : null}
              onChange={(date) => {
                onChange(date && dayjs(date).isValid() ? date.toDate() : null);
              }}
              onClose={() => form.trigger(name)}
              slotProps={{
                textField: {
                  ...fieldProperties,
                  onBlur: onBlur,
                  error: isError,
                  helperText: isError
                    ? String(
                        formState.errors[name]?.message ||
                          getError(formState, name)?.message
                      )
                    : "",
                },
                openPickerIcon: {
                  style: {
                    color: isError && color.error,
                  },
                },
              }}
              sx={{ width: "100%" }}
            />
          )}
        />
      </Box>
    </LocalizationProvider>
  );
};

export default DatePickerField;
