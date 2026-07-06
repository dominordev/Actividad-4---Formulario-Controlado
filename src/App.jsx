import { useState } from "react";
import "./App.css";

function App() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    edad: "",
  });

  const [errores, setErrores] = useState({
    nombre: "",
    correo: "",
    edad: "",
  });

  const validar = (name, value) => {
    switch (name) {
      case "nombre":
        return value.trim().length >= 3
          ? ""
          : "El nombre debe tener al menos 3 caracteres.";

      case "correo":
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? ""
          : "Correo electrónico inválido.";

      case "edad":
        return Number(value) >= 18
          ? ""
          : "Debe ser mayor o igual a 18 años.";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value,
    });

    setErrores({
      ...errores,
      [name]: validar(name, value),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nuevosErrores = {
      nombre: validar("nombre", formulario.nombre),
      correo: validar("correo", formulario.correo),
      edad: validar("edad", formulario.edad),
    };

    setErrores(nuevosErrores);

    if (Object.values(nuevosErrores).every((error) => error === "")) {
      alert("Formulario enviado correctamente.");
    }
  };

  return (
    <div className="container">
      <h1>Formulario Controlado</h1>

      <form onSubmit={handleSubmit}>
        <label>Nombre</label>
        <input
          type="text"
          name="nombre"
          value={formulario.nombre}
          onChange={handleChange}
        />
        {errores.nombre && <p className="error">{errores.nombre}</p>}

        <label>Correo</label>
        <input
          type="email"
          name="correo"
          value={formulario.correo}
          onChange={handleChange}
        />
        {errores.correo && <p className="error">{errores.correo}</p>}

        <label>Edad</label>
        <input
          type="number"
          name="edad"
          value={formulario.edad}
          onChange={handleChange}
        />
        {errores.edad && <p className="error">{errores.edad}</p>}

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default App;