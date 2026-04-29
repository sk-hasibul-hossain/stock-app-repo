import { useRoutes } from "react-router-dom";
import Dashboard from "./pages/dashboard";

const routes = [
    {
        path: "/",
        element: <Dashboard />,
    },
    {
        path: "*",
        element: <h1>404 Not Found</h1>,
    },
];

const AppRoutes = () => {
    const element = useRoutes(routes);
    return element;
};

export default AppRoutes