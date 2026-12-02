// Fontes dentro do site: funcionam mesmo em rede que bloqueia o Google Fonts.
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource/atkinson-hyperlegible-next/400.css";
import "@fontsource/atkinson-hyperlegible-next/400-italic.css";
import "@fontsource/atkinson-hyperlegible-next/700.css";
import "material-symbols/rounded.css";
import "./estilo/tokens.css";
import "./estilo/componentes.css";
import "./estilo/base.css";
import "./estilo/secoes-abertura.css";
import "./estilo/secoes-maquina.css";
import "./estilo/secoes-simulador.css";
import "./estilo/secoes-para-quem.css";
import "./estilo/secoes-painel.css";
import "./estilo/secoes-duvidas.css";
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { futuroDoRouter } from "./rotas.js";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter future={futuroDoRouter}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
