import { Box } from "@mui/material";
import { GridRenderCellParams } from "@mui/x-data-grid";
import { getData } from "Dashboard/appData";
import { ConfirmationDialog } from "Dashboard/dialogs";
import { Role } from "Dashboard/enums";
import LazyGrid from "Dashboard/lazyGrid";
import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { PROJECTS_KEY } from "../../common/QueryKeys";
import ProjectUpsert from "../../components/Project/index";
import CardComponent from "../../components/common/Card/card";
import DialogComponent from "../../components/common/Dialog/view-mode-dialog";
import { dataGridStyles } from "../../components/style";
import UseProjectsApi from "../../hooks/api/ProjectsApi";
import Sprint from "../Sprint";
import { Columns, actionColumn, renderConfigCell } from "./columns";
import { cardData, viewDialogCaptions } from "./constants";

function Projects() {
  const user = getData("userMsalData");
  let role = user?.idTokenClaims?.roles[0];
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { useListAllProjects, useDeleteProject } = UseProjectsApi();
  const actionMethod = React.useRef<any>(null);
  const { data: projects, isLoading } = useListAllProjects();
  const { mutate: mutateDelete } = useDeleteProject();
  const [paginationModel, setPaginationModel] = React.useState({
    page: 0,
    pageSize: 10,
  });
  const [projectData, setProjectData] = React.useState<any>([]);
  const [dialogOpenState, setDialogOpenState] = React.useState<any>({
    open: false,
    action: "",
    row: {},
  });
  const [selectedProjectRow, setSelectedProjectRow] = React.useState<any>({});
  const [isExpandable, setIsExpandable] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (projects) {
      setProjectData(projects);
    }
  }, [projects]);

  const handleRowActionClick = (actionName, params) => {
    if (actionName === "edit") {
      actionMethod?.current(actionName, params?.id);
    }

    if (actionName === "expand") {
      setSelectedProjectRow((prev) =>
        prev === params?.id ? null : params?.id
      );
    }

    setIsExpandable(actionName === "expand");
    setDialogOpenState({
      open: true,
      action: actionName,
      row: params?.row,
    });
  };

  const handlePaginationModel = (newPaginationModel) => {
    setPaginationModel(newPaginationModel);
  };

  const callback = () => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [PROJECTS_KEY] });
    },
    onError: (errorResponse) => {
      console.log("errorResponse", errorResponse);
    },
  });

  const handleConfirmationClose = (value) => {
    if (value) {
      mutateDelete(dialogOpenState?.row?.projectId, callback());
    }
    setDialogOpenState({
      open: false,
      action: "",
      row: {},
    });
  };

  const cardList = cardData.map((data) => {
    const groupedData = (projectData || [])?.reduce(
      (acc, { status, ...obj }) => {
        (acc[status] = acc[status] || []).push(obj);
        return acc;
      },
      {}
    );
    return {
      ...data,
      count: groupedData[data.key]?.length,
    };
  });

  const projectColumns = React.useMemo(
    () => [
      ...Columns(handleRowActionClick, t, selectedProjectRow),
      ...(isExpandable && Boolean(selectedProjectRow)
        ? [
            {
              field: "daysCount",
              headerName: "",
              width: 150,
              editable: false,
              hideable: false,
              renderCell: (params: GridRenderCellParams) =>
                renderConfigCell("", params, selectedProjectRow),
            },
            {
              field: "totalDays",
              headerName: "",
              width: 120,
              editable: false,
              hideable: false,
              renderCell: (params: GridRenderCellParams) =>
                renderConfigCell("", params, selectedProjectRow),
            },
          ]
        : []),
      actionColumn(handleRowActionClick, role, Role, selectedProjectRow),
    ],
    [selectedProjectRow, role, isExpandable]
  );

  return (
    <Box
      sx={{
        padding: "20px",
      }}
    >
      <Box>
        <CardComponent
          count={projectData?.length}
          cardList={cardList}
          title={t("projects")}
        />
      </Box>
      <LazyGrid
        sx={dataGridStyles}
        rowData={projectData ?? []}
        columnDefs={projectColumns}
        rowCount={projectData?.length ?? 0}
        paginationModel={paginationModel}
        handlePaginationModel={handlePaginationModel}
        pageSizeOptions={[10, 25, 50, 100]}
        actionMethod={actionMethod}
        showAddButton={role !== Role.Employee}
        idProp="projectId"
        isLoading={isLoading}
        tooltipTitle={`${t("add")} ${t("project")}`}
        pageTitle={t("projects")}
        paginationMode="client"
      >
        <ProjectUpsert />
      </LazyGrid>
      {dialogOpenState?.action === "sprints" && (
        <Sprint dialogOpenState={[dialogOpenState, setDialogOpenState]} />
      )}
      {dialogOpenState?.action === "view" && (
        <DialogComponent
          openState={[dialogOpenState, setDialogOpenState]}
          title={t("project_details")}
          dialogCaptions={viewDialogCaptions}
        />
      )}
      {dialogOpenState?.action === "delete" && (
        <ConfirmationDialog
          onOpen={dialogOpenState?.open}
          handleClose={handleConfirmationClose}
          titleContent={{ title: t("project_confirmation_title") }}
          text={t("project_confirmation_message")}
          actions={["Cancel", "Delete"]}
        />
      )}
    </Box>
  );
}

export default Projects;
