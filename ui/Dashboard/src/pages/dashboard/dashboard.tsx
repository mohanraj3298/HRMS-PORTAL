import { useIsAuthenticated } from "@azure/msal-react";
import { Box, CssBaseline } from "@mui/material";
import React from "react";
import { Route, Routes } from "react-router-dom";
import routes from "../../common/routes";
import { SidebarLayout } from "../../components/common/Layout";
import { sideNavItems } from "../../components/data/side-nav";

const Dashboard = () => {
  const isAuthenticated = useIsAuthenticated();
  return (
    <Box>
      {isAuthenticated && <SidebarLayout navItems={sideNavItems} />}
      <CssBaseline />
      <Box sx={{ marginLeft: isAuthenticated ? "290px" : 0 }}>
        <Routes>
          {routes?.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
        </Routes>
      </Box>
    </Box>
  );
};

export default Dashboard;
