import { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import PaginaInicial from "./paginas/PaginaInicial.jsx";
import LixeiraPessoal from "./paginas/LixeiraPessoal.jsx";
import RolagemSuave from "./animacao/RolagemSuave.jsx";
import { lenisAtual } from "./hooks/useRolagemSuave.js";

// Trocar de tela pelo React mantém a rolagem da tela anterior: volta ao topo, salvo link para seção (#).
function TopoAoTrocarDeTela() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (hash) return;
    const lenis = lenisAtual();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <RolagemSuave />
      <TopoAoTrocarDeTela />
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/lixeira" element={<LixeiraPessoal />} />
      </Routes>
    </>
  );
}
