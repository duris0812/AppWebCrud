import { useEffect, useState } from "react";

function Materias() {
  const [materias, setMaterias] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const [formulario, setFormulario] = useState({
    clave: "",
    nombre: "",
    grado: "",
    estado: "Activa",
  });

  useEffect(() => {
    const materiasGuardadas =
      JSON.parse(localStorage.getItem("materias")) || [];

    setMaterias(materiasGuardadas);
  }, []);

  function guardarEnLocalStorage(listaMaterias) {
    localStorage.setItem("materias", JSON.stringify(listaMaterias));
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
      clave: "",
      nombre: "",
      grado: "",
      estado: "Activa",
    });

    setEditandoId(null);
  }

  function guardarMateria(evento) {
    evento.preventDefault();

    if (
      formulario.clave.trim() === "" ||
      formulario.nombre.trim() === "" ||
      formulario.grado.trim() === ""
    ) {
      alert("Clave, nombre y grado son obligatorios");
      return;
    }

    if (editandoId) {
      const materiasActualizadas = materias.map((materia) => {
        if (materia.id === editandoId) {
          return {
            ...materia,
            ...formulario,
          };
        }

        return materia;
      });

      setMaterias(materiasActualizadas);
      guardarEnLocalStorage(materiasActualizadas);
      limpiarFormulario();
      return;
    }

    const claveExiste = materias.some(
      (materia) =>
        materia.clave.toLowerCase() ===
        formulario.clave.trim().toLowerCase()
    );

    if (claveExiste) {
      alert("Ya existe una materia con esa clave");
      return;
    }

    const nuevaMateria = {
      id: Date.now(),
      ...formulario,
    };

    const materiasActualizadas = [...materias, nuevaMateria];

    setMaterias(materiasActualizadas);
    guardarEnLocalStorage(materiasActualizadas);
    limpiarFormulario();
  }

  function editarMateria(materia) {
    setFormulario({
      clave: materia.clave,
      nombre: materia.nombre,
      grado: materia.grado,
      estado: materia.estado,
    });

    setEditandoId(materia.id);
  }

  function eliminarMateria(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar esta materia?");

    if (!confirmar) {
      return;
    }

    const materiasActualizadas = materias.filter(
      (materia) => materia.id !== id
    );

    setMaterias(materiasActualizadas);
    guardarEnLocalStorage(materiasActualizadas);
  }

  const materiasFiltradas = materias.filter((materia) => {
    const texto = busqueda.toLowerCase();

    return (
      materia.clave.toLowerCase().includes(texto) ||
      materia.nombre.toLowerCase().includes(texto) ||
      materia.grado.toLowerCase().includes(texto) ||
      materia.estado.toLowerCase().includes(texto)
    );
  });

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800">
        Materias
      </h2>

      <p className="mb-6 text-slate-500">
        CRUD de materias
      </p>

      <form
        onSubmit={guardarMateria}
        className="mb-6 rounded-xl bg-white p-6 shadow"
      >
        <h3 className="mb-4 text-xl font-bold">
          {editandoId ? "Editar materia" : "Registrar materia"}
        </h3>

        <div className="grid gap-4 md:grid-cols-4">
          <input
            name="clave"
            value={formulario.clave}
            onChange={manejarCambio}
            placeholder="Clave"
            className="rounded-lg border p-3"
          />

          <input
            name="nombre"
            value={formulario.nombre}
            onChange={manejarCambio}
            placeholder="Nombre de la materia"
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
            name="estado"
            value={formulario.estado}
            onChange={manejarCambio}
            className="rounded-lg border p-3"
          >
            <option value="Activa">Activa</option>
            <option value="Inactiva">Inactiva</option>
          </select>
        </div>

        <div className="mt-4 flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
          >
            {editandoId ? "Guardar cambios" : "Guardar materia"}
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
            Lista de materias
          </h3>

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
              <th className="p-3">Clave</th>
              <th className="p-3">Materia</th>
              <th className="p-3">Grado</th>
              <th className="p-3">Estado</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {materiasFiltradas.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="p-4 text-center text-slate-500"
                >
                  No hay materias registradas.
                </td>
              </tr>
            ) : (
              materiasFiltradas.map((materia) => (
                <tr key={materia.id} className="border-b">
                  <td className="p-3">{materia.clave}</td>
                  <td className="p-3">{materia.nombre}</td>
                  <td className="p-3">{materia.grado}°</td>
                  <td className="p-3">{materia.estado}</td>

                  <td className="p-3">
                    <button
                      onClick={() => editarMateria(materia)}
                      className="mr-2 rounded bg-yellow-100 px-3 py-2"
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => eliminarMateria(materia.id)}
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
          Total de materias: {materias.length}
        </p>
      </div>
    </div>
  );
}

export default Materias;