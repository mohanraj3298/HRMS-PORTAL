import AssistantIcon from "@mui/icons-material/Assistant";
import { AppBar, Avatar, Box, Toolbar } from "@mui/material";
import useProfilePhotoUrl from "EmployeeManagement/ProfilePhotoUrl";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  AppHeaderAppBarStyle,
  AppHeaderAvatarStyle,
  AppHeaderToolbarStyle,
} from "../styles";

const AppHeader = ({ user }: any) => {
  const { t } = useTranslation();
  const selectedFile = user?.profilePhoto;
  const { previewState } = useProfilePhotoUrl(selectedFile);

  return (
    <Box
      component="main"
      sx={{
        paddingLeft: "290px",
        paddingRight: 20 + "px",
      }}
    >
      <AppBar elevation={0} sx={AppHeaderAppBarStyle}>
        <Toolbar sx={AppHeaderToolbarStyle}>
          <AssistantIcon sx={{ fontSize: "50px" }} />
          <Box sx={{ fontWeight: "bold" }}>
            <h2>
              {t("welcome_text")} {user?.firstName}
            </h2>
          </Box>
          <Box>
            <Box sx={AppHeaderAvatarStyle}>
              <Avatar
                sx={{ marginRight: "5px" }}
                alt={user?.firstName}
                src={previewState?.url}
              />
              <Box component={"span"}>{user?.firstName}</Box>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default AppHeader;
