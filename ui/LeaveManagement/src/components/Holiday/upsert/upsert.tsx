import { yupResolver } from "@hookform/resolvers/yup";
import { LoadingButton } from "@mui/lab";
import { Box, CircularProgress, Grid, Typography } from "@mui/material";
import FormFields from "Dashboard/formFields";
import React from "react";
import { useForm, useFormState } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { HOLIDAYS_KEY } from "../../../common/QueryKeys";
import { convertDateFormat } from "../../../common/helpers";
import UseHolidayApi from "../../../hooks/api/HolidayApi";
import { FormValues, fieldSchema, formDefaultValues } from "./form-data";
import { validationSchema } from "./validation-schema";

interface Props {
  row?: any;
  handleSuccess?: (message: string) => void;
  handleError?: (message: string) => void;
}

const HolidayUpsert = ({ row, handleSuccess, handleError }: Props) => {
  const { t } = useTranslation();
  const isUpdate = Boolean(row?.eventName);
  const queryClient = useQueryClient();
  const { useAddHoliday, useUpdateHoliday } = UseHolidayApi();
  const { mutate: mutateAddHoliday, isLoading: addIsLoading } = useAddHoliday();
  const { mutate: mutateUpdateHoliday, isLoading: updateIsLoading } =
    useUpdateHoliday();

  const holidayForm = useForm<FormValues>({
    defaultValues: formDefaultValues(row),
    resolver: yupResolver(validationSchema(t)),
    mode: "all",
    shouldFocusError: true,
    criteriaMode: "all",
  });

  const { isDirty, isValid, errors } = useFormState({
    control: holidayForm?.control,
  });

  const form = {
    ...holidayForm,
    formState: { ...holidayForm.formState, errors },
  };

  const callback = (successMessage) => ({
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [HOLIDAYS_KEY] });
      handleSuccess?.(response?.message || successMessage);
    },
    onError: (errorResponse) => {
      console.log("errorResponse", errorResponse);
      handleError?.(errorResponse?.response?.data?.error?.message);
    },
  });

  const onSubmit = (data) => {
    if (isUpdate) {
      const eventDate = convertDateFormat(data?.eventDate, "YYYY-MM-DD");
      mutateUpdateHoliday({ ...data, eventDate, id: row?.id }, callback(""));
    } else {
      mutateAddHoliday(data, callback(t("holiday_added_success_message")));
    }
  };

  return (
    <React.Fragment>
      <Box sx={{ padding: "16px 25px" }}>
        <Typography variant="h6">
          {isUpdate ? t("update") : t("add")} {t("holiday")}
        </Typography>
        <Box sx={{ marginTop: "26px" }}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={2} mb={2}>
              {fieldSchema?.map((field, i) => (
                <FormFields
                  key={i}
                  fieldProperties={field}
                  form={form}
                  options={[]}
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

export default HolidayUpsert;
