import { Box, CssBaseline } from "@mui/material";
import { Role } from "Dashboard/enums";
import i18n from "Dashboard/i18n";
import SidebarLayout from "Dashboard/sidebarLayout";
import React from "react";
import ReactDOM from "react-dom/client";
import { I18nextProvider } from "react-i18next";
import { QueryClient, QueryClientProvider } from "react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import routes from "./common/routes";
import { sideNavItems } from "./components/common/data/side-nav";
import "./index.css";

const App = () => {
  const queryClient = new QueryClient();

  return (
    <BrowserRouter>
      <I18nextProvider i18n={i18n}>
        <QueryClientProvider client={queryClient}>
          <Box>
            <SidebarLayout navItems={sideNavItems} role={Role.Admin} />
            <CssBaseline />
            <Box sx={{ marginLeft: "290px" }}>
              <Routes>
                {routes?.map((route, index) => (
                  <Route
                    key={index}
                    path={route.path}
                    element={route.element}
                  />
                ))}
              </Routes>
            </Box>
          </Box>
        </QueryClientProvider>
      </I18nextProvider>
    </BrowserRouter>
  );
};
const rootElement = document.getElementById("app");
if (!rootElement) throw new Error("Failed to find the root element");

const root = ReactDOM.createRoot(rootElement as HTMLElement);

root.render(<App />);
