import { Box, Button, Grid } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";
import AutoCompleteDropdown from "../AutoCompleteDropdown/autocomplete-dropdown";
import MultiSelectDropdown from "../MultiSelectDropdown/multiselect-dropdown";

interface SearchFilterProps {
  onFilterChange: React.Dispatch<React.SetStateAction<any>>;
  options: any[];
  fieldSize: string;
  filterSchema: any[];
  initialFilterState: any;
  getDateFilterRange: (date: string) => any;
  onSearchValueChange?: (x: any) => void;
}

const SearchFilter = ({
  onFilterChange,
  options = [],
  fieldSize = "small",
  filterSchema = [],
  initialFilterState = {},
  getDateFilterRange,
  onSearchValueChange,
}: SearchFilterProps) => {
  const { t } = useTranslation();
  const [filterValues, setFilterValues] = React.useState(initialFilterState);
  const isButtonState = Object.values(filterValues).every(
    (x: any) => x?.length === 0
  );

  React.useEffect(() => {
    onSearchValueChange?.(filterValues);
  }, [filterValues]);

  const onSearch = () => {
    onFilterChange(
      Object.fromEntries(
        Object.entries(filterValues)?.map(([key, value]: any) => [
          key,
          key !== "date"
            ? value.join(",")
            : getDateFilterRange(value.join(",")),
        ])
      )
    );
  };

  const onReset = () => {
    setFilterValues(initialFilterState);
    onFilterChange(initialFilterState);
  };

  const dependentFields = filterSchema.filter(
    (field: any) => field.dependentField
  );

  const dependFieldValues = React.useMemo(
    () =>
      dependentFields.map((field: any) =>
        filterValues[field.dependentField]?.toString()
      ),
    [filterValues, dependentFields]
  );

  React.useEffect(() => {
    setFilterValues((prevValues: any) => {
      const newValues = { ...prevValues };
      dependentFields.forEach((field: any) => {
        newValues[field.name] = [];
      });
      return newValues;
    });
  }, [dependFieldValues.join(",")]);

  return (
    <Box>
      <Grid
        container
        rowSpacing={1}
        columnSpacing={{ xs: 1, sm: 1, md: 1.5 }}
        direction="row"
      >
        {filterSchema.map((field: any) => (
          <Grid key={field.name} item md={2.5}>
            {field.fieldtype === "AutoCompleteDropdown" ? (
              <AutoCompleteDropdown
                fieldProperties={{ ...field, size: fieldSize }}
                options={options[field.name]}
                fieldValue={filterValues[field.name]}
                setValue={setFilterValues}
              />
            ) : (
              <MultiSelectDropdown
                fieldProperties={{ ...field, size: fieldSize }}
                options={options[field.name]}
                fieldValue={filterValues[field.name]}
                setValue={setFilterValues}
              />
            )}
          </Grid>
        ))}
        <Grid item md={1} alignItems={"center"}>
          <Button variant="contained" onClick={onSearch}>
            {t("search_button")}
          </Button>
        </Grid>
        <Grid item md={1} alignItems={"center"}>
          <Button
            variant="contained"
            onClick={onReset}
            disabled={isButtonState}
          >
            {t("reset_button")}
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SearchFilter;
