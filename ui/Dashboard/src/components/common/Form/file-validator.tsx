export const fileValidator = (file, allowedFileTypes) => {
  const fileType = file?.type?.split("/").pop();
  const isAllowedFile = allowedFileTypes?.split(",")?.includes(`.${fileType}`);
  const maxSize = 2 * 1024 * 1024;
  const isFileSizeValid = file?.size <= maxSize;
  const errorMessage = !isAllowedFile
    ? `The file extension '${fileType}' is forbidden. Allowed extensions are: ${allowedFileTypes}`
    : !isFileSizeValid
    ? "File size too large to upload. Maximum file size is 2MB"
    : "";
  return {
    isValid: isAllowedFile && isFileSizeValid,
    error: errorMessage,
  };
};
