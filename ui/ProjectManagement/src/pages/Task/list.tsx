import { Box, Typography } from "@mui/material";
import { getData } from "Dashboard/appData";
import { ConfirmationDialog } from "Dashboard/dialogs";
import { Role } from "Dashboard/enums";
import LazyGrid from "Dashboard/lazyGrid";
import SearchFilter from "Dashboard/searchFilter";
import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { TASKS_KEY } from "../../common/QueryKeys";
import { convertDateFormat } from "../../common/helpers";
import AssignDialog from "../../components/Task/taskAssignDialog/task-assign-dialog";
import TaskUpsert from "../../components/Task/upsert/upsert";
import DialogComponent from "../../components/common/Dialog/view-mode-dialog";
import {
  filterDropdownSchema,
  getFilterDropdowns,
  initialFilterState,
  viewDialogCaptions,
} from "../../components/constants";
import UseAttendanceApi from "../../hooks/api/AttendanceApi";
import UseProjectsApi from "../../hooks/api/ProjectsApi";
import UseTaskApi from "../../hooks/api/TaskApi";
import { actionColumn, columns } from "./columns";

const Tasks = () => {
  const user = getData("userMsalData");
  const userData = getData("currentUser");
  let role = user?.idTokenClaims?.roles[0];
  const employeeId = role == Role.Employee ? userData?.empId : "";
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { useListAllTasks, useDeleteTask } = UseTaskApi();
  const { useListAllAttendance } = UseAttendanceApi();
  const { useListAllProjects } = UseProjectsApi();
  const { data: projects } = useListAllProjects();
  const { data: attendances } = useListAllAttendance(employeeId);
  const { mutate: mutateDelete } = useDeleteTask();
  const actionMethod = React.useRef<any>(null);
  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: 10,
  });
  const [dialogOpenState, setDialogOpenState] = React.useState<any>({
    open: false,
    action: "",
    row: {},
  });
  const [filterValues, setFilterValues] = React.useState({});
  const [rowCount, setRowCount] = React.useState(0);
  const [taskData, setTaskData] = React.useState([]);
  const [selectedProjectId, setSelectedProjectId] = React.useState<any>("");

  const filterOptions = React.useMemo(
    () => ({
      employeeId,
      ...filterValues,
      limit: role === Role.Employee ? 0 : paginationModel?.pageSize,
      offset: paginationModel?.page * paginationModel?.pageSize,
    }),
    [paginationModel, role, filterValues]
  );

  const { data, isLoading } = useListAllTasks(filterOptions);

  React.useEffect(() => {
    if (data) {
      const tasksWithProjectName = data?.rows?.map((item) => {
        item.projectName = projects?.find(
          (project) => project.projectId === item.projectId
        ).name;
        return item;
      });
      setTaskData(tasksWithProjectName);
      setRowCount(data?.count);
    }
  }, [data]);

  const handleRowActionClick = (actionName, params) => {
    if (actionName === "edit") {
      actionMethod?.current(actionName, params?.id);
      return;
    }
    setDialogOpenState({
      open: true,
      action: actionName,
      row: params?.row,
    });
  };

  const handlePaginationModel = (newPaginationModel) => {
    setPaginationModel(newPaginationModel);
  };

  const columnDefs =
    role === Role.Employee
      ? columns(t).filter((column) => column.field !== "employeeId")
      : columns(t);

  const callback = () => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [TASKS_KEY] });
    },
    onError: (errorResponse) => {
      console.log("errorResponse", errorResponse);
    },
  });

  const handleConfirmationClose = (value) => {
    if (value) {
      mutateDelete(dialogOpenState?.row?.taskId, callback());
    }
    setDialogOpenState({
      open: false,
      action: "",
      row: {},
    });
  };

  const isEmployeePresent = React.useMemo(() => {
    return Array.from(attendances || [])
      .filter((attendance) => attendance?.type === "Leave")
      .some((x) => x?.date === convertDateFormat(new Date(), "YYYY-MM-DD"));
  }, [attendances]);

  return (
    <Box
      sx={{
        padding: "20px",
      }}
    >
      <Box mb={2}>
        <Typography component="p" mb={2}>
          {t("task_filter_options")}
        </Typography>
        <SearchFilter
          onFilterChange={setFilterValues}
          options={getFilterDropdowns(projects, selectedProjectId)}
          filterSchema={filterDropdownSchema}
          initialFilterState={initialFilterState}
          onSearchValueChange={(value) =>
            setSelectedProjectId(value.projectId[0])
          }
        />
      </Box>
      <LazyGrid
        rowData={taskData}
        columnDefs={[
          ...columnDefs,
          actionColumn(handleRowActionClick, role, isEmployeePresent, Role),
        ]}
        rowCount={rowCount}
        paginationModel={paginationModel}
        handlePaginationModel={handlePaginationModel}
        pageSizeOptions={[10, 25, 50, 100]}
        actionMethod={actionMethod}
        showAddButton={role !== Role.Employee}
        idProp="taskId"
        isLoading={isLoading}
        tooltipTitle="Add Task"
        pageTitle="Tasks"
        paginationMode={role !== Role.Employee ? "server" : "client"}
      >
        <TaskUpsert />
      </LazyGrid>
      {dialogOpenState?.action === "view" && (
        <DialogComponent
          openState={[dialogOpenState, setDialogOpenState]}
          title={t("task_details")}
          dialogCaptions={viewDialogCaptions}
        />
      )}
      {dialogOpenState?.action === "assign" && (
        <AssignDialog openState={[dialogOpenState, setDialogOpenState]} />
      )}
      {dialogOpenState?.action === "delete" && (
        <ConfirmationDialog
          onOpen={dialogOpenState?.open}
          handleClose={handleConfirmationClose}
          titleContent={{ title: t("task_confirmation_title") }}
          text={t("task_confirmation_message")}
          actions={["Cancel", "Delete"]}
        />
      )}
    </Box>
  );
};

export default Tasks;
