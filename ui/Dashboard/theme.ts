import React from "react";
import { createTheme } from "@mui/material/styles";
import { createStyled } from "@mui/system";
import {
  Link as RouterLink,
  LinkProps as RouterLinkProps,
} from "react-router-dom";
import type {} from "@mui/x-data-grid/themeAugmentation";


export const LinkBehavior = React.forwardRef<
  HTMLAnchorElement,
  Omit<RouterLinkProps, "to"> & { href: RouterLinkProps["to"] }
>((props, ref) => {
  const { href, ...other } = props;
  // Map href (MUI) -> to (react-router)
  return React.createElement(RouterLink, { ref, to: href, ...other });
});

declare module "@mui/material/styles" {
  interface Palette {
    neutral: Palette["primary"];
    custom: Palette["primary"];
  }

  // allow configuration using `createTheme`
  interface PaletteOptions {
    neutral?: PaletteOptions["primary"];
    custom?: PaletteOptions["primary"];
  }
}

const defaultTritonTheme = createTheme({
  typography: {
    fontFamily: ["Roboto", '"Helvetica Neue"', "Arial", "sans-serif"].join(","),

    h1: {
      "&.color-white": {
        color: "#fff",
      },
    },
    h2: {
      "&.color-white": {
        color: "#fff",
      },
    },
    h3: {
      "&.color-white": {
        color: "#fff",
      },
    },
    h4: {
      "&.color-white": {
        color: "#fff",
      },
    },
    h5: {
      "&.color-white": {
        color: "#fff",
      },
    },
    h6: {
      fontSize: "20px",
      fontWeight: 500,
      lineHeight: "28px",
      "&.color-white": {
        color: "#fff",
      },
    },
    body1: {
      fontSize: "16px",
      lineHeight: "24px",
      color: "#263238",
      "&.color-white": {
        color: "#fff",
      },
    },
    body2: {
      fontSize: "14px",
      fontWeight: "400",
      lineHeight: "20px",
      letterSpacing: "0.25px",
      color: "#263238",
      "&.color-white": {
        color: "#fff",
      },
    },
    subtitle1: {
      "&.color-white": {
        color: "#fff",
      },
    },
    subtitle2: {
      "&.color-white": {
        color: "#fff",
      },
    },
  },

  palette: {
    neutral: {
      main: "red",
      contrastText: "#fff",
    },
    custom: {
      main: "red",
      contrastText: "#fff",
      dark: "#3CC13B",
    },
    primary: {
      main: "#225B7B",
      light: "#bababa",
      dark: "#122945",
      contrastText: "#d9d9d9",
    },
    secondary: {
      main: "#7dcdd1",
      dark: "#61c69e",
    },
    error: {
      main: "#d82f44",
    },
  },

  components: {
    MuiDataGrid: {
      styleOverrides: {
        root: {
          ".MuiDataGrid-main": {
            border: "none",
          },
          ".MuiDataGrid-columnHeaders": {
            // backgroundColor: "#F0F0F0",
            borderRadius: 0,
          },
          ".MuiDataGrid-cell": {
            borderLeft: "1px solid rgba(0,0,0,.1)",
            paddingTop: "8px",

            "&:last-child": {
              borderLeft: "0",
              borderRight: "1px solid rgba(0,0,0,.1)",
            },
          },

          ".MuiDataGrid-columnHeader": {
            borderLeft: "1px solid rgba(0,0,0,.1)",
          },

          ".MuiInputBase-inputTypeSearch": {
            paddingTop: "8px",
            paddingBottom: "8px",
            width: 350,
            minWidth: "20%",
            maxWidth: 350,
          },
        },
      },
    },
    // MuiDataGridMenu: {
    //   styleOverrides: {
    //     root: {
    //       ".MuiPaper-root": {
    //         backgroundColor: "#ff0"
    //       }
    //     }
    //   }
    // },
  },
});

export { defaultTritonTheme };

const styled = createStyled({ defaultTheme: defaultTritonTheme });
export default styled;
