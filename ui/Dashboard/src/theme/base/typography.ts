import { color } from "./light-colors";

export const baseProperties = {
  baseFontFamily: ["IBM Plex Sans", "sans-serif"],
  baseFontSize: 14,
  lineHeight: 22,
};
export const typography = {
  h1: "2.65em",
  h2: "",
  h3: "1.92em",
  h4: "1.4285714285714286em",
  h5: "",
  h6: "",
  body1: "",
  body2: "0.9285714285714286em",
  fontSize16: "1em",
};
export const fontWeight = {
  thin: 100,
  light: 300,
  regular: 400,
  medium: 500,
  bold: 700,
  black: 900,
};
export const authTitle = {
  fontSize: typography.h1,
  fontWeight: fontWeight.black,
  lineHeight: "62px",
  textTransform: "uppercase",
  letterSpacing: 5.44,
};

export const authSubHeading = {
  color: color.colorGrey,
  fontSize: typography.h3,
  fontWeight: fontWeight.black,
  lineHeight: "59px",
  letterSpacing: 3.27,
  marginTop: "67px",
  marginBottom: "40px",
};
