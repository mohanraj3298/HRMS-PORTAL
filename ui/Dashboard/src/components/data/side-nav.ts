import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import AssistantIcon from "@mui/icons-material/Assistant";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DateRangeIcon from "@mui/icons-material/DateRange";
import DescriptionIcon from "@mui/icons-material/Description";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import EventNoteIcon from "@mui/icons-material/EventNote";
import HomeIcon from "@mui/icons-material/Home";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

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
      text: "Attendance",
      path: "/attendance",
      icon: DateRangeIcon,
    },
    {
      text: "leave_sidebar_menu",
      path: "/leave",
      icon: EventBusyIcon,
    },
    {
      text: "time_sheet_sidebar_menu",
      path: "/timesheet",
      icon: AssignmentOutlinedIcon,
    },
    {
      text: "holiday_sidebar_menu",
      path: "/holiday",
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
      text: "leave_sidebar_menu",
      path: "/leave",
      icon: EventBusyIcon,
    },
    {
      text: "projects_sidebar_menu",
      path: "/project",
      icon: ReceiptLongIcon,
      children: [
        {
          text: "task_sidebar_menu",
          path: "/task",
          icon: AssignmentOutlinedIcon,
        },
      ],
    },
    {
      text: "time_sheet_sidebar_menu",
      path: "/timesheet",
      icon: AssignmentOutlinedIcon,
    },
    {
      text: "holiday_sidebar_menu",
      path: "/holiday",
      icon: CalendarMonthIcon,
    },
    {
      text: "logout_sidebar_menu",
      path: "/logout",
      icon: LogoutOutlinedIcon,
    },
  ],
  hr: [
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
      text: "leave_sidebar_menu",
      path: "/leave",
      icon: EventBusyIcon,
    },
    {
      text: "leaveType_sidebar_menu",
      path: "/leavetype",
      icon: EventNoteIcon,
    },
    {
      text: "metadata_sidebar_menu",
      path: "/metadata",
      icon: DescriptionIcon,
    },
    {
      text: "holiday_sidebar_menu",
      path: "/holiday",
      icon: CalendarMonthIcon,
    },
    {
      text: "logout_sidebar_menu",
      path: "/logout",
      icon: LogoutOutlinedIcon,
    },
  ],
};
