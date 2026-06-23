import {
  GraduationCap,
  House,
  Users,
  BookOpen,
  ClipboardList,
} from "lucide-react";

function BarraLateral({ paginaActual, setPaginaActual }) {
  const estiloActivo =
    "flex w-full items-center gap-3 rounded-lg bg-blue-700 px-4 py-3 text-left font-semibold text-white";

  const estiloNormal =
    "flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-semibold text-blue-100 transition hover:bg-blue-800 hover:text-white";

  return (
    <aside className="hidden w-64 flex-col bg-blue-900 text-white md:fixed md:inset-y-0 md:flex">
      <div className="border-b border-blue-800 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-white p-2 text-blue-900">
            <GraduationCap size={24} />
          </div>

          <div>
            <h1 className="font-bold">20 de Noviembre</h1>
            <p className="text-sm text-blue-200">Escuela Primaria</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        <button
          type="button"
          onClick={() => setPaginaActual("inicio")}
          className={
            paginaActual === "inicio" ? estiloActivo : estiloNormal
          }
        >
          <House size={20} />
          Inicio
        </button>

        <button
          type="button"
          onClick={() => setPaginaActual("alumnos")}
          className={
            paginaActual === "alumnos" ? estiloActivo : estiloNormal
          }
        >
          <Users size={20} />
          Alumnos
        </button>

        <button
          type="button"
          onClick={() => setPaginaActual("materias")}
          className={
            paginaActual === "materias" ? estiloActivo : estiloNormal
          }
        >
          <BookOpen size={20} />
          Materias
        </button>

        <button
          type="button"
          onClick={() => setPaginaActual("calificaciones")}
          className={
            paginaActual === "calificaciones"
              ? estiloActivo
              : estiloNormal
          }
        >
          <ClipboardList size={20} />
          Calificaciones
        </button>
      </nav>

      <div className="border-t border-blue-800 p-4">
        <div className="rounded-lg bg-blue-800 p-4">
          <p className="text-sm font-semibold">Ciclo escolar</p>
          <p className="mt-1 text-sm text-blue-200">2025 - 2026</p>
        </div>
      </div>
    </aside>
  );
}

export default BarraLateral;