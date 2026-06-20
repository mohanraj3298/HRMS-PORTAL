import DeleteIcon from "@mui/icons-material/Delete";
import DownloadIcon from "@mui/icons-material/Download";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import {
  Box,
  Button,
  FormHelperText,
  FormLabel,
  Grid,
  IconButton,
  TextField,
} from "@mui/material";
import useProfilePhotoUrl from "EmployeeManagement/ProfilePhotoUrl";
import fileSaver from "file-saver";
import React from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import DocumentAPI from "../../../../hook/api/document/document";
import { documentFieldStyle } from "../../../../theme/app-style";
import { color } from "../../../../theme/base/light-colors";
import PreviewImageDialog from "../../Dialog/PreviewImage/preview-image-dialog";
import { getDefaultValues, getError } from "../constant";
import { fileValidator } from "../file-validator";

interface IDocumentFieldProps {
  fieldProperties: any;
  form: UseFormReturn;
}

const DocumentField = ({ fieldProperties, form }: IDocumentFieldProps) => {
  const { t } = useTranslation();
  const { formState, register, control, getValues } = form;
  const { name = "", label, required, allowedFileTypes } = fieldProperties;
  const fileInputRef = React.useRef<any>(null);
  const [errorMessage, setErrorMessage] = React.useState<any>("");
  const { useUploadDocument, useDownloadDocument } = DocumentAPI();
  const { mutate: uploadDocument } = useUploadDocument();
  const { mutate: downloadDocument } = useDownloadDocument();
  const selectedFile = getValues(name);
  const { previewState, setPreviewState } = useProfilePhotoUrl(selectedFile);
  const isError = Boolean(
    errorMessage ||
      formState?.errors[name]?.message ||
      getError(formState, name)?.message
  );

  const isReadOnly = (value) => {
    const defaultValues = getDefaultValues(formState, name);
    return defaultValues === value;
  };

  const fileUpload = async (file, fieldOnChange) => {
    await uploadDocument(file, {
      onSuccess: async (response: any) => {
        fieldOnChange({ target: { name, value: response?.filename } });
        setErrorMessage("");
      },
      onError: (error) => {
        console.log(error);
      },
    });
  };

  const fileDownload = async (fileName) => {
    await downloadDocument(fileName, {
      onSuccess(data) {
        const blob = new Blob([data], { type: "text/json; charset=utf-8" });
        fileSaver.saveAs(blob, fileName);
      },
      onError(error) {
        console.log(error);
      },
    });
  };

  const handleInputChange = async (e, fieldOnChange) => {
    const file = e.target.files[0];
    const { isValid, error } = fileValidator(file, allowedFileTypes);
    if (file) {
      if (isValid) {
        const formData = new FormData();
        formData.append("file", file);
        await fileUpload(formData, fieldOnChange);
      } else {
        fieldOnChange({ target: { name, value: "" } });
        setErrorMessage(error);
      }
    }
  };

  const handleFileDelete = (fieldOnChange) => {
    fieldOnChange({ target: { name, value: "" } });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleOpenPreviewImage = () => {
    setPreviewState((prevState) => ({ ...prevState, open: true }));
  };

  return (
    <Box>
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <Box
            sx={{
              ...documentFieldStyle,
              border: `1px solid ${isError ? color.error : color.buttonGray}`,
            }}
          >
            <Grid container direction="row">
              <Grid xs={12} sm={12} md={7} lg={10} xl={10}>
                <FormLabel required={required} error={isError}>
                  {label}
                </FormLabel>
                <TextField
                  {...fieldProperties}
                  {...register(name)}
                  type="file"
                  onBlur={onBlur}
                  inputRef={fileInputRef}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleInputChange(e, onChange)
                  }
                  style={{ display: "none" }}
                  fullWidth
                  variant="outlined"
                  size="small"
                />
                <Box>
                  <Button
                    onClick={() => {
                      if (fileInputRef.current) {
                        fileInputRef.current.click();
                      }
                    }}
                    variant="outlined"
                    color="success"
                    sx={{ textTransform: "none" }}
                    startIcon={<FileUploadIcon />}
                  >
                    {t("upload_button")}
                  </Button>
                </Box>
                {value && (
                  <Grid
                    direction="row"
                    display="flex"
                    justifyContent="space-between"
                  >
                    <Grid>
                      {value}

                      <IconButton
                        sx={{
                          display: !isReadOnly(value) ? "inline" : "none",
                        }}
                        onClick={() => handleFileDelete(onChange)}
                        aria-label="delete"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Grid>
                    <Grid>
                      <Box
                        sx={{
                          display: "inline-grid",
                          border: `1px solid ${color.buttonGray}`,
                          borderRadius: "5px",
                          cursor: "pointer",
                          padding: "2px",
                        }}
                        onClick={() => {
                          handleOpenPreviewImage();
                        }}
                      >
                        {value?.slice(-6).split(".").includes("pdf") ? (
                          <PictureAsPdfOutlinedIcon
                            sx={{ width: 50, height: 40 }}
                            fontSize="large"
                            color="primary"
                            titleAccess="view pdf"
                            data-testid="open-preview"
                          />
                        ) : (
                          <img
                            src={previewState.url}
                            alt={value}
                            style={{ width: 50, height: 40 }}
                            title="view image"
                          />
                        )}
                      </Box>
                      <IconButton
                        sx={{
                          display: isReadOnly(value) ? "inline" : "none",
                          marginLeft: "10px",
                        }}
                        color="success"
                        onClick={() => fileDownload(value)}
                        aria-label="download"
                      >
                        <DownloadIcon sx={{ verticalAlign: "super" }} />
                      </IconButton>
                    </Grid>
                  </Grid>
                )}
              </Grid>
            </Grid>
          </Box>
        )}
      />
      <FormHelperText error={isError}>
        {errorMessage ||
          formState.errors[name]?.message ||
          getError(formState, name)?.message}
      </FormHelperText>
      {previewState.open && (
        <PreviewImageDialog previewState={[previewState, setPreviewState]} />
      )}
    </Box>
  );
};

export default DocumentField;
