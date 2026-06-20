import { useMsal } from "@azure/msal-react";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import {
  Box,
  Collapse,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import UseEmployeeApi from "EmployeeManagement/EmployeeApi";
import React from "react";
import { useTranslation } from "react-i18next";
import { Outlet, useNavigate } from "react-router-dom";
import { AppHeader } from ".";
import { clearData, getData, setData } from "../../../common/app-data";
import { sideBarDrawerStyle } from "../../../theme/base/style";

const SidebarLayout = ({ navItems }: any) => {
  const { t } = useTranslation();
  const { instance } = useMsal();
  const navigate = useNavigate();
  const user = getData("userMsalData");
  const userEmail = user?.username || "";
  let role = user?.idTokenClaims?.roles[0];
  const { useListEmployeeByEmailId } = UseEmployeeApi();
  const { data } = useListEmployeeByEmailId(userEmail);
  const [openItems, setOpenItems] = React.useState({});

  React.useEffect(() => {
    setData("currentUser", data);
  }, [data]);

  const toggleCollapse = (id) => {
    setOpenItems((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  const handleMenuClick = (option, id, isChild = false) => {
    if (t(option.text) !== "Logout") {
      if (!isChild) {
        toggleCollapse(id);
      }
      return navigate(option?.path);
    }
    clearData();
    instance.logoutRedirect({ postLogoutRedirectUri: "/" });
  };

  return (
    <Box>
      <Drawer
        sx={sideBarDrawerStyle}
        variant="permanent"
        anchor="left"
        open={true}
        hideBackdrop
        elevation={10}
      >
        <Box sx={{ textAlign: "center", color: "white" }}>
          <IconButton sx={{ verticalAlign: "middle" }} className="logo">
            {navItems?.icon && React.createElement(navItems?.icon)}
          </IconButton>
          <Box component="span" sx={{ marginLeft: 1 }}>
            {t(navItems?.text)}
          </Box>
        </Box>
        <List className="sidebarItems">
          {navItems[role]?.map((item, i) => (
            <React.Fragment key={i}>
              <ListItemButton
                className={`${
                  item.path == window?.location?.pathname ? "active" : ""
                }`}
                onClick={() => handleMenuClick(item, i, false)}
              >
                <ListItemIcon sx={{ minWidth: "40px" }}>
                  {React.createElement(item.icon)}
                </ListItemIcon>
                <ListItemText>{t(item.text)}</ListItemText>
                {item.children &&
                  (openItems[i] ? <ExpandLess /> : <ExpandMore />)}
              </ListItemButton>

              {item.children && (
                <Collapse in={openItems[i]} timeout="auto" unmountOnExit>
                  <List className="sidebarItems">
                    {item.children?.map((subItem, subIndex) => (
                      <ListItemButton
                        key={subIndex}
                        className={`${
                          subItem.path == window?.location?.pathname
                            ? "active"
                            : ""
                        }`}
                        onClick={() => handleMenuClick(subItem, i, true)}
                      >
                        <ListItemIcon sx={{ minWidth: "40px" }}>
                          {React.createElement(subItem.icon)}
                        </ListItemIcon>
                        <ListItemText>{t(subItem.text)}</ListItemText>
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          ))}
        </List>
      </Drawer>
      <AppHeader user={data} />
      <Box
        sx={{
          paddingLeft: 0,
          paddingTop: "100px",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default SidebarLayout;
