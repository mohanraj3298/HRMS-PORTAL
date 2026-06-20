import { yupResolver } from "@hookform/resolvers/yup";
import { LoadingButton } from "@mui/lab";
import { Box, Grid, Typography } from "@mui/material";
import FormFields from "Dashboard/formField";
import UseLeaveTypeApi from "LeaveManagement/leaveTypeApi";
import React from "react";
import { useForm, useFormState } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { ATTENDANCE_KEY } from "../../../common/QueryKeys";
import AttendanceAPI from "../../../hook/api/attendance";
import { LeaveTypes } from "../../enums";
import {
  FormValues,
  fieldSchema,
  getDefaultValues,
  leaveTypeSchema,
} from "./field-schema";
import { ValidationSchema } from "./validation-schema";

interface Props {
  row?: any;
  handleSuccess?: (text: any) => void;
  handleError?: (text: any) => void;
}

const AttendanceUpsert = ({ row, handleSuccess, handleError }: Props) => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [attendanceData, setAttendanceData] = React.useState<any>(row);
  const isUpdate = Boolean(attendanceData?.employeeId);
  const { useAddAttendance, useEditAttendance } = AttendanceAPI();
  const { mutate: mutateAdd, isLoading: addIsLoading } = useAddAttendance();
  const { mutate: mutateUpdate, isLoading: updateIsLoading } =
    useEditAttendance();
  const { useListLeaveTypes } = UseLeaveTypeApi();
  const { data: leaveTypes } = useListLeaveTypes();
  const allowedLeaveTypes = new Set(Object.keys(LeaveTypes));
  const leaveTypeOptions = leaveTypes
    ?.filter(({ leaveType }) => allowedLeaveTypes.has(leaveType))
    ?.map(({ leaveType, id }) => ({
      key: `${LeaveTypes[leaveType]} - ${leaveType}`,
      value: id,
    }));
  const defaultValues = getDefaultValues(attendanceData);
  const attendanceForm = useForm<FormValues>({
    defaultValues: defaultValues,
    resolver: yupResolver(ValidationSchema(t)),
    mode: "all",
    shouldFocusError: true,
  });
  const { isDirty, isValid, errors } = useFormState({
    control: attendanceForm.control,
  });
  const updatingFormState = {
    ...attendanceForm,
    formState: { ...attendanceForm.formState, errors },
  };
  const { getValues, trigger, watch, formState } = updatingFormState;

  React.useEffect(() => {
    const isType = formState?.defaultValues?.type === getValues("type");
    if (
      (!isType && Boolean(getValues("status"))) ||
      ((!isType || isType) && isUpdate)
    ) {
      trigger("status");
    }
  }, [watch("type")]);

  const isShowLeaveTypeField = React.useMemo(() => {
    const type = attendanceForm.getValues("type");
    const status = attendanceForm.getValues("status");
    return (
      (type === "Leave" && status === "Absent" && !isUpdate) ||
      (attendanceForm.formState.defaultValues?.type === "Regular" &&
        type === "Leave" &&
        status === "Absent" &&
        isUpdate)
    );
  }, [attendanceForm, watch("type"), watch("status")]);

  const schema = [
    ...fieldSchema,
    ...((isShowLeaveTypeField && leaveTypeSchema) || []),
  ];

  const upsertCallback = (message) => {
    return {
      onSuccess: (response: any) => {
        queryClient.invalidateQueries({ queryKey: [ATTENDANCE_KEY] });
        if (handleSuccess) {
          handleSuccess(message);
        }
      },
      onError: (errorResponse: any) => {
        if (handleError) {
          handleError(errorResponse?.response?.data?.error?.message);
        }
      },
    };
  };

  const onSubmit = (data: any) => {
    if (isUpdate) {
      mutateUpdate(
        { ...data, id: attendanceData?.id },
        upsertCallback(t("attendance_update_success_message"))
      );
    } else {
      mutateAdd(data, upsertCallback(t("attendance_added_success_message")));
    }
  };

  return (
    <>
      <Box sx={{ padding: "16px 25px" }}>
        <Typography variant="h6">
          {isUpdate ? t("update") : t("add")} {t("attendance")}
        </Typography>
        <Box sx={{ marginTop: "26px" }}>
          <form noValidate onSubmit={attendanceForm.handleSubmit(onSubmit)}>
            <Grid container spacing={2} mb={2}>
              {schema?.map((field: any, index) => (
                <FormFields
                  key={field.name}
                  fieldProperties={field}
                  form={updatingFormState}
                  subFieldQueryKey={field?.subFieldQueryKey}
                  options={field.name === "leaveType" && leaveTypeOptions}
                />
              ))}
            </Grid>
            <LoadingButton
              fullWidth
              size="large"
              type="submit"
              variant="contained"
              color="success"
              disableElevation
              disabled={!(isValid && isDirty)}
              loading={addIsLoading || updateIsLoading}
            >
              {isUpdate ? t("update") : t("add")}
            </LoadingButton>
          </form>
        </Box>
      </Box>
    </>
  );
};

export default AttendanceUpsert;
