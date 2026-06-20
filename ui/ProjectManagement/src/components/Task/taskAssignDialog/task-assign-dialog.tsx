import { yupResolver } from "@hookform/resolvers/yup";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { LoadingButton } from "@mui/lab";
import {
  Box,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import { getData } from "Dashboard/appData";
import FormFields from "Dashboard/formFields";
import React from "react";
import { useForm, useFormState } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import * as yup from "yup";
import { TASKS_KEY } from "../../../common/QueryKeys";
import UseEmployeeApi from "../../../hooks/api/EmployeeApi";
import UseTaskApi from "../../../hooks/api/TaskApi";
import { dialogStyle, maximizeButton } from "../../style";

interface Props {
  openState: [any, React.Dispatch<React.SetStateAction<any>>];
}

const AssignDialog = ({ openState }: Props) => {
  const user = getData("userMsalData");
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { useUpdateTask } = UseTaskApi();
  const { useListAllEmployees } = UseEmployeeApi();
  const { mutate: mutateUpdateTask, isLoading: updateIsLoading } =
    useUpdateTask();
  const { data: employees }: any = useListAllEmployees();
  const [onOpen, setOnOpen] = openState;
  const { row, open } = onOpen;

  const handleClose = () => {
    setOnOpen((prevState) => ({ ...prevState, open: false, action: "" }));
  };

  const callback = () => {
    return {
      onSuccess: (response) => {
        queryClient.invalidateQueries({ queryKey: [TASKS_KEY] });
        setOnOpen((prevState) => ({ ...prevState, open: false, action: "" }));
      },
      onError: (errorResponse) => {
        console.log("errorResponse", errorResponse);
      },
    };
  };

  const onSubmit = (data) => {
    mutateUpdateTask(
      { ...data, assignedBy: user?.name, taskId: row?.taskId },
      callback()
    );
  };

  const assignForm = useForm<{ employeeId: number }>({
    defaultValues: { employeeId: row?.employeeId || "" },
    resolver: yupResolver(
      yup.object({
        employeeId: yup.number().required(t("employee_employee_id_required")),
      })
    ),
    mode: "all",
    shouldFocusError: true,
  });

  const { isDirty, isValid } = useFormState({ control: assignForm.control });

  const employeesList = React.useMemo(() => {
    return employees?.rows
      ?.filter((employee) => employee?.isActive)
      ?.map((employee) => ({
        key: `${employee.empId} - ${employee.firstName} ${employee.lastName}`,
        value: employee.empId,
      }));
  }, [employees]);

  return (
    <Box>
      <Dialog
        open={open}
        sx={dialogStyle}
        fullWidth
        maxWidth="xs"
        onClose={handleClose}
      >
        <Box>
          <DialogTitle
            sx={{ display: "flex", justifyContent: "space-between" }}
          >
            <Box color="#73c044">
              {row?.employeeId && "Re"}
              {t("task_assign_task")}
            </Box>
            <IconButton size="large" sx={maximizeButton} onClick={handleClose}>
              <HighlightOffIcon />
            </IconButton>
          </DialogTitle>
        </Box>
        <DialogContent>
          <Typography
            mb={3}
            sx={{
              ":first-letter": { textTransform: "capitalize" },
              fontWeight: "500",
              fontSize: "20px",
            }}
          >
            {row?.name}{" "}
            <span style={{ color: "lightgrey" }}>#{row?.taskId}</span>
          </Typography>
          <Box sx={{ marginTop: "10px" }}>
            <form onSubmit={assignForm.handleSubmit(onSubmit)} noValidate>
              <FormFields
                form={assignForm}
                fieldProperties={{
                  name: "employeeId",
                  label: "Employee Id",
                  required: true,
                  fieldtype: "SelectField",
                }}
                options={employeesList}
              />
              <LoadingButton
                variant="contained"
                fullWidth
                disableElevation
                size="large"
                type="submit"
                sx={{ marginTop: "10px" }}
                loading={updateIsLoading}
                loadingIndicator={
                  <CircularProgress color="inherit" size={25} />
                }
                loadingPosition="start"
                disabled={!(isDirty && isValid)}
              >
                {t("task_assign_button")}
              </LoadingButton>
            </form>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default AssignDialog;
