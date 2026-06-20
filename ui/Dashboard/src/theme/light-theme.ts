import { createTheme } from "@mui/material";
import type {} from "@mui/x-data-grid/themeAugmentation";
import { globalCssBaselIne } from "./base/global-style";
import { color } from "./base/light-colors";
import { filledInputField, typographyOverwrite } from "./base/style";
import { authTitle } from "./base/typography";

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },

  typography: {
    fontFamily: ["IBM Plex Sans", "sans-serif"].join(),
    fontSize: 12.25,
    h1: {},
    h2: {},
    h3: {},
    h4: {},
    h5: {},
    h6: {},
    body1: {},
    body2: {},
  },

  palette: {
    //mode: 'light',
    primary: {
      main: color.primary,
      contrastText: color.white,
    },
    secondary: {
      main: color.secondary,
      contrastText: color.white,
    },

    error: {
      main: color.error,
      contrastText: color.white,
    },

    info: {
      main: color.info,
      contrastText: color.white,
    },
    warning: {
      main: color.warning,
      contrastText: color.white,
    },

    success: {
      main: color.success,
      contrastText: color.white,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ...globalCssBaselIne,
      },
    },
    MuiTypography: {
      styleOverrides: {
        ...typographyOverwrite,
        h1: {
          "&.auth-title": {
            ...authTitle,
          },
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          ...filledInputField,
        },
      },
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          ".MuiDataGrid-main": {
            border: "none",
          },
          ".MuiDataGrid-cell": {
            borderLeft: "1px solid rgba(0,0,0,.1)",
            paddingTop: "8px",
            paddingBottom: "8px",
            "&:last-child": {
              borderLeft: "0",
              borderRight: "1px solid rgba(0,0,0,.1)",
            },
          },
          "&.MuiDataGrid-root .MuiDataGrid-container--top [role=row]": {
            backgroundColor: color.gridRowColor,
          },
          ".MuiDataGrid-columnHeader": {
            borderLeft: "1px solid rgba(0,0,0,.1)",
            ".MuiDataGrid-columnHeaderTitle": {
              fontWeight: 500,
              fontSize: "15px",
            },
          },
          ".MuiDataGrid-virtualScrollerContent, .MuiDataGrid-footerContainer": {
            backgroundColor: color.white,
          },
          ".MuiInputBase-inputTypeSearch": {
            width: 350,
            minWidth: "20%",
            maxWidth: 350,
          },
          ".MuiMenu": {
            styleOverrides: {
              root: {
                ".MuiPaper-root": {
                  backgroundColor: color.yellow,
                },
              },
            },
          },
        },
      },
    },
    MuiPopper: {
      styleOverrides: {
        root: {
          ".MuiPaper-root": {
            borderRadius: 0,
            backgroundColor: color.white,
            boxShadow: "0px 14px 48px rgba(0,0,0,0.12)",
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          height: "auto",
          maxWidth: "600px",
          lineHeight: "18px",
          marginTop: "2px",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          ".MuiPaper-root": {
            backgroundColor: color.yellow,
          },
        },
      },
    },
  },
});

export default theme;
