import { useState } from "react";
import Alumnos from "./pages/Alumnos";
import Login from "./pages/Login";
import Materias from "./pages/Materias";
import Calificaciones from "./pages/Calificaciones";
import Encabezado from "./components/Encabezado";
import BarraLateral from "./components/BarraLateral";
import Inicio from "./pages/Inicio";

function App() {
  const [paginaActual, setPaginaActual] = useState("inicio");

  const usuarioGuardado = sessionStorage.getItem("usuarioActivo");

  const [usuarioActivo, setUsuarioActivo] = useState(
    usuarioGuardado ? JSON.parse(usuarioGuardado) : null,
  );

  function iniciarSesion(usuario) {
    setUsuarioActivo(usuario);
  }

  function cerrarSesion() {
    sessionStorage.removeItem("usuarioActivo");
    setUsuarioActivo(null);
  }

  if (!usuarioActivo) {
    return <Login iniciarSesion={iniciarSesion} />;
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <BarraLateral
        paginaActual={paginaActual}
        setPaginaActual={setPaginaActual}
      />

      <main className="min-w-0 md:ml-64">
        <Encabezado usuarioActivo={usuarioActivo} cerrarSesion={cerrarSesion} />

        <div className="p-6">
          {paginaActual === "inicio" && <Inicio />}
          {paginaActual === "alumnos" && <Alumnos />}
          {paginaActual === "materias" && <Materias />}
          {paginaActual === "calificaciones" && <Calificaciones />}
        </div>
      </main>
    </div>
  );
}

export default App;
