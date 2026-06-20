import { yupResolver } from "@hookform/resolvers/yup";
import { LoadingButton } from "@mui/lab";
import { Box, CircularProgress, Grid, Typography } from "@mui/material";
import { getData } from "Dashboard/appData";
import { Role } from "Dashboard/enums";
import FormFields from "Dashboard/formFields";
import React from "react";
import { useForm, useFormState, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { LEAVES_KEY } from "../../../common/QueryKeys";
import UseLeaveApi from "../../../hooks/api/LeaveApi";
import UseLeaveTypeApi from "../../../hooks/api/LeaveTypeApi";
import { LeaveTypes } from "../../../pages/LeaveType/enums";
import { leaveStatus } from "../../constants";
import { FormValues, fieldSchema, formDefaultValues } from "./form-data";
import { validationSchema } from "./validation-schema";

interface Props {
  row?: any;
  handleSuccess?: (message: string) => void;
  handleError?: (message: string) => void;
}

const LeaveUpsert = ({ row, handleSuccess, handleError }: Props) => {
  const user = getData("userMsalData");
  const userData = getData("currentUser");
  let role = user?.idTokenClaims?.roles[0];
  const employeeId = role == Role.Employee ? userData?.empId : "";
  const isUpdate = Boolean(row?.reason);
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { useListLeaveTypes } = UseLeaveTypeApi();
  const { useAddLeave, useUpdateLeave } = UseLeaveApi();
  const { mutate: mutateAddLeave, isLoading: addIsLoading } = useAddLeave();
  const { mutate: mutateUpdateLeave, isLoading: updateIsLoading } =
    useUpdateLeave();
  const { data: leaveTypes } = useListLeaveTypes();

  const leaveTypesList = leaveTypes?.map(({ leaveType }) => ({
    key: `${LeaveTypes[leaveType]} - ${leaveType}`,
    value: leaveType,
  }));

  const getLeaveData = (key, value) =>
    leaveTypes?.find((leaveType) => leaveType?.[key] == value);

  const leaveForm = useForm<FormValues>({
    defaultValues: formDefaultValues(
      {
        ...row,
        leaveTypeId: getLeaveData("id", row?.leaveTypeId)?.leaveType || "",
      },
      role,
      isUpdate,
      Role
    ),
    resolver: yupResolver(validationSchema(t, role, Role)),
    mode: "all",
    shouldFocusError: true,
    criteriaMode: "all",
  });

  const { isDirty, isValid, errors } = useFormState({
    control: leaveForm?.control,
  });

  const form = {
    ...leaveForm,
    formState: { ...leaveForm.formState, errors: errors },
  };

  const { getValues, trigger } = form;
  const fromDate = useWatch({ control: form.control, name: "dateFrom" });
  const currentStatus = form.watch("status");

  React.useEffect(() => {
    const dateFrom = getValues("dateFrom");
    const dateTo = getValues("dateTo");
    if (dateFrom && dateTo) {
      if (dateTo <= dateFrom || dateFrom < dateTo) {
        trigger("dateTo");
      }
    }
  }, [fromDate]);

  const callback = (successMessage) => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [LEAVES_KEY] });
      handleSuccess?.(response?.message || successMessage);
    },
    onError: (error) => {
      handleError?.(error?.response?.data?.message);
    },
  });

  const onSubmit = (data) => {
    const leaveTypeId = getLeaveData("leaveType", data?.leaveTypeId)?.id;
    const requestData = { ...data, leaveTypeId };
    if (isUpdate) {
      mutateUpdateLeave(
        { ...requestData, id: row?.id },
        callback(t("leave_update_success_message"))
      );
    } else {
      mutateAddLeave(
        { ...requestData, employeeId },
        callback(t("leave_added_success_message"))
      );
    }
  };

  const updateFields = ["status", "additionalComment"];
  const roleBasedFieldSchema = fieldSchema.filter((field) =>
    role === Role.Employee
      ? !updateFields.includes(field?.name)
      : updateFields.includes(field?.name)
  );

  const fieldOptions = {
    status: leaveStatus,
    leaveTypeId: leaveTypesList,
  };

  const getFieldProperties = (field) => {
    if (field?.name === "additionalComment") {
      const isRejected = currentStatus === "Rejected";

      return {
        ...field,
        sx: {
          display: isRejected ? "inline-grid" : "none",
        },
        required: isRejected,
      };
    }

    return field;
  };

  React.useEffect(() => {
    if (currentStatus !== "Rejected") {
      form.resetField("additionalComment");
    }
  }, [currentStatus]);

  return (
    <React.Fragment>
      <Box sx={{ padding: "16px 25px" }}>
        <Typography variant="h6">
          {isUpdate ? t("update") : t("add")} {t("leave")}
        </Typography>
        <Box sx={{ marginTop: "26px" }}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={2} mb={2}>
              {roleBasedFieldSchema?.map((field, i) => (
                <FormFields
                  key={i}
                  fieldProperties={getFieldProperties(field)}
                  form={form}
                  options={fieldOptions[field?.name]}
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

export default LeaveUpsert;
