// src/autosApi.js

const API_URL = "http://127.0.0.1:8000/autos/";

// Obtener todos los autos
export const getAutos = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error al obtener los autos");
  return res.json();
};

// Agregar un nuevo auto
export const addAuto = async (auto) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(auto),
  });
  if (!res.ok) throw new Error("Error al agregar el auto");
  return res.json();
};

// Actualizar un auto existente
export const updateAuto = async (id, auto) => {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(auto),
  });
  if (!res.ok) throw new Error("Error al actualizar el auto");
  return res.json();
};

// Eliminar un auto
export const deleteAuto = async (id) => {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Error al eliminar el auto");
  return true;
};
