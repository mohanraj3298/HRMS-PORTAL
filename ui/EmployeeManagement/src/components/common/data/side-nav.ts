import AssistantIcon from "@mui/icons-material/Assistant";
import HomeIcon from "@mui/icons-material/Home";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import DescriptionIcon from "@mui/icons-material/Description";

export const sideNavItems = {
  text: "sidebar_title",
  icon: AssistantIcon,
  employee: [
    {
      text: "home_sidebar_menu",
      path: "/employee",
      icon: HomeIcon,
    },
    {
      text: "logout_sidebar_menu",
      path: "/logout",
      icon: LogoutOutlinedIcon,
    },
  ],
  teamLead: [
    {
      text: "home_sidebar_menu",
      path: "/employee",
      icon: HomeIcon,
    },
    {
      text: "logout_sidebar_menu",
      path: "/logout",
      icon: LogoutOutlinedIcon,
    },
  ],
  admin: [
    {
      text: "home_sidebar_menu",
      path: "/employee",
      icon: HomeIcon,
    },
    {
      text: "metadata_sidebar_menu",
      path: "/metadata",
      icon: DescriptionIcon,
    },
    {
      text: "logout_sidebar_menu",
      path: "/logout",
      icon: LogoutOutlinedIcon,
    },
  ],
};
