import { Box, Typography } from "@mui/material";
import { getData } from "Dashboard/appData";
import { Role } from "Dashboard/enums";
import LazyGridComponent from "Dashboard/lazyGrid";
import SearchFilter from "Dashboard/searchFilter";
import React from "react";
import { useTranslation } from "react-i18next";
import AttendanceUpsert from "../../components/Attendance/upsert/upsert";
import EmployeeAttendance from "../../components/EmployeeAttendance/employee-attendance";
import {
  filterDropdownSchema,
  getDateFilterRange,
  getFilterDropdowns,
  initialFilterState,
} from "../../components/constants";
import AttendanceAPI from "../../hook/api/attendance";
import { Columns } from "./column";

const AttendancePage = () => {
  const user = getData("userMsalData");
  const userData = getData("currentUser");
  let role = user?.idTokenClaims?.roles[0];
  const empId = userData?.empId;
  const { t } = useTranslation();
  const [attendanceData, setAttendanceData] = React.useState<any>([]);
  const actionMethod = React.useRef<any>(null);
  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: 10,
  });
  const [rowCount, setRowCount] = React.useState(0);
  const [filterValues, setFilterValues] = React.useState<any>({});

  const filterOptions = React.useMemo(
    () => ({
      employeeId: role !== Role.Admin ? [empId] : [],
      offset:
        role !== Role.Admin
          ? 0
          : paginationModel.page * paginationModel.pageSize,
      limit: role !== Role.Admin ? 0 : paginationModel.pageSize,
      sorting: ["Date", "DESC"],
      ...filterValues,
    }),
    [paginationModel, role, filterValues]
  );
  const { useListAllAttendance } = AttendanceAPI();
  const { data: data, isLoading }: any = useListAllAttendance(filterOptions);

  React.useEffect(() => {
    if (data) {
      setAttendanceData(data?.rows);
      setRowCount(data?.count);
    }
  }, [data]);

  const handlePaginationModel = (newPaginationModel: any) => {
    setPaginationModel(newPaginationModel);
  };

  const handleActionClick = React.useCallback((actionName, params) => {
    if (actionMethod?.current) {
      actionMethod.current(actionName, params.id);
    }
  }, []);

  const columns = React.useMemo(() => {
    return Columns(t, handleActionClick);
  }, []);

  return (
    <Box
      sx={{
        padding: "15px",
      }}
    >
      {role === Role.Admin ? (
        <>
          <Box mb={2}>
            <Typography component="p" mb={1}>
              {t("attendance_filter")}
            </Typography>
            <SearchFilter
              onFilterChange={setFilterValues}
              options={getFilterDropdowns(attendanceData)}
              filterSchema={filterDropdownSchema}
              initialFilterState={initialFilterState}
              getDateFilterRange={getDateFilterRange}
            />
          </Box>
          <LazyGridComponent
            rowData={attendanceData || []}
            columnDefs={columns}
            rowCount={rowCount}
            idProp={"id"}
            paginationModel={paginationModel}
            pageSizeOptions={[10, 25, 50, 100]}
            handlePaginationModel={handlePaginationModel}
            pageTitle={t("attendance_management")}
            tooltipTitle={t("create_attendance")}
            rowSelection={false}
            showAddButton={true}
            isLoading={isLoading}
            actionMethod={actionMethod}
            modalSize="md"
          >
            <AttendanceUpsert />
          </LazyGridComponent>
        </>
      ) : (
        <>
          <EmployeeAttendance
            role={role}
            attendanceData={data?.rows}
            empId={empId}
          />
        </>
      )}
    </Box>
  );
};

export default AttendancePage;
