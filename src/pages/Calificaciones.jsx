import { useEffect, useState } from "react";

function Calificaciones() {
  const [alumnos, setAlumnos] = useState([]);
  const [materias, setMaterias] = useState([]);
  const [calificaciones, setCalificaciones] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const [formulario, setFormulario] = useState({
    alumnoId: "",
    materiaId: "",
    periodo: "",
    calificacion: "",
    observaciones: "",
  });

  useEffect(() => {
    const alumnosGuardados =
      JSON.parse(localStorage.getItem("alumnos")) || [];

    const materiasGuardadas =
      JSON.parse(localStorage.getItem("materias")) || [];

    const calificacionesGuardadas =
      JSON.parse(localStorage.getItem("calificaciones")) || [];

    setAlumnos(alumnosGuardados);
    setMaterias(materiasGuardadas);
    setCalificaciones(calificacionesGuardadas);
  }, []);

  function manejarCambio(evento) {
    const { name, value } = evento.target;

    setFormulario({
      ...formulario,
      [name]: value,
    });
  }

  function guardarEnLocalStorage(lista) {
    localStorage.setItem(
      "calificaciones",
      JSON.stringify(lista)
    );
  }

  function limpiarFormulario() {
    setFormulario({
      alumnoId: "",
      materiaId: "",
      periodo: "",
      calificacion: "",
      observaciones: "",
    });

    setEditandoId(null);
  }

  function guardarCalificacion(evento) {
    evento.preventDefault();

    if (
      formulario.alumnoId === "" ||
      formulario.materiaId === "" ||
      formulario.periodo === "" ||
      formulario.calificacion === ""
    ) {
      alert("Alumno, materia, periodo y calificación son obligatorios");
      return;
    }

    const calificacionNumero = Number(formulario.calificacion);

    if (
      calificacionNumero < 0 ||
      calificacionNumero > 10
    ) {
      alert("La calificación debe estar entre 0 y 10");
      return;
    }

    const calificacionRepetida = calificaciones.some(
      (registro) =>
        registro.alumnoId === Number(formulario.alumnoId) &&
        registro.materiaId === Number(formulario.materiaId) &&
        registro.periodo === formulario.periodo &&
        registro.id !== editandoId
    );

    if (calificacionRepetida) {
      alert(
        "Ese alumno ya tiene una calificación registrada en esa materia y periodo"
      );
      return;
    }

    const datosCalificacion = {
      alumnoId: Number(formulario.alumnoId),
      materiaId: Number(formulario.materiaId),
      periodo: formulario.periodo,
      calificacion: calificacionNumero,
      observaciones: formulario.observaciones,
    };

    if (editandoId !== null) {
      const calificacionesActualizadas = calificaciones.map(
        (registro) =>
          registro.id === editandoId
            ? {
                ...registro,
                ...datosCalificacion,
              }
            : registro
      );

      setCalificaciones(calificacionesActualizadas);
      guardarEnLocalStorage(calificacionesActualizadas);
      limpiarFormulario();
      return;
    }

    const nuevaCalificacion = {
      id: Date.now(),
      ...datosCalificacion,
      fechaRegistro: new Date().toLocaleDateString(),
    };

    const calificacionesActualizadas = [
      ...calificaciones,
      nuevaCalificacion,
    ];

    setCalificaciones(calificacionesActualizadas);
    guardarEnLocalStorage(calificacionesActualizadas);
    limpiarFormulario();
  }

  function editarCalificacion(registro) {
    setFormulario({
      alumnoId: String(registro.alumnoId),
      materiaId: String(registro.materiaId),
      periodo: registro.periodo,
      calificacion: String(registro.calificacion),
      observaciones: registro.observaciones,
    });

    setEditandoId(registro.id);
  }

  function eliminarCalificacion(id) {
    const confirmar = window.confirm(
      "¿Seguro que deseas eliminar esta calificación?"
    );

    if (!confirmar) {
      return;
    }

    const calificacionesActualizadas = calificaciones.filter(
      (registro) => registro.id !== id
    );

    setCalificaciones(calificacionesActualizadas);
    guardarEnLocalStorage(calificacionesActualizadas);
  }

  function obtenerNombreAlumno(id) {
    const alumno = alumnos.find(
      (registro) => registro.id === id
    );

    return alumno ? alumno.nombre : "Alumno no encontrado";
  }

  function obtenerNombreMateria(id) {
    const materia = materias.find(
      (registro) => registro.id === id
    );

    return materia ? materia.nombre : "Materia no encontrada";
  }

  const calificacionesFiltradas = calificaciones.filter(
    (registro) => {
      const texto = busqueda.toLowerCase();
      const nombreAlumno = obtenerNombreAlumno(
        registro.alumnoId
      ).toLowerCase();
      const nombreMateria = obtenerNombreMateria(
        registro.materiaId
      ).toLowerCase();

      return (
        nombreAlumno.includes(texto) ||
        nombreMateria.includes(texto) ||
        registro.periodo.toLowerCase().includes(texto) ||
        String(registro.calificacion).includes(texto)
      );
    }
  );

  const promedioGeneral =
    calificaciones.length === 0
      ? 0
      : calificaciones.reduce(
          (total, registro) =>
            total + Number(registro.calificacion),
          0
        ) / calificaciones.length;

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800">
        Calificaciones
      </h2>

      <p className="mb-6 text-slate-500">
        CRUD de calificaciones
      </p>

      <form
        onSubmit={guardarCalificacion}
        className="mb-6 rounded-xl bg-white p-6 shadow"
      >
        <h3 className="mb-4 text-xl font-bold">
          {editandoId
            ? "Editar calificación"
            : "Registrar calificación"}
        </h3>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <select
            name="alumnoId"
            value={formulario.alumnoId}
            onChange={manejarCambio}
            className="rounded-lg border p-3"
          >
            <option value="">Seleccionar alumno</option>

            {alumnos.map((alumno) => (
              <option key={alumno.id} value={alumno.id}>
                {alumno.nombre} - {alumno.grado}° {alumno.grupo}
              </option>
            ))}
          </select>

          <select
            name="materiaId"
            value={formulario.materiaId}
            onChange={manejarCambio}
            className="rounded-lg border p-3"
          >
            <option value="">Seleccionar materia</option>

            {materias.map((materia) => (
              <option key={materia.id} value={materia.id}>
                {materia.nombre} - {materia.grado}°
              </option>
            ))}
          </select>

          <select
            name="periodo"
            value={formulario.periodo}
            onChange={manejarCambio}
            className="rounded-lg border p-3"
          >
            <option value="">Seleccionar periodo</option>
            <option value="Primer periodo">
              Primer periodo
            </option>
            <option value="Segundo periodo">
              Segundo periodo
            </option>
            <option value="Tercer periodo">
              Tercer periodo
            </option>
          </select>

          <input
            type="number"
            name="calificacion"
            min="0"
            max="10"
            step="0.1"
            value={formulario.calificacion}
            onChange={manejarCambio}
            placeholder="Calificación"
            className="rounded-lg border p-3"
          />

          <input
            name="observaciones"
            value={formulario.observaciones}
            onChange={manejarCambio}
            placeholder="Observaciones"
            className="rounded-lg border p-3 md:col-span-2"
          />
        </div>

        <div className="mt-4 flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
          >
            {editandoId
              ? "Guardar cambios"
              : "Guardar calificación"}
          </button>

          {editandoId && (
            <button
              type="button"
              onClick={limpiarFormulario}
              className="rounded-lg bg-slate-200 px-5 py-3 font-semibold"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="rounded-xl bg-white p-6 shadow">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold">
            Lista de calificaciones
          </h3>

          <input
            value={busqueda}
            onChange={(evento) =>
              setBusqueda(evento.target.value)
            }
            placeholder="Buscar..."
            className="rounded-lg border p-3"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-slate-100">
                <th className="p-3">Alumno</th>
                <th className="p-3">Materia</th>
                <th className="p-3">Periodo</th>
                <th className="p-3">Calificación</th>
                <th className="p-3">Observaciones</th>
                <th className="p-3">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {calificacionesFiltradas.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="p-4 text-center text-slate-500"
                  >
                    No hay calificaciones registradas
                  </td>
                </tr>
              ) : (
                calificacionesFiltradas.map((registro) => (
                  <tr
                    key={registro.id}
                    className="border-b"
                  >
                    <td className="p-3">
                      {obtenerNombreAlumno(registro.alumnoId)}
                    </td>

                    <td className="p-3">
                      {obtenerNombreMateria(registro.materiaId)}
                    </td>

                    <td className="p-3">
                      {registro.periodo}
                    </td>

                    <td className="p-3 font-bold">
                      {registro.calificacion}
                    </td>

                    <td className="p-3">
                      {registro.observaciones || "Sin observaciones"}
                    </td>

                    <td className="p-3">
                      <button
                        type="button"
                        onClick={() =>
                          editarCalificacion(registro)
                        }
                        className="mr-2 rounded bg-yellow-100 px-3 py-2"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          eliminarCalificacion(registro.id)
                        }
                        className="rounded bg-red-100 px-3 py-2"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex gap-6 text-sm text-slate-500">
          <p>
            Total de calificaciones: {calificaciones.length}
          </p>

          <p>
            Promedio general: {promedioGeneral.toFixed(1)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Calificaciones;