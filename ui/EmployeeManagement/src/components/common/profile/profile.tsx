import CheckIcon from "@mui/icons-material/Check";
import RestoreFromTrashIcon from "@mui/icons-material/RestoreFromTrash";
import { Avatar, Box, FormHelperText, IconButton } from "@mui/material";
import DocumentAPI from "Dashboard/documentApi";
import { fileValidator } from "Dashboard/fileValidator";
import React from "react";
import useProfilePhotoUrl from "./photo-url";

interface Props {
  onSubmit?: (x) => void;
  form?: any;
}

const Profile = ({ onSubmit, form }: Props) => {
  const { useUploadDocument } = DocumentAPI();
  const { mutate: uploadDocument } = useUploadDocument();
  const [errorMessage, setErrorMessage] = React.useState<any>("");
  const [uploadPhoto, setUploadPhoto] = React.useState<any | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const { getValues, setValue, formState } = form;
  const selectedFile = getValues("profilePhoto");
  const allowedFileTypes = ".pdf,.png,.jpg,.jpeg,.PNG,.JPG,.JPEG";
  const { previewState } = useProfilePhotoUrl(selectedFile);

  const handleAvatarClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const fileUpload = async (file) => {
    await uploadDocument(file, {
      onSuccess: async (response: any) => {
        setValue("profilePhoto", response.filename);
        setUploadPhoto(response.filename);
        setErrorMessage("");
      },
      onError: (error) => {
        console.log(error);
      },
    });
  };

  const handleInputChange = async (e) => {
    const file = e?.target?.files[0];
    const { isValid, error } = fileValidator(file, allowedFileTypes);
    if (file) {
      if (isValid) {
        const formData = new FormData();
        formData.append("file", file);
        await fileUpload(formData);
      } else {
        setErrorMessage(error);
      }
    }
  };

  const handleProfileClick = () => {
    onSubmit?.({ profilePhoto: selectedFile });
    setUploadPhoto(null);
  };

  return (
    <>
      <Avatar
        alt={previewState.url}
        src={previewState.url}
        onClick={handleAvatarClick}
        style={{
          cursor: "pointer",
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          border: "20px solid white",
        }}
      />
      <input
        type="file"
        name="profilePhoto"
        style={{ display: "none" }}
        ref={fileInputRef}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          handleInputChange(e)
        }
      />
      <Box sx={{ marginTop: "auto", marginLeft: "26px" }}>
        {uploadPhoto && (
          <IconButton>
            <CheckIcon onClick={handleProfileClick} />
          </IconButton>
        )}
        {uploadPhoto && (
          <IconButton
            onClick={() => {
              setUploadPhoto(null);
              setValue("profilePhoto", formState?.defaultValues?.profilePhoto);
            }}
          >
            <RestoreFromTrashIcon />
          </IconButton>
        )}
      </Box>
      {errorMessage && <FormHelperText error>{errorMessage}</FormHelperText>}
    </>
  );
};

export default Profile;
