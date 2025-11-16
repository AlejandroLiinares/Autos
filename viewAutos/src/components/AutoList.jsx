import React, { useEffect, useState } from "react";
import AutoItem from "./AutoItem";
import { getAutos, deleteAuto } from "../autosApi";

export default function AutoList() {
  const [autos, setAutos] = useState([]);

  const fetchAutos = async () => {
    try {
      const data = await getAutos();
      setAutos(data);
    } catch (error) {
      console.error("Error al cargar autos:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Deseas eliminar este auto?")) return;
    try {
      await deleteAuto(id);
      fetchAutos();
    } catch (error) {
      console.error("Error al eliminar auto:", error);
    }
  };

  useEffect(() => {
    fetchAutos();
  }, []);

  if (!autos.length) return <p>No hay autos.</p>;

  return (
    <div>
      <h2>Lista de Autos</h2>
      <ul className="list-group">
        {autos.map((auto) => (
          <li key={auto.id} className="list-group-item d-flex justify-content-between align-items-center">
            {auto.marca} ({auto.modelo}) - {auto.year}
            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(auto.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
