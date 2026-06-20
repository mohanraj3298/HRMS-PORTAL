import React, { Suspense, lazy } from "react";

const Loader = (Component: any) => (props: any) => {
  return (
    <Suspense fallback="Loading">
      <Component {...props} />
    </Suspense>
  );
};

const Holiday = Loader(lazy(() => import("../pages/Holiday/index")));
const LeaveType = Loader(lazy(() => import("../pages/LeaveType/index")));
const Leave = Loader(lazy(() => import("../pages/Leave/index")));

const routes = [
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
];

export default routes;
