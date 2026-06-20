import React, { Suspense, lazy } from "react";

const Loader = (Component: any) => (props: any) => {
  return (
    <Suspense fallback="Loading">
      <Component {...props} />
    </Suspense>
  );
};
const Login = Loader(lazy(() => import("../pages/logIn/logIn")));
const Projects = Loader(lazy(() => import("ProjectManagement/projects")));
const Tasks = Loader(lazy(() => import("ProjectManagement/tasks")));
const Holiday = Loader(lazy(() => import("LeaveManagement/holiday")));
const LeaveType = Loader(lazy(() => import("LeaveManagement/leavetype")));
const Leave = Loader(lazy(() => import("LeaveManagement/leave")));
const EmployeePage = Loader(
  lazy(() => import("EmployeeManagement/EmployeePage"))
);
const AttendancePage = Loader(
  lazy(() => import("AttendanceManagement/AttendancePage"))
);
const MetaDataPage = Loader(
  lazy(() => import("EmployeeManagement/MetaDataPage"))
);
const TimeSheetPage = Loader(
  lazy(() => import("ProjectManagement/timeSheets"))
);

const routes = [
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/project",
    element: <Projects />,
  },
  {
    path: "/task",
    element: <Tasks />,
  },
  {
    path: "/holiday",
    element: <Holiday />,
  },
  {
    path: "/leavetype",
    element: <LeaveType />,
  },
  {
    path: "/leave",
    element: <Leave />,
  },
  {
    path: "/employee",
    element: <EmployeePage />,
  },
  {
    path: "/attendance",
    element: <AttendancePage />,
  },
  {
    path: "/metadata",
    element: <MetaDataPage />,
  },
  {
    path: "/timesheet",
    element: <TimeSheetPage />,
  },
];

export default routes;
