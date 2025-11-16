// src/components/AutoForm.jsx
import React, { useState } from "react";
import { addAuto } from "../autosApi"; // asegúrate que apunte a tu archivo autosApi.js

export default function AutoForm({ onAdd }) {
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const nuevoAuto = await addAuto({ marca, modelo, year: parseInt(year) });
      setMarca("");
      setModelo("");
      setYear("");
      if (onAdd) onAdd(nuevoAuto); // para actualizar la lista en AutoList
    } catch (error) {
      console.error("Error al agregar auto:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="mb-2">
        <label>Marca:</label>
        <input
          type="text"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          className="form-control"
          required
        />
      </div>
      <div className="mb-2">
        <label>Modelo:</label>
        <input
          type="text"
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
          className="form-control"
          required
        />
      </div>
      <div className="mb-2">
        <label>Año:</label>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="form-control"
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Agregar Auto
      </button>
    </form>
  );
}
