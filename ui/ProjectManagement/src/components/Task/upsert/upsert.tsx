import { yupResolver } from "@hookform/resolvers/yup";
import { LoadingButton } from "@mui/lab";
import { Box, CircularProgress, Grid, Typography } from "@mui/material";
import { getData } from "Dashboard/appData";
import { Role } from "Dashboard/enums";
import FormFields from "Dashboard/formFields";
import React from "react";
import { useForm, useFormState } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { TASKS_KEY } from "../../../common/QueryKeys";
import UseProjectsApi from "../../../hooks/api/ProjectsApi";
import UseTaskApi from "../../../hooks/api/TaskApi";
import { generateSprint } from "../../constants";
import { FormValues, fieldSchema, formDefaultValues } from "./form-data";
import { validationSchema } from "./validation-schema";

interface Props {
  row?: any;
  handleSuccess?: (message: string) => void;
  handleError?: (message: string) => void;
}

const TaskUpsert = ({ row, handleSuccess, handleError }: Props) => {
  const user = getData("userMsalData");
  let role = user?.idTokenClaims?.roles[0];
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [taskData, setTaskData] = React.useState(row);
  const isUpdate = Boolean(taskData?.name);
  const [resolverSchema, setResolverSchema] = React.useState(
    validationSchema(t, role, isUpdate, Role)
  );
  const { useListAllProjects } = UseProjectsApi();
  const { useAddTask, useUpdateTask } = UseTaskApi();
  const { data: projects } = useListAllProjects();
  const { mutate: mutateAddTask, isLoading: addIsLoading } = useAddTask();
  const { mutate: mutateUpdateTask, isLoading: updateIsLoading } =
    useUpdateTask();

  React.useEffect(() => {
    taskForm.reset();
    setResolverSchema(validationSchema(t, role, isUpdate, Role));
  }, [role, isUpdate, taskData]);

  const taskForm = useForm<FormValues>({
    defaultValues: formDefaultValues(
      taskData,
      role,
      isUpdate,
      Role
    ) as FormValues,
    resolver: yupResolver(resolverSchema),
    mode: "all",
    shouldFocusError: true,
    criteriaMode: "all",
  });

  const { isDirty, isValid, errors } = useFormState({
    control: taskForm.control,
  });

  const form: any = {
    ...taskForm,
    formState: { ...taskForm.formState, errors },
  };

  const { getValues, trigger, watch, formState, resetField } = form;

  React.useEffect(() => {
    const isStartDate =
      formState?.defaultValues?.startDate === getValues("startDate");

    if (!isStartDate && Boolean(getValues("endDate"))) {
      trigger("endDate");
    }
  }, [watch("startDate")]);

  const RoleBasedFormFields = fieldSchema?.filter((field) => {
    return role === Role.Employee
      ? ["status", "notes"].includes(field?.name)
      : isUpdate
      ? !["notes", "projectId"].includes(field?.name)
      : !["status", "notes"].includes(field?.name);
  });

  const dropDownList = React.useMemo(() => {
    const selectedProjectId = getValues("projectId");

    const filteredProjects = projects?.filter(
      (project) => project.status !== "Completed"
    );

    const projectsList = filteredProjects?.map((project) => ({
      key: `${project.projectId} - ${project.name}`,
      value: project.projectId,
    }));

    const selectedProject = filteredProjects?.find(
      (project) =>
        project.projectId ===
        (isUpdate ? taskData?.projectId : selectedProjectId)
    );

    const sprintList = selectedProject?.sprints?.map((sprint) => ({
      key: generateSprint(sprint.sprintId),
      value: sprint.sprintId,
    }));

    return { projectsList, sprintList };
  }, [projects, getValues("projectId"), taskData?.projectId, isUpdate]);

  React.useEffect(() => {
    resetField("sprintId");
  }, [watch("projectId")]);

  const callback = (successMessage) => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [TASKS_KEY] });
      handleSuccess?.(response?.message || successMessage);
    },
    onError: (errorResponse) => {
      handleError?.(errorResponse?.response?.data?.error?.message);
    },
  });

  const onSubmit = (data) => {
    if (isUpdate) {
      mutateUpdateTask({ ...data, taskId: taskData?.taskId }, callback(""));
    } else {
      mutateAddTask(data, callback(t("task_added_success_message")));
    }
  };

  return (
    <React.Fragment>
      <Box sx={{ padding: "16px 25px" }}>
        <Typography variant="h6">
          {isUpdate ? t("update") : t("add")} {t("task")}
        </Typography>
        <Box sx={{ marginTop: "26px" }}>
          <form onSubmit={taskForm.handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={2} mb={2}>
              {RoleBasedFormFields?.map((field, i) => (
                <FormFields
                  key={i}
                  fieldProperties={{
                    ...field,
                    required:
                      field?.name === "status"
                        ? role === Role.Employee
                        : field?.required,
                  }}
                  form={form}
                  options={
                    field?.name == "projectId"
                      ? dropDownList.projectsList
                      : field?.name == "sprintId"
                      ? dropDownList.sprintList
                      : field?.options
                  }
                />
              ))}
            </Grid>
            <LoadingButton
              variant="contained"
              fullWidth
              disableElevation
              size="large"
              type="submit"
              loading={addIsLoading || updateIsLoading}
              loadingIndicator={<CircularProgress color="inherit" size={25} />}
              loadingPosition="start"
              disabled={!(isValid && isDirty)}
            >
              {isUpdate ? t("update") : t("add")}
            </LoadingButton>
          </form>
        </Box>
      </Box>
    </React.Fragment>
  );
};

export default TaskUpsert;
