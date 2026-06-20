import AssistantIcon from "@mui/icons-material/Assistant";
import DateRangeIcon from "@mui/icons-material/DateRange";
import HomeIcon from "@mui/icons-material/Home";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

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
      text: "attendance_sidebar_menu",
      path: "/attendance",
      icon: DateRangeIcon,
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
      text: "attendance_sidebar_menu",
      path: "/attendance",
      icon: DateRangeIcon,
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
      text: "attendance_sidebar_menu",
      path: "/attendance",
      icon: DateRangeIcon,
    },
    {
      text: "logout_sidebar_menu",
      path: "/logout",
      icon: LogoutOutlinedIcon,
    },
  ],
};
