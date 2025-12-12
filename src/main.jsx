import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";

// Páginas
import Home from "./pages/Home/index.jsx";   // Cadastro
import Login from "./pages/Login/index.jsx"; // Login
import Interface from "./pages/Interface/index.jsx";
import RedeSocial from "./pages/RedeSocial/index.jsx";
import Explore from "./pages/Explore.jsx";
import Profile from "./pages/Profile.jsx";
import Settings from "./components/settings/Settings.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/interface" element={<Interface />} />
        <Route path="/redesocial" element={<RedeSocial />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>

    </BrowserRouter>
  </StrictMode>
);
