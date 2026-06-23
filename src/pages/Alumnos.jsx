import { useEffect, useState } from "react";

function Alumnos() {
  const [alumnos, setAlumnos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const [formulario, setFormulario] = useState({
    matricula: "",
    nombre: "",
    grado: "",
    grupo: "",
    tutor: "",
    telefono: "",
  });

  useEffect(() => {
    const alumnosGuardados = JSON.parse(localStorage.getItem("alumnos")) || [];

    setAlumnos(alumnosGuardados);
  }, []);

  function guardarEnLocalStorage(listaAlumnos) {
    localStorage.setItem("alumnos", JSON.stringify(listaAlumnos));
  }

  function manejarCambio(evento) {
    const { name, value } = evento.target;

    setFormulario({
      ...formulario,
      [name]: value,
    });
  }

  function limpiarFormulario() {
    setFormulario({
      matricula: "",
      nombre: "",
      grado: "",
      grupo: "",
      tutor: "",
      telefono: "",
    });

    setEditandoId(null);
  }

  function guardarAlumno(evento) {
    evento.preventDefault();

    if (
      formulario.matricula.trim() === "" ||
      formulario.nombre.trim() === "" ||
      formulario.grado.trim() === "" ||
      formulario.grupo.trim() === ""
    ) {
      alert("Matrícula, nombre, grado y grupo son obligatorios");
      return;
    }

    if (editandoId) {
      const alumnosActualizados = alumnos.map((alumno) => {
        if (alumno.id === editandoId) {
          return {
            ...alumno,
            ...formulario,
          };
        }

        return alumno;
      });

      setAlumnos(alumnosActualizados);
      guardarEnLocalStorage(alumnosActualizados);
      limpiarFormulario();
      return;
    }

    const matriculaExiste = alumnos.some(
      (alumno) => alumno.matricula === formulario.matricula,
    );

    if (matriculaExiste) {
      alert("Ya existe un alumno con esa matrícula");
      return;
    }

    const nuevoAlumno = {
      id: Date.now(),
      ...formulario,
      estado: "Activo",
      fechaRegistro: new Date().toLocaleDateString(),
    };

    const alumnosActualizados = [...alumnos, nuevoAlumno];

    setAlumnos(alumnosActualizados);
    guardarEnLocalStorage(alumnosActualizados);
    limpiarFormulario();
  }

  function editarAlumno(alumno) {
    setFormulario({
      matricula: alumno.matricula,
      nombre: alumno.nombre,
      grado: alumno.grado,
      grupo: alumno.grupo,
      tutor: alumno.tutor,
      telefono: alumno.telefono,
    });

    setEditandoId(alumno.id);
  }

  function eliminarAlumno(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar este alumno?");

    if (!confirmar) {
      return;
    }

    const alumnosActualizados = alumnos.filter((alumno) => alumno.id !== id);

    setAlumnos(alumnosActualizados);
    guardarEnLocalStorage(alumnosActualizados);
  }

  const alumnosFiltrados = alumnos.filter((alumno) => {
    const texto = busqueda.toLowerCase();

    return (
      alumno.nombre.toLowerCase().includes(texto) ||
      alumno.matricula.toLowerCase().includes(texto) ||
      alumno.grado.toLowerCase().includes(texto) ||
      alumno.grupo.toLowerCase().includes(texto)
    );
  });

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800">Alumnos</h2>

      <p className="mb-6 text-slate-500">
        CRUD de alumnos
      </p>

      <form
        onSubmit={guardarAlumno}
        className="mb-6 rounded-xl bg-white p-6 shadow"
      >
        <h3 className="mb-4 text-xl font-bold">
          {editandoId ? "Editar alumno" : "Registrar alumno"}
        </h3>

        <div className="grid gap-4 md:grid-cols-3">
          <input
            name="matricula"
            value={formulario.matricula}
            onChange={manejarCambio}
            placeholder="Matrícula"
            className="rounded-lg border p-3"
          />

          <input
            name="nombre"
            value={formulario.nombre}
            onChange={manejarCambio}
            placeholder="Nombre completo"
            className="rounded-lg border p-3"
          />

          <select
            name="grado"
            value={formulario.grado}
            onChange={manejarCambio}
            className="rounded-lg border p-3"
          >
            <option value="">Grado</option>
            <option value="1">1°</option>
            <option value="2">2°</option>
            <option value="3">3°</option>
            <option value="4">4°</option>
            <option value="5">5°</option>
            <option value="6">6°</option>
          </select>

          <select
            name="grupo"
            value={formulario.grupo}
            onChange={manejarCambio}
            className="rounded-lg border p-3"
          >
            <option value="">Grupo</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
          </select>

          <input
            name="tutor"
            value={formulario.tutor}
            onChange={manejarCambio}
            placeholder="Tutor"
            className="rounded-lg border p-3"
          />

          <input
            name="telefono"
            value={formulario.telefono}
            onChange={manejarCambio}
            placeholder="Teléfono"
            className="rounded-lg border p-3"
          />
        </div>

        <div className="mt-4 flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
          >
            {editandoId ? "Guardar cambios" : "Guardar alumno"}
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
          <h3 className="text-xl font-bold">Lista de alumnos</h3>

          <input
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
            placeholder="Buscar..."
            className="rounded-lg border p-3"
          />
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b bg-slate-100">
              <th className="p-3">Matrícula</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Grado</th>
              <th className="p-3">Grupo</th>
              <th className="p-3">Tutor</th>
              <th className="p-3">Teléfono</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {alumnosFiltrados.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-4 text-center text-slate-500">
                  No hay alumnos registrados.
                </td>
              </tr>
            ) : (
              alumnosFiltrados.map((alumno) => (
                <tr key={alumno.id} className="border-b">
                  <td className="p-3">{alumno.matricula}</td>
                  <td className="p-3">{alumno.nombre}</td>
                  <td className="p-3">{alumno.grado}°</td>
                  <td className="p-3">{alumno.grupo}</td>
                  <td className="p-3">{alumno.tutor}</td>
                  <td className="p-3">{alumno.telefono}</td>

                  <td className="p-3">
                    <button
                      onClick={() => editarAlumno(alumno)}
                      className="mr-2 rounded bg-yellow-100 px-3 py-2"
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => eliminarAlumno(alumno.id)}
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

        <p className="mt-4 text-sm text-slate-500">
          Total de alumnos: {alumnos.length}
        </p>
      </div>
    </div>
  );
}

export default Alumnos;
