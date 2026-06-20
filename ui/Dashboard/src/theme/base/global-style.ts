import { color } from "./light-colors";

export const globalCssBaselIne = {
  body: {
    backgroundColor: color.bodyBg,
    "&.body-auth": {
      height: "100vh",
      position: "relative",
      overflow: "hidden",
    },
  },
};
