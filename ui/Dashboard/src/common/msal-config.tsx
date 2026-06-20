import { Configuration } from "@azure/msal-browser";

export const msalConfig: Configuration = {
  auth: {
    clientId: "9c7244a8-4f41-453a-9a3a-f00698247793", // Replace with your Azure AD App Registration client ID
    authority:
      "https://login.microsoftonline.com/5b13594f-a8ba-4052-8609-9165b11047d6", // Replace with your Azure AD tenant ID
    // redirectUri: "/", // Replace with your redirect URI
    postLogoutRedirectUri: "/",
    navigateToLoginRequestUrl: false,
  },
  cache: {
    cacheLocation: "sessionStorage",
    storeAuthStateInCookie: false,
  },
  system: {
    loggerOptions: {
      loggerCallback: ({ level, message, containsPii }: any) => {
        if (containsPii) {
          return;
        }
        const logMethod = ["error", "warn", "info", "log"][level];
        logMethod && console[logMethod](message);
      },
    },
  },
};

export const loginRequest = {
  scopes: ["user.read"],
};

export const graphConfig = {
  graphMeEndpoint: "https://graph.microsoft.com/v1.0/me",
};
