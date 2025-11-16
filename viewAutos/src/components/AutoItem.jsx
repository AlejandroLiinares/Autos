import React, { useState } from "react";
import { addAuto } from "../autosApi";

export default function AutoItem() {
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addAuto({ marca, modelo, year });
      alert("Auto agregado!");
      setMarca("");
      setModelo("");
      setYear("");
    } catch (error) {
      console.error("Error al agregar auto:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Marca</label>
        <input type="text" className="form-control" value={marca} onChange={(e) => setMarca(e.target.value)} />
      </div>
      <div className="mb-3">
        <label className="form-label">Modelo</label>
        <input type="text" className="form-control" value={modelo} onChange={(e) => setModelo(e.target.value)} />
      </div>
      <div className="mb-3">
        <label className="form-label">Año</label>
        <input type="number" className="form-control" value={year} onChange={(e) => setYear(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-success">Agregar Auto</button>
    </form>
  );
}
