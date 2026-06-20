import CloseIcon from "@mui/icons-material/Close";
import { IconButton, Snackbar } from "@mui/material";
import React from "react";
import { color } from "../../../../theme/base/light-colors";

export const SEVERITY = {
  SUCCESS: color.success,
  ERROR: color.error,
};

const toastStyle = (toast) => ({
  ".MuiPaper-root": {
    borderRadius: "5px",
    backgroundColor: toast.color,
  },
  ".MuiSnackbarContent-message": {
    padding: "8px",
  },
  ".MuiSnackbarContent-root": {
    fontSize: "14px",
    padding: "10px",
  },
});

interface IToastComponentProps {
  openState: [any, React.Dispatch<React.SetStateAction<any>>];
}

const Toast = ({ openState }: IToastComponentProps) => {
  const [toast, setToast] = openState;

  const handleAlertClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setToast((prev) => ({ ...prev, open: false }));
  };

  return (
    <Snackbar
      open={toast?.open}
      message={toast?.message}
      autoHideDuration={toast?.autoHideDuration || 3000}
      action={
        <IconButton color="inherit" onClick={handleAlertClose}>
          <CloseIcon />
        </IconButton>
      }
      onClose={handleAlertClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      key="top-right"
      sx={toastStyle(toast)}
    />
  );
};

export default Toast;
