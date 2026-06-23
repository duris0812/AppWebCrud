function Inicio() {
  const alumnos =
    JSON.parse(localStorage.getItem("alumnos")) || [];

  const materias =
    JSON.parse(localStorage.getItem("materias")) || [];

  const calificaciones =
    JSON.parse(localStorage.getItem("calificaciones")) || [];

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800">
        Inicio
      </h2>

      <p className="mb-6 text-slate-500">
        Bienvenido al sistema de la Escuela Primaria 20 de Noviembre
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-slate-500">
            Alumnos registrados
          </p>

          <h3 className="mt-2 text-3xl font-bold text-blue-800">
            {alumnos.length}
          </h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-slate-500">
            Materias registradas
          </p>

          <h3 className="mt-2 text-3xl font-bold text-blue-800">
            {materias.length}
          </h3>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-slate-500">
            Calificaciones registradas
          </p>

          <h3 className="mt-2 text-3xl font-bold text-blue-800">
            {calificaciones.length}
          </h3>
        </div>
      </div>
    </div>
  );
}
export default Inicio;