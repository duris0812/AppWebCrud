import { useState } from "react";
import { GraduationCap } from "lucide-react";

function Login({iniciarSesion}) {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mensaje, setMensaje] = useState("");

  function validarLogin() {
    if (usuario === "Uriel" && contrasena === "Uriel2026") {
      setMensaje("");

      console.log("Login correcto");

    const usuarioActivo = {
        usuario: "Uriel",
        nombre: "Uriel",
    };
    sessionStorage.setItem("usuarioActivo", JSON.stringify(usuarioActivo));
    
    iniciarSesion(usuarioActivo);
    } else {
      setMensaje("Credenciales incorrectas");
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-blue-900 text-white">
          <GraduationCap size={38} />
        </div>

        <h1 className="text-3xl font-bold text-blue-900">
          Escuela Primaria
        </h1>

        <h2 className="text-3xl font-bold text-blue-900 mt-1">
          20 de Noviembre
        </h2>

        <p className="mt-6 text-slate-500">
          Acceso para profesores
        </p>

        <div className="mt-8">
          <label className="block mb-2 font-semibold">
            Usuario
          </label>

          <input
            type="text"
            placeholder="Ingresa tu usuario"
            value={usuario}
            onChange={(evento) => {
              setUsuario(evento.target.value);
              setMensaje("");
            }}
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        <div className="mt-4">
          <label className="block mb-2 font-semibold">
            Contraseña
          </label>

          <input
            type="password"
            placeholder="Ingresa tu contraseña"
            value={contrasena}
            onChange={(evento) => {
              setContrasena(evento.target.value);
              setMensaje("");
            }}
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {mensaje !== "" && (
          <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
            {mensaje}
          </div>
        )}

        <button
          onClick={validarLogin}
          className="w-full bg-blue-700 text-white font-semibold py-3 rounded-lg mt-6"
        >
          Ingresar
        </button>
      </div>
    </div>
  );
}

export default Login;