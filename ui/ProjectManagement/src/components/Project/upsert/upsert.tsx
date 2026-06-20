import { yupResolver } from "@hookform/resolvers/yup";
import { LoadingButton } from "@mui/lab";
import { Box, CircularProgress, Grid, Typography } from "@mui/material";
import FormFields from "Dashboard/formFields";
import React from "react";
import { useForm, useFormState } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { PROJECTS_KEY } from "../../../common/QueryKeys";
import UseProjectsApi from "../../../hooks/api/ProjectsApi";
import { FormFieldType, fieldSchema, formDefaultValues } from "./form-data";
import { validationSchema } from "./validation-schema";

interface Props {
  row?: any;
  handleSuccess?: (message: string) => void;
  handleError?: (message: string) => void;
}

const ProjectUpsert = ({ row, handleSuccess, handleError }: Props) => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [projectData, setProjectData] = React.useState(row);
  const { useAddProject, useUpdateProject } = UseProjectsApi();
  const { mutate: mutateAddProject, isLoading: addIsLoading } = useAddProject();
  const { mutate: mutateUpdateProject, isLoading: updateIsLoading } =
    useUpdateProject();
  const isUpdate = Boolean(projectData?.name);

  const projectForm = useForm<FormFieldType>({
    defaultValues: formDefaultValues(projectData),
    resolver: yupResolver(validationSchema(t)),
    mode: "all",
    shouldFocusError: true,
    criteriaMode: "all",
  });

  const { isDirty, isValid, errors } = useFormState({
    control: projectForm.control,
  });

  const callback = (successMessage) => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [PROJECTS_KEY] });
      handleSuccess?.(response?.message || successMessage);
    },
    onError: (errorResponse) => {
      handleError?.(errorResponse?.response?.data?.error?.message);
    },
  });

  const onSubmit = (data) => {
    if (isUpdate) {
      mutateUpdateProject(
        { ...data, projectId: projectData?.projectId },
        callback("")
      );
    } else {
      mutateAddProject(data, callback(t("project_added_success_message")));
    }
  };

  const form = {
    ...projectForm,
    formState: { ...projectForm.formState, errors },
  };

  return (
    <React.Fragment>
      <Box sx={{ padding: "16px 25px" }}>
        <Typography variant="h6">
          {isUpdate ? t("update") : t("add")} {t("project")}
        </Typography>
        <Box sx={{ marginTop: "26px" }}>
          <form onSubmit={projectForm.handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={2} mb={2}>
              {fieldSchema.map((field, i) => (
                <FormFields
                  key={i}
                  fieldProperties={field}
                  form={form}
                  options={field.options}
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

export default ProjectUpsert;
