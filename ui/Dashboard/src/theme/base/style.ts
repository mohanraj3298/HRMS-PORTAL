import { color } from "./light-colors";
import { typography } from "./typography";

export const typographyOverwrite = {
  h1: typography.h1,
  h2: typography.h2,
  h3: typography.h3,
  h4: typography.h4,
  h5: typography.h5,
  h6: typography.h6,
  body1: typography.body1,
  body2: typography.body2,
};

export const filledInputField = {
  backgroundColor: color.white,
  borderRadius: "8px",
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: color.formBorderColor,
  "&:hover": {
    backgroundColor: color.white,
  },
  "&.Mui-focused": {
    backgroundColor: color.white,
  },
};

export const sideBarDrawerStyle = {
  width: 290,
  flexShrink: 0,
  zIndex: "1200",
  "& .MuiDrawer-paper": {
    width: "290px",
    boxSizing: "border-box",
    padding: "16px",
    zIndex: "1200",
    backgroundColor: "black",
  },
};