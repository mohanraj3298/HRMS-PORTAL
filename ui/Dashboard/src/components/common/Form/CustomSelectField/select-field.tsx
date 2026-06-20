import {
  Box,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectProps,
} from "@mui/material";
import React from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import CollectionAPI from "../../../../hook/api/collections";
import { color } from "../../../../theme/base/light-colors";
import { getError } from "../constant";

interface ISelectFieldProps {
  fieldProperties: SelectProps;
  form: UseFormReturn;
  options: any[];
  subFieldQueryKey?: string;
}

const SelectField = ({
  fieldProperties,
  form,
  options,
  subFieldQueryKey,
}: ISelectFieldProps) => {
  const { formState, register, getValues, control } = form;
  const { name = "", label, required } = fieldProperties;
  const isError = Boolean(
    formState?.errors[name]?.message || getError(formState, name)?.message
  );
  const { useListMetaDataByName } = CollectionAPI();
  const collectionItems =
    useListMetaDataByName(subFieldQueryKey || "")?.data?.collectionItems || [];

  return (
    <Box>
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <FormControl fullWidth variant="outlined">
            <InputLabel
              required={required}
              sx={{
                color: isError ? color.error : color.black,
              }}
            >
              {label}
            </InputLabel>
            <Select
              {...fieldProperties}
              {...register(name)}
              fullWidth
              value={value || getValues(name)}
              renderValue={(value) =>
                (options || collectionItems).find((x) => x.value === value)?.key
              }
              onChange={onChange}
              onBlur={onBlur}
              error={isError}
            >
              {(options || collectionItems)?.map((x) => (
                <MenuItem key={x.key} value={x.value}>
                  {x.key}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      />
      {isError && (
        <FormHelperText error={isError}>
          {String(
            formState.errors[name]?.message ||
              getError(formState, name)?.message
          )}
        </FormHelperText>
      )}
    </Box>
  );
};

export default SelectField;
