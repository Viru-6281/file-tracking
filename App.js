// src/App.jsx
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import RoutesConfig from "./Routes/RoutesConfig";

const App = () => (
  <Router>
    <RoutesConfig />
  </Router>
);

export default App;
