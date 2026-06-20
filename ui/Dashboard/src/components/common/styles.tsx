import { color } from "../../theme/base/light-colors";

export const ToolbarStyle = {
  backgroundColor: "white",
  borderBottomWidth: "5px",
  borderBottomStyle: "solid",
  color: "black",
  borderBottomColor: "rgb(48, 51, 147)",
};

export const CustomToolbarStyle = {
  padding: "10px",
  backgroundColor: color.white,
  borderRadius: "15px 15px 0px 0px",
  paddingRight: "20px",
  justifyContent: {
    lg: "space-between",
    ".MuiBox-root": {
      ".MuiButton-root": {
        padding: 0,
        minWidth: "inherit",
        width: "20px",
        height: "20px",
        marginLeft: "20px",
        textAlign: "center",
        ".MuiButton-startIcon": {
          marginRight: 0,
          marginLeft: 0,
          ".MuiSvgIcon-root": {
            fontSize: "20px",
            color: color.svgIcon,
          },
        },
      },
      ".MuiButton-text": {
        fontSize: 0,
      },
    },
  },
};

export const ToolbarQuickFilterStyle = {
  width: {
    md: "50%",
    lg: "auto",
    marginLeft: "10px",
    marginRight: "15px",
  },
};

export const AppHeaderToolbarStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  paddingRight: "0px !important",
  paddingLeft: "0px !important",
};

export const AppHeaderAvatarStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

export const AppHeaderAppBarStyle = {
  paddingLeft: 290 + 40 + "px",
  paddingRight: 20 + "px",
  left: 0,
  right: 0,
  backgroundColor: "lightgrey",
  color: "black",
};
