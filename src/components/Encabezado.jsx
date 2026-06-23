function Encabezado({ usuarioActivo, cerrarSesion }) {
  return (
    <header className="flex items-center justify-between border-b bg-white px-5 py-4 shadow-sm md:px-8">
      <div>
        <h2 className="text-xl font-bold text-slate-800 md:text-2xl">
          Panel principal
        </h2>

        <p className="text-sm text-slate-500">
          Escuela Primaria 20 de Noviembre
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden text-right sm:block">
          <p className="font-semibold text-blue-800">
            Bienvenido, Profesor
          </p>

          <p className="text-sm text-slate-500">
            {usuarioActivo.nombre}
          </p>
        </div>

        <button
          onClick={cerrarSesion}
          className="rounded-lg border border-blue-700 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}

export default Encabezado;