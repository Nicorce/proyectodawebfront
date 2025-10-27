import React from "react";
import { Routes, Route } from "react-router-dom";
import App from "./App";
import Registro from "./Registro"; 
import Iniciogestor from "./Iniciogestor"; 
import Inicio from "./Inicio"; 

function Main() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/iniciogestor" element={<Iniciogestor />} />
      <Route path="/inicio" element={<Inicio />} />
    </Routes>
  );
}

export default Main;