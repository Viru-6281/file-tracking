// src/Routes/RoutesConfig.jsx
// import react from "react";
import { Routes, Route } from "react-router-dom";
import routeList from "./routeList";

const renderRoutes = (routes) =>
  routes.map(({ path, element, children }, index) => (
    <Route key={index} path={path} element={element}>
      {children && renderRoutes(children)}
    </Route>
  ));

const RoutesConfig = () => <Routes>{renderRoutes(routeList)}</Routes>;

export default RoutesConfig;
