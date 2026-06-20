import { yupResolver } from "@hookform/resolvers/yup";
import { LoadingButton } from "@mui/lab";
import { Box, CircularProgress, Grid, Typography } from "@mui/material";
import FormFields from "Dashboard/formFields";
import React from "react";
import { useForm, useFormState } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { LEAVE_TYPES } from "../../../common/QueryKeys";
import UseLeaveTypeApi from "../../../hooks/api/LeaveTypeApi";
import { LeaveTypes } from "../../../pages/LeaveType/enums";
import { FormValues, fieldSchema, formDefaultValues } from "./form-data";
import { validationSchema } from "./validation-schema";

interface Props {
  row?: any;
  handleSuccess?: (message: string) => void;
  handleError?: (message: string) => void;
}

const LeaveTypeUpsert = ({ row, handleSuccess, handleError }: Props) => {
  const { t } = useTranslation();
  const isUpdate = Boolean(row?.leaveType);
  const queryClient = useQueryClient();
  const { useAddLeaveType, useUpdateLeaveType } = UseLeaveTypeApi();
  const { mutate: mutateAddLeaveType, isLoading: addIsLoading } =
    useAddLeaveType();
  const { mutate: mutateUpdateLeaveType, isLoading: updateIsLoading } =
    useUpdateLeaveType();

  const leaveTypeForm = useForm<FormValues>({
    defaultValues: formDefaultValues(row),
    resolver: yupResolver(validationSchema(t)),
    mode: "all",
    shouldFocusError: true,
    criteriaMode: "all",
  });

  const { isDirty, isValid, errors } = useFormState({
    control: leaveTypeForm?.control,
  });

  const form = {
    ...leaveTypeForm,
    formState: { ...leaveTypeForm.formState, errors },
  };

  const callback = (successMessage) => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [LEAVE_TYPES] });
      handleSuccess?.(response?.message || successMessage);
    },
    onError: (errorResponse) => {
      console.log("errorResponse", errorResponse);
      handleError?.(errorResponse?.response?.data?.error?.message);
    },
  });

  const onSubmit = (data) => {
    if (isUpdate) {
      mutateUpdateLeaveType(
        { ...data, id: row?.id },
        callback(t("leave_type_update_success_message"))
      );
    } else {
      mutateAddLeaveType(data, callback(t("leave_type_added_success_message")));
    }
  };

  const leaveTypesList = Object.keys(LeaveTypes).map((key) => ({
    key: `${LeaveTypes[key]} - ${key}`,
    value: key,
  }));

  return (
    <React.Fragment>
      <Box sx={{ padding: "16px 25px" }}>
        <Typography variant="h6">
          {isUpdate ? t("update") : t("add")} {t("leave_type")}
        </Typography>
        <Box sx={{ marginTop: "26px" }}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={2} mb={2}>
              {fieldSchema?.map((field, i) => (
                <FormFields
                  key={i}
                  fieldProperties={field}
                  form={form}
                  options={leaveTypesList}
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

export default LeaveTypeUpsert;
