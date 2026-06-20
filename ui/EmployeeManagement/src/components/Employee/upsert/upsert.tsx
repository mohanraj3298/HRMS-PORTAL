import { yupResolver } from "@hookform/resolvers/yup";
import { LoadingButton } from "@mui/lab";
import { Box, Grid, Typography } from "@mui/material";
import FieldArray from "Dashboard/fieldArray";
import FormFields from "Dashboard/formField";
import React from "react";
import { useForm, useFormState } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { EMPLOYEES_KEY } from "../../../common/QueryKeys";
import UseEmployeeApi from "../../../hooks/api/employee";
import ToggleSwitch from "../../common/Switch/switch";
import Profile from "../../common/profile/profile";
import {
  FormValues,
  fieldArrayInitialValues,
  fieldSchema,
  getDefaultValues,
} from "./form-data";
import { ValidationSchema } from "./validation-schema";

interface Props {
  row?: any;
  handleSuccess?: (text: any) => void;
  handleError?: (text: any) => void;
}

const EmployeeUpsert = ({ row, handleSuccess, handleError }: Props) => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { useAddEmployee, useEditEmployee } = UseEmployeeApi();
  const [employeeData, setEmployeeData] = React.useState<any>(row);
  const { mutate: mutateAdd, isLoading: addIsLoading } = useAddEmployee();
  const isUpdate = Boolean(employeeData?.firstName);
  const [isActive, setIsActive] = React.useState(
    isUpdate ? employeeData?.isActive : true
  );
  const { mutate: mutateUpdate, isLoading: updateIsLoading } =
    useEditEmployee();
  const defaultValues = getDefaultValues(employeeData, isUpdate);
  const employeeForm = useForm<FormValues>({
    defaultValues,
    resolver: yupResolver(ValidationSchema(t)),
    mode: "all",
    shouldFocusError: true,
  });
  const { isDirty, isValid, errors } = useFormState({
    control: employeeForm.control,
  });

  const updatingFormState = {
    ...employeeForm,
    formState: { ...employeeForm.formState, errors },
  };

  React.useEffect(() => {
    updatingFormState.reset();
  }, [isUpdate]);

  const upsertCallback = (message) => {
    return {
      onSuccess: (response: any) => {
        queryClient.invalidateQueries({ queryKey: [EMPLOYEES_KEY] });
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
      const dataCount = Object.keys(data).length;
      mutateUpdate(
        { ...data, empId: employeeData.empId },
        dataCount === 1
          ? {}
          : upsertCallback(t("employee_update_success_message"))
      );
    } else {
      mutateAdd(
        data,
        upsertCallback(t("employee_registration_success_message"))
      );
    }
  };

  return (
    <>
      <Box sx={{ padding: "16px 25px" }}>
        <Typography variant="h6" sx={{ marginLeft: "10px" }}>
          {isUpdate ? t("update") : t("add")} {t("employee")}
        </Typography>
        <form noValidate onSubmit={employeeForm.handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            <Grid
              item
              xs={5}
              sx={{
                display: "flex",
                alignItems: "end",
              }}
            >
              <ToggleSwitch
                isActive={isActive}
                onToggle={() => {
                  const newValue = !isActive;
                  setIsActive(newValue);
                  updatingFormState.setValue("isActive", newValue, {
                    shouldDirty: true,
                  });
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <Profile onSubmit={onSubmit} form={updatingFormState} />
            </Grid>
            {fieldSchema?.map((field, index) =>
              field.fieldtype !== "FieldArray" ? (
                <FormFields
                  key={field.name}
                  fieldProperties={field}
                  form={updatingFormState}
                  subFieldQueryKey={field.subFieldQueryKey}
                />
              ) : (
                <FieldArray
                  initialValues={fieldArrayInitialValues[field.name]}
                  key={field.name}
                  name={field.name}
                  form={updatingFormState}
                  fieldArrays={field.fields}
                />
              )
            )}
            <Grid
              item
              spacing={2}
              sm={6}
              sx={{
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <LoadingButton
                type="submit"
                variant="contained"
                color="success"
                disableElevation
                disabled={!(isValid && isDirty)}
                loading={addIsLoading || updateIsLoading}
              >
                {isUpdate ? t("update") : t("add")}
              </LoadingButton>
            </Grid>
          </Grid>
        </form>
      </Box>
    </>
  );
};

export default EmployeeUpsert;
