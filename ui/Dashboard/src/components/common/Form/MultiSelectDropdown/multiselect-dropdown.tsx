import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import React from "react";
import { menuProps } from "./style";

interface Option {
  key: string;
  value: string;
}

interface MultiSelectDropdownProps {
  fieldProperties?: any;
  options?: Option[];
  fieldValue?: any[];
  setValue?: React.Dispatch<React.SetStateAction<any>>;
}
const MultiSelectDropdown = ({
  fieldProperties,
  options = [],
  fieldValue = [],
  setValue,
}: MultiSelectDropdownProps) => {
  const [dropdownValue, setDropdownValue] = React.useState<string[]>([]);
  const { name, label, isDate = false } = fieldProperties;

  React.useEffect(() => {
    if (dropdownValue) {
      setValue?.((prev) => ({ ...prev, [name]: dropdownValue }));
    }
  }, [dropdownValue]);

  const handleChange = (event: SelectChangeEvent<typeof dropdownValue>) => {
    const { value }: any = event?.target;
    setDropdownValue(
      isDate ? (value?.length > 1 ? value?.slice(-1) : value) : value
    );
  };

  const getDisplayValue = (selectedValue) => {
    if (!selectedValue || selectedValue.length === 0) return "";
    return selectedValue
      .map((x) => options?.find((y) => y?.value === x)?.key)
      .join(", ");
  };

  return (
    <Box>
      <FormControl fullWidth>
        <InputLabel
          id="multiple-chip-label"
          sx={{
            top:
              dropdownValue?.length === 0 || fieldValue?.length === 0
                ? "-8px"
                : "0px",
            "&.Mui-focused": {
              top: "auto",
            },
          }}
        >
          {label}
        </InputLabel>
        <Select
          labelId="multiple-chip-label"
          {...fieldProperties}
          value={fieldValue}
          onChange={handleChange}
          input={<OutlinedInput label={name} />}
          renderValue={(selected) => getDisplayValue(selected)}
          MenuProps={menuProps()}
          fullWidth
        >
          {options?.map(({ key, value }) => (
            <MenuItem
              key={key}
              value={value}
              sx={{
                fontWeight: fieldValue?.includes(value) ? "bold" : "normal",
              }}
            >
              {key}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default MultiSelectDropdown;
