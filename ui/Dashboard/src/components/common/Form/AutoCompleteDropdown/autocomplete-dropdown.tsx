import { Autocomplete, Box, TextField } from "@mui/material";
import React from "react";

interface IAutoCompleteDropdownProps {
  fieldProperties?: any;
  options?: any[];
  fieldValue?: any[];
  setValue?: React.Dispatch<React.SetStateAction<any>>;
}

const AutoCompleteDropdown = ({
  fieldProperties,
  options = [],
  fieldValue = [],
  setValue,
}: IAutoCompleteDropdownProps) => {
  const [dropdownValue, setDropdownValue] = React.useState<any>([]);
  const { name, label } = fieldProperties;

  React.useEffect(() => {
    if (dropdownValue) {
      setValue?.((prev) => ({
        ...prev,
        [name]: dropdownValue?.map((x) => x?.value),
      }));
    }
  }, [dropdownValue]);

  const values = React.useMemo(
    () =>
      fieldValue
        ?.map((x) => dropdownValue?.find((y) => y.value === x))
        .filter(Boolean),
    [fieldValue, options]
  );

  const handleChange = (_event, selectedValue) => {
    setDropdownValue(selectedValue);
  };

  return (
    <Box>
      <Autocomplete
        disablePortal
        {...fieldProperties}
        options={options}
        value={values}
        onChange={handleChange}
        fullWidth
        renderInput={(params) => <TextField {...params} label={label} />}
      />
    </Box>
  );
};

export default AutoCompleteDropdown;
