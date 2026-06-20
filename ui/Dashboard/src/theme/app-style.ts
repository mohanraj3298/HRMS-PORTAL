import { Theme } from "@mui/system";
import { color } from "./base/light-colors";

export const appStyle = (theme: Theme) => {
  return {
    marginTop: "88px",
    padding: { xs: "15px", md: "15px 25px", lg: "17px 25px" },
    ".org-header": {
      ".rst__rowContents": {
        backgroundColor: "lightgray",
      },
      ".rst__lineHalfHorizontalRight": { opacity: 0 },
      ".rst__toolbarButton": { opacity: 0 },
      ".rst__node": { marginBottom: "-20px", display: "flex" },
      ".rst__node__rst__lineBlock": { flex: "0 0 auto" },
      ".rst__node__rst__nodeContent": {
        flex: "0 1 auto",
        left: "auto !important",
        position: "relative !important",
        top: "auto !important",
        width: "100%",
      },
      ".rst__rowTitle": { fontWeight: "normal" },
      ".rst__rowLabel": { width: "100% !important" },

      ".center": { textAlign: "center" },
    },
    ".pb-2": { paddingBottom: "2px" },
    ".pt-2": { paddingTop: "2px" },
  };
};

export const closeIconStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  position: "absolute",
  right: 2,
  top: 2,
  cursor: "pointer",
};

export const modalStyle = (size = "md") => {
  let width = 400;
  if (size === "lg") {
    width = 800;
  } else if (size === "sm") {
    width = 200;
  } else if (size === "xl") {
    width = 1000;
  }
  return {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: width,
    maxHeight: "80%",
    overflowY: "auto",
    bgcolor: "background.paper",
    border: `2px solid ${color.black}`,
    boxShadow: 24,
    color,
  };
};

export const buttonStyle = (size = "sm") => {
  let width = "100%";
  if (size === "sm") {
    width = "100px";
  } else if (size === "md") {
    width = "400px";
  }
  return { width };
};

export const documentFieldStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  borderRadius: "8px",
  padding: "8px 12px 8px 12px",
};
