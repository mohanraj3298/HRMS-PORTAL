import React, { Suspense, lazy } from "react";

const Loader = (Component: any) => (props: any) => {
  return (
    <Suspense fallback="Loading">
      <Component {...props} />
    </Suspense>
  );
};

const EmployeePage = Loader(
  lazy(() => import("EmployeeManagement/EmployeePage"))
);

const AttendancePage = Loader(lazy(() => import("../page/Attendance/list")));

const routes = [
  {
    path: "/",
    element: <AttendancePage />,
  },
  {
    path: "/employee",
    element: <EmployeePage />,
  },
  {
    path: "/attendance",
    element: <AttendancePage />,
  },
];

export default routes;
