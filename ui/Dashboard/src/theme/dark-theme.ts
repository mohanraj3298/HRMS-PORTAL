import { createTheme } from "@mui/material";
import { color } from "./base/light-colors";
import { typographyOverwrite } from "./base/style";
import { authTitle } from "./base/typography";

const DarkTheme = createTheme({
  typography: {
    fontFamily: ["IBM Plex Sans", "sans-serif"].join(),
    // fontSize: 12.25,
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
    mode: "dark",
    primary: {
      main: color.primary,
      contrastText: color.white,
    },
    secondary: {
      main: color.secondary,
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
    error: {
      main: color.error,
      contrastText: color.white,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {},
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
  },
});

export default DarkTheme;
