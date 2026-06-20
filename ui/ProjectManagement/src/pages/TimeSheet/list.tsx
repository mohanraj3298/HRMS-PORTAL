import { Box, Typography } from "@mui/material";
import { getData } from "Dashboard/appData";
import { Role } from "Dashboard/enums";
import GridComponent from "Dashboard/grid";
import SearchFilter from "Dashboard/searchFilter";
import UseHolidayApi from "LeaveManagement/holidayApi";
import React from "react";
import { useTranslation } from "react-i18next";
import TimeSheetDialog from "../../components/TimeSheet/timesheetViewDialog/timesheet-view-dialog";
import UseTimeSheetApi from "../../hooks/api/TimeSheetApi";
import { Columns } from "./columns";
import {
  filterDropdownSchema,
  getFilterDropdowns,
  initialFilterState,
} from "./constants";

const TimeSheet = () => {
  const user = getData("userMsalData");
  let role = user?.idTokenClaims?.roles[0];
  const { t } = useTranslation();
  const actionMethod = React.useRef<any>(null);
  const { useListAllTimeSheets } = UseTimeSheetApi();
  const { useListHolidays } = UseHolidayApi();
  const { data: holidayData } = useListHolidays();
  const [timeSheets, setTimeSheets] = React.useState([] as any);
  const [dialogOpenState, setDialogOpenState] = React.useState<any>({
    open: false,
    action: "",
    row: {},
  });
  const [filterValues, setFilterValues] = React.useState({
    ...initialFilterState,
  });

  const filterOptions = React.useMemo(
    () => ({
      ...filterValues,
    }),
    [filterValues]
  );

  const { data, isLoading } = useListAllTimeSheets(filterOptions);

  React.useEffect(() => {
    setTimeSheets(
      data?.map((item: any) => {
        return {
          ...item,
          holidays: holidayData,
        };
      })
    );
  }, [data, holidayData]);

  const handleRowActionClick = React.useCallback((actionName, params) => {
    if (actionMethod?.current) {
      actionMethod.current(actionName, params.id);
    }
    setDialogOpenState({
      open: true,
      action: actionName,
      row: params?.row,
    });
  }, []);

  const columns = React.useMemo(() => {
    return Columns(t, handleRowActionClick, role, Role);
  }, []);

  return (
    <Box
      sx={{
        padding: "20px",
      }}
    >
      <Box mb={2}>
        <Typography mb={2}>Time Periods:</Typography>
        <SearchFilter
          onFilterChange={setFilterValues}
          options={getFilterDropdowns()}
          filterSchema={filterDropdownSchema}
          initialFilterState={initialFilterState}
          getDateFilterRange={(value) => value}
        />
      </Box>
      <GridComponent
        rowData={timeSheets}
        columnDefs={columns}
        initialState={{
          sorting: {
            sortModel: [{ sort: "dec" }],
          },
        }}
        rowCount={timeSheets?.length}
        idProp="timeSheetId"
        isLoading={isLoading}
        actionMethod={actionMethod}
        tooltipTitle="TimeSheet"
        pageTitle="TimeSheet"
      ></GridComponent>
      {dialogOpenState?.action === "view" && (
        <TimeSheetDialog openState={[dialogOpenState, setDialogOpenState]} />
      )}
    </Box>
  );
};

export default TimeSheet;
