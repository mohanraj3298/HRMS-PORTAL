import AddIcon from "@mui/icons-material/Add";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { LoadingButton } from "@mui/lab";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
} from "@mui/material";
import { useGridApiRef } from "@mui/x-data-grid";
import { getData } from "Dashboard/appData";
import { ConfirmationDialog } from "Dashboard/dialogs";
import { Role } from "Dashboard/enums";
import GridComponent from "Dashboard/grid";
import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { PROJECTS_KEY, SPRINTS_KEY } from "../../common/QueryKeys";
import {
  DialogTitleBoxStyle,
  DialogTitleStyle,
} from "../../components/common/style";
import { maximizeButton } from "../../components/style";
import UseSprintApi from "../../hooks/api/SprintApi";
import { columns } from "./columns";
import { convertDateFormat } from "../../common/helpers";
import { ADD_DATE_FORMAT, VIEW_DATE_FORMAT } from "../../common/constant";

interface Props {
  dialogOpenState: [any, React.Dispatch<React.SetStateAction<any>>];
}

const Sprint = ({ dialogOpenState }: Props) => {
  const [selectedProjectState, setSelectedProjectState] = dialogOpenState;
  const [sprintState, setSprintState] = React.useState<any>({
    open: false,
    action: "",
    row: {},
  });

  const user = getData("userMsalData");
  let role = user?.idTokenClaims?.roles[0];
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { useListAllSprints, useDeleteSprint, useAddSprint, useUpdateSprint } =
    UseSprintApi();
  const { data, isLoading }: any = useListAllSprints();
  const { mutate: mutateAdd, isLoading: addLoading } = useAddSprint();
  const { mutate: mutateUpdate, isLoading: updateLoading } = useUpdateSprint();
  const { mutate: mutateDelete } = useDeleteSprint();
  const actionMethod = React.useRef<any>(null);
  const [sprints, setSprints] = React.useState<any>([]);
  const gridApiRef = useGridApiRef();
  const [isSubmitDisabled, setIsSubmitDisabled] =
    React.useState<boolean>(false);

  const sprintDataUpdate = () => {
    setSprints(
      data
        ?.filter(
          (sprint) => sprint.projectId === selectedProjectState.row.projectId
        )
        ?.map((sprint, index) => ({ ...sprint, id: index + 1 }))
    );
  };

  React.useEffect(() => {
    if (data && selectedProjectState.row.projectId) {
      sprintDataUpdate();
    }
  }, [data, selectedProjectState.row.projectId]);

  React.useEffect(() => {
    setIsSubmitDisabled(false);
    setSprintState({
      open: false,
      action: "",
      row: {},
    });
  }, [window?.location?.pathname]);

  const handleRowActionClick = (actionName, params) => {
    actionMethod?.current(actionName, params.id);
    setSprintState({
      open:
        actionName === "delete" && params.row?.isNew === false ? false : true,
      action: actionName,
      row: params?.row || {},
    });
  };

  const handleClose = () => {
    setSelectedProjectState((prevState) => ({
      ...prevState,
      open: false,
      action: "",
      row: {},
    }));
  };

  const useCallback = () => ({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [SPRINTS_KEY] });
      queryClient.invalidateQueries({ queryKey: [PROJECTS_KEY] });
    },
    onError: (errorResponse) => {
      console.log("errorResponse", errorResponse);
    },
  });

  const handleConfirmationClose = (value) => {
    if (value && sprintState.row?.sprintId) {
      mutateDelete(sprintState?.row?.sprintId, useCallback());
    }
    setSprintState({
      open: false,
      action: "",
      row: {},
    });
  };

  const handleCancel = () => {
    setSprintState({
      open: false,
      action: "",
      row: {},
    });
    sprintDataUpdate();
    setIsSubmitDisabled(false);
  };

  const handleSubmit = () => {
    const rowsData = Object.values(
      gridApiRef.current?.state?.rows?.dataRowIdToModelLookup || []
    );
    const newRows = rowsData.filter((row) => row.isNew === false);

    if (sprintState.action === "add" && newRows.length > 0) {
      const addedSprints: any = newRows.map((row) => ({
        projectId: selectedProjectState.row.projectId,
        endDate: convertDateFormat(row.endDate, ADD_DATE_FORMAT),
        startDate: convertDateFormat(row.startDate, ADD_DATE_FORMAT),
      }));
      mutateAdd(addedSprints, useCallback());
    }

    if (sprintState.action === "edit") {
      const editedSprints: any = rowsData.map((row) => ({
        projectId: selectedProjectState.row.projectId,
        sprintId: row.sprintId,
        endDate: convertDateFormat(row.endDate, ADD_DATE_FORMAT),
        startDate: convertDateFormat(row.startDate, ADD_DATE_FORMAT),
      }));

      editedSprints.forEach((editedSprint) => {
        mutateUpdate(editedSprint, useCallback());
      });
    }

    setIsSubmitDisabled(false);
  };

  const handleAddSprint = () => {
    const rowsData: any[] = Object.values(
      gridApiRef.current?.state?.rows?.dataRowIdToModelLookup
    );
    handleRowActionClick("add", {
      id: (rowsData.length > 0 ? rowsData.pop().id : 0) + 1,
    });
  };

  return (
    <Box>
      <Dialog
        open={selectedProjectState.open}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            width: "80%",
            height: "80%",
          },
        }}
        onClose={handleClose}
      >
        <Box>
          <DialogTitle sx={DialogTitleStyle}>
            <Box color="#73c044" sx={DialogTitleBoxStyle}>
              {`${selectedProjectState.row.name} - Sprints`}
            </Box>
            <IconButton size="large" sx={maximizeButton} onClick={handleClose}>
              <HighlightOffIcon />
            </IconButton>
          </DialogTitle>
        </Box>
        <DialogContent
          sx={{
            height: "100%",
          }}
        >
          <GridComponent
            rowData={sprints}
            idProp="id"
            initialState={{
              sorting: {
                sortModel: [{ sort: "dec" }],
              },
            }}
            columnDefs={columns(t, handleRowActionClick, role, Role)}
            isLoading={isLoading}
            gridApiRef={gridApiRef}
            actionMethod={actionMethod}
            setIsSubmitDisabled={setIsSubmitDisabled}
          />
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 5,
            }}
          >
            <Button
              sx={{
                height: "40px",
                marginTop: "24px",
              }}
              variant="contained"
              disableElevation
              color="secondary"
              size="large"
              onClick={handleAddSprint}
            >
              <AddIcon
                sx={{
                  verticalAlign: "middle",
                }}
              />
              {t("add")} {t("sprint")}
            </Button>
            <Stack marginTop={3} direction="row">
              <LoadingButton
                variant="contained"
                disableElevation
                type="submit"
                size="large"
                loading={addLoading || updateLoading}
                loadingPosition="start"
                color="secondary"
                style={{ marginRight: "10px" }}
                onClick={handleSubmit}
                disabled={!isSubmitDisabled}
              >
                {t("Submit")}
              </LoadingButton>
              <Button
                variant="contained"
                color="inherit"
                size="large"
                disableElevation
                onClick={handleCancel}
              >
                {t("Cancel")}
              </Button>
            </Stack>
          </Box>
        </DialogContent>
      </Dialog>
      {sprintState?.action === "delete" && (
        <ConfirmationDialog
          onOpen={sprintState?.open}
          handleClose={handleConfirmationClose}
          titleContent={{ title: t("project_confirmation_title") }}
          text={t("sprint_confirmation_message")}
          actions={["Cancel", "Delete"]}
        />
      )}
    </Box>
  );
};

export default Sprint;
