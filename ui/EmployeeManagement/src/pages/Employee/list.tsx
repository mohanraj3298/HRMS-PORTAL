import { Box } from "@mui/material";
import AttendanceAPI from "AttendanceManagement/AttendanceHooks";
import { getData } from "Dashboard/appData";
import { Role } from "Dashboard/enums";
import LazyGridComponent from "Dashboard/lazyGrid";
import dayjs from "dayjs";
import React from "react";
import { useTranslation } from "react-i18next";
import EmployeeUpsert from "../../components/Employee";
import EmployeeLeaveDetails from "../../components/EmployeeLeaveDetails/employee-leave-details";
import UseEmployeeApi from "../../hooks/api/employee";
import UseLeaveApi from "../../hooks/api/leave";
import { Columns } from "./column";

const EmployeePage = () => {
  const user = getData("userMsalData");
  const userData = getData("currentUser");
  let role = user?.idTokenClaims?.roles[0];
  const empId = userData?.empId;
  const currentYear = dayjs().year();
  const { t } = useTranslation();
  const [employeeData, setEmployeeData] = React.useState<any>([]);
  const actionMethod = React.useRef<any>(null);
  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: 10,
  });
  const { useListAllEmployee } = UseEmployeeApi();
  const { useListAllLeaveType, useListLeaveByEmpId } = UseLeaveApi();
  const [rowCount, setRowCount] = React.useState(0);
  const { data: data, isLoading }: any = useListAllEmployee({
    offset: paginationModel.page * paginationModel.pageSize,
    limit: paginationModel.pageSize,
    sorting: ["createdAt", "ASC"],
  });
  const { data: leaveTypesData }: any = useListAllLeaveType();
  const { data: leaveData }: any = useListLeaveByEmpId(
    user?.idTokenClaims?.roles[0] !== "Admin" ? empId : 0
  );
  const { useListAllAttendance } = AttendanceAPI();
  const { data: AttendanceData } = useListAllAttendance({
    employeeId: role === Role.Employee ? [empId] : [],
    offset: role === Role.Employee ?? 0,
    limit: role === Role.Employee ?? 0,
    sorting: ["Date", "DESC"],
    date: ["-12-31", "-01-01"].map((x) => `${currentYear}${x}`),
    status: "Absent",
  });
  const [employeeLeaveCounts, setEmployeeLeaveCounts] = React.useState([]);

  React.useEffect(() => {
    if (data) {
      setEmployeeData(data?.rows);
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

  React.useEffect(() => {
    if (leaveData && leaveTypesData) {
      const initialLeaveTypeCounts = leaveTypesData?.map((leaveType) => ({
        [leaveType.leaveType]: {
          taken: 0,
          remaining: leaveType.leaveDaysCount,
          allocatedLeaveDays: leaveType.leaveDaysCount,
        },
      }));

      const getLeaveType = (id) =>
        leaveTypesData?.find((type) => type?.id === id)?.leaveType;

      leaveData
        .filter((leave) =>
          AttendanceData?.rows?.some((x) => x.leaveId === leave?.id)
        )
        ?.forEach(({ leaveTypeId, totalLeaveDays, remainingOfLeaveDays }) => {
          const typeKey = getLeaveType(leaveTypeId);
          initialLeaveTypeCounts?.map((leaveTypeCount) => {
            if (Object.keys(leaveTypeCount)[0] === typeKey) {
              leaveTypeCount[typeKey].taken += totalLeaveDays;
              leaveTypeCount[typeKey].remaining =
                remainingOfLeaveDays >= 0 ? remainingOfLeaveDays : 0;
            }
            return leaveTypeCount;
          });
        });
      setEmployeeLeaveCounts(initialLeaveTypeCounts);
    }
  }, [leaveData, leaveTypesData, AttendanceData?.rows]);

  return (
    <Box sx={{ padding: "20px" }}>
      {role === Role.Admin ? (
        <LazyGridComponent
          rowData={employeeData || []}
          columnDefs={columns}
          rowCount={rowCount}
          paginationModel={paginationModel}
          pageSizeOptions={[10, 25, 50, 100]}
          handlePaginationModel={handlePaginationModel}
          idProp={"empId"}
          pageTitle={t("employee_management")}
          tooltipTitle={t("create_employee")}
          rowSelection={false}
          actionMethod={actionMethod}
          showAddButton={true}
          isLoading={isLoading}
          modalSize="xl"
        >
          <EmployeeUpsert />
        </LazyGridComponent>
      ) : (
        <Box sx={{ display: "flex", justifyContent: "center", width: "50%" }}>
          <EmployeeLeaveDetails employeeLeaveCounts={employeeLeaveCounts} />
        </Box>
      )}
    </Box>
  );
};

export default EmployeePage;
