import { yupResolver } from "@hookform/resolvers/yup";
import { LoadingButton } from "@mui/lab";
import { Box, Grid, Typography } from "@mui/material";
import FieldArray from "Dashboard/fieldArray";
import FormFields from "Dashboard/formField";
import React from "react";
import { useForm, useFormState, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "react-query";
import { METADATA_KEY } from "../../../common/QueryKeys";
import CollectionAPI from "../../../hooks/api/collections";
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

const MetaDataUpsert = ({ row, handleSuccess, handleError }: Props) => {
  const isUpdate = Boolean(row?.name);
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [metaData, setMetaData] = React.useState<any>(row);
  const { useAddMetaData, useEditMetaData } = CollectionAPI();
  const { mutate: mutateAdd, isLoading: addIsLoading } = useAddMetaData();
  const { mutate: mutateUpdate, isLoading: updateIsLoading } =
    useEditMetaData();
  const defaultValues = getDefaultValues(metaData);
  const metaDataForm = useForm<FormValues>({
    defaultValues,
    resolver: yupResolver(ValidationSchema(t)),
    mode: "all",
    shouldFocusError: true,
    criteriaMode: "all",
  });
  const { isDirty, isValid, errors } = useFormState({
    control: metaDataForm.control,
  });

  const updatingFormState = {
    ...metaDataForm,
    formState: { ...metaDataForm.formState, errors },
  };
  const { trigger } = updatingFormState;

  React.useEffect(() => {
    updatingFormState.reset();
  }, [isUpdate]);

  const collectionItems:any = useWatch<FormValues>({
    control: metaDataForm.control,
    name: "collectionItems",
  });

  React.useEffect(() => {
    const keyData = collectionItems?.map(({ key }) => key);
    const valueData = collectionItems?.map(({value}) => value);

      for (let i = 0; i < keyData.length; i++) {
        if (
          (keyData[i] !== valueData[i] || keyData[i] === valueData[i]) &&
          Boolean(valueData[i] && keyData[i])
        ) {
          trigger(`collectionItems.${i}.value`);
        }
      }
  }, [collectionItems]);

  const upsertCallback = (message) => {
    return {
      onSuccess: (response: any) => {
        queryClient.invalidateQueries({ queryKey: [METADATA_KEY] });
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
      mutateUpdate(data, upsertCallback(t("meta_data_update_success_message")));
    } else {
      mutateAdd(data, upsertCallback(t("meta_data_added_success_message")));
    }
  };

  return (
    <Box sx={{ padding: "16px 25px" }}>
      <Typography variant="h6" sx={{ marginLeft: "10px" }}>
        {isUpdate ? t("update") : t("add")} {t("meta_data")}
      </Typography>
      <Box sx={{ marginTop: "26px" }}>
        <form onSubmit={metaDataForm.handleSubmit(onSubmit)} noValidate>
          <Grid container spacing={2} mb={2}>
            {fieldSchema?.map((field, index) =>
              field.fieldtype !== "FieldArray" ? (
                <FormFields
                  key={field.name}
                  fieldProperties={field}
                  form={updatingFormState}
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
          </Grid>
          <LoadingButton
            sx={{ marginTop: "20px" }}
            fullWidth
            size="large"
            type="submit"
            variant="contained"
            color="success"
            disableElevation
            disabled={!(isValid && isDirty)}
            loading={addIsLoading || updateIsLoading}
          >
            {t("submit_button")}
          </LoadingButton>
        </form>
      </Box>
    </Box>
  );
};

export default MetaDataUpsert;
