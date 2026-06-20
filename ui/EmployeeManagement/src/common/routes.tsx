import React, { Suspense, lazy } from "react";

const Loader = (Component: any) => (props: any) => {
  return (
    <Suspense fallback="Loading">
      <Component {...props} />
    </Suspense>
  );
};
const EmployeePage = Loader(lazy(() => import("../pages/Employee/index")));
const MetaDataPage = Loader(
  lazy(() => import("../pages/MetaData/index"))
);

const routes = [
  {
    path: "/",
    element: <EmployeePage />,
  },
  {
    path: "/employee",
    element: <EmployeePage />,
  },
  {
    path: "/metadata",
    element: <MetaDataPage />,
  },
];

export default routes;
