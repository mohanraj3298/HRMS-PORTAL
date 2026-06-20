import { Dialog, DialogContent } from "@mui/material";
import React from "react";

interface Props {
  previewState: [any,React.Dispatch<React.SetStateAction<any>>];
}

const dialogWidth = 600;
const dialogHeight = 600;

const PreviewImageDialog: React.FC<Props> = ({
  previewState,
}) => {
  const [preview, setPreview] = previewState;

const handleClose = (e,reason) => {
  if(reason === "backdropClick") {
    setPreview((prevState) => ({ ...prevState, open: false }));
  }
}
  return (
    <Dialog
      open={preview.open}
      maxWidth="xl"
      onClose={handleClose}
      PaperProps={{
        sx: {
          maxWidth: `${dialogWidth}px`,
          width: `${dialogWidth}px`,
          borderRadius: "8px",
          height: `${dialogHeight}px`,
          overflow: "hidden",
          background: "transparent",
        },
      }}
    >
      <DialogContent
        sx={{ overflow: "hidden", p: "0px", backgroundColor: "white" }}
      >
        {preview?.fileType === "pdf" ? (
          <iframe
            src={preview.url}
            loading="eager"
            width="600px"
            height="600px"
          />
         ) : (
          <img
            src={preview.url}
            loading="eager"
            width={dialogWidth}
            height={dialogHeight}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PreviewImageDialog;
