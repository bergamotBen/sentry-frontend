import React from "react";
import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard.jsx";
import ForgotPassword from "./components/ForgotPassword";
import { mantineTheme } from "./theme.js";
import Header from "./components/Header.jsx";

function App() {
  return (
    <MantineProvider theme={mantineTheme}>
      <Header />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </MantineProvider>
  );
}

export default App;
