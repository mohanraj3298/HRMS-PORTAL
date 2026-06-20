import React, { Suspense, lazy } from "react";

const Loader = (Component: any) => (props: any) => {
    return (
        <Suspense fallback="Loading">
            <Component {...props} />
        </Suspense>
    );
};
const Projects = Loader(lazy(() => import("../pages/Project/list")));

const routes = [
    {
        path: "/project",
        element: <Projects />,
    },
];

export default routes;
