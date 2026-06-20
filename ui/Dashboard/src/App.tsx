import { EventType, PublicClientApplication } from "@azure/msal-browser";
import { MsalProvider } from "@azure/msal-react";
import { ThemeProvider } from "@mui/material/styles";
import React from "react";
import ReactDOM from "react-dom/client";
import { I18nextProvider } from "react-i18next";
import { QueryClient, QueryClientProvider } from "react-query";
import { BrowserRouter } from "react-router-dom";
import { setData } from "./common/app-data";
import { msalConfig } from "./common/msal-config";
import AppContextProvider from "./components/common/context";
import i18n from "./i18n";
import "./index.css";
import Dashboard from "./pages/dashboard/dashboard";
import theme from "./theme/light-theme";

const App = () => {
  const msalInstance = new PublicClientApplication(msalConfig);
  const queryClient = new QueryClient();

  msalInstance.addEventCallback((event: any) => {
    if (event.eventType === EventType.LOGIN_SUCCESS) {
      console.log("event", event);
      msalInstance.setActiveAccount(event.payload?.account);
      setData("userMsalData", event.payload?.account);
    }
  });

  return (
    <React.StrictMode>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <QueryClientProvider client={queryClient}>
            <MsalProvider instance={msalInstance}>
              <I18nextProvider i18n={i18n}>
                <AppContextProvider>
                  <Dashboard />
                </AppContextProvider>
              </I18nextProvider>
            </MsalProvider>
          </QueryClientProvider>
        </ThemeProvider>
      </BrowserRouter>
    </React.StrictMode>
  );
};
const rootElement = document.getElementById("app");
if (!rootElement) throw new Error("Failed to find the root element");

const root = ReactDOM.createRoot(rootElement as HTMLElement);

root.render(<App />);
