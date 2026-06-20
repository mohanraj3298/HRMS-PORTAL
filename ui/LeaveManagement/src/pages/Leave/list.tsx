import { Box, Typography } from "@mui/material";
import { getData } from "Dashboard/appData";
import { ConfirmationDialog } from "Dashboard/dialogs";
import { Role } from "Dashboard/enums";
import LazyGrid from "Dashboard/lazyGrid";
import SearchFilter from "Dashboard/searchFilter";
import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { LEAVES_KEY } from "../../common/QueryKeys";
import LeaveUpsert from "../../components/Leave";
import {
  filterDropdownSchema,
  getDateFilterRange,
  getFilterDropdowns,
  initialFilterState,
} from "../../components/constants";
import UseLeaveApi from "../../hooks/api/LeaveApi";
import UseLeaveTypeApi from "../../hooks/api/LeaveTypeApi";
import { actionColumn, columns } from "./columns";

const Leave = () => {
  const user = getData("userMsalData");
  const userData = getData("currentUser");
  let role = user?.idTokenClaims?.roles[0];
  const employeeId = role == Role.Employee ? userData?.empId : "";
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const actionMethod = React.useRef<any>(null);
  const { useListLeaves, useDeleteLeave } = UseLeaveApi();
  const { useListLeaveTypes } = UseLeaveTypeApi();
  const { data: leaveTypes } = useListLeaveTypes();
  const { mutate: mutateDelete } = useDeleteLeave();
  const [leaveData, setLeaveData] = React.useState([]);
  const [rowCount, setRowCount] = React.useState(0);
  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: 10,
  });
  const [dialogOpenState, setDialogOpenState] = React.useState<any>({
    action: "",
    row: {},
  });
  const [filterValues, setFilterValues] = React.useState<any>({
    ...initialFilterState,
  });

  const filterOptions = React.useMemo(
    () => ({
      employeeId,
      ...filterValues,
      limit: role === Role.Employee ? 0 : paginationModel?.pageSize,
      offset:
        role === Role.Employee
          ? 0
          : paginationModel?.page * paginationModel?.pageSize,
    }),
    [paginationModel, employeeId, filterValues, role]
  );

  const { data, isLoading } = useListLeaves(filterOptions);

  React.useEffect(() => {
    if (data) {
      setLeaveData(data?.rows);
      setRowCount(data?.count);
    }
  }, [data]);

  const handleActionClick = (actionName, params) => {
    if (actionName !== "delete") {
      actionMethod.current(actionName, params?.id);
      return;
    }
    setDialogOpenState({
      action: actionName,
      row: params?.row,
    });
  };

  const handlePaginationModel = (newPaginationModel) => {
    setPaginationModel(newPaginationModel);
  };

  const callback = () => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [LEAVES_KEY] });
    },
    onError: (errorResponse) => {
      console.log("errorResponse", errorResponse);
    },
  });

  const handleConfirmationClose = (value) => {
    if (value) {
      mutateDelete(dialogOpenState?.row?.id, callback());
    }
    setDialogOpenState({
      action: "",
      row: {},
    });
  };

  return (
    <Box
      sx={{
        padding: "20px",
      }}
    >
      {role !== Role.Employee && (
        <Box mb={2}>
          <Typography component="p" mb={1}>
            {t("leave_filter_options")}
          </Typography>
          <SearchFilter
            onFilterChange={setFilterValues}
            options={getFilterDropdowns(leaveTypes, leaveData)}
            filterSchema={filterDropdownSchema}
            initialFilterState={initialFilterState}
            getDateFilterRange={getDateFilterRange}
          />
        </Box>
      )}
      <LazyGrid
        rowData={leaveData}
        columnDefs={[
          ...columns(leaveTypes, t),
          actionColumn(handleActionClick, role, Role),
        ]}
        rowCount={rowCount}
        actionMethod={actionMethod}
        idProp="id"
        paginationModel={paginationModel}
        handlePaginationModel={handlePaginationModel}
        isLoading={isLoading}
        initialState={{
          sorting: {
            sortModel: [{ field: "updatedAt", sort: "desc" }],
          },
        }}
        showAddButton={role === "employee"}
        tooltipTitle={`${t("add")} ${t("leave")}`}
        pageTitle={t("leaves")}
        paginationMode={role === "employee" ? "client" : "server"}
      >
        <LeaveUpsert />
      </LazyGrid>
      {dialogOpenState.action === "delete" && (
        <ConfirmationDialog
          onOpen={dialogOpenState?.action === "delete"}
          handleClose={handleConfirmationClose}
          titleContent={{ title: t("leave_confirmation_title") }}
          text={t("leave_confirmation_message")}
          actions={["Cancel", "Delete"]}
        />
      )}
    </Box>
  );
};

export default Leave;
