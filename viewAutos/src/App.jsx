import React, { useState } from "react";
import AutoList from "./components/autolist";
import AutoItem from "./components/AutoItem";

export default function App() {
  const [currentView, setCurrentView] = useState("#list"); // default view

  const handleNavigation = (view) => {
    setCurrentView(view);
    window.location.hash = view;
  };

  // Detect hash change (por si usan los botones del navegador)
  window.onhashchange = () => {
    setCurrentView(window.location.hash || "#list");
  };

  return (
    <div className="container mt-5">
      <header>
        <h1>Gestión de Autos</h1>
        <nav className="mb-4">
          <button onClick={() => handleNavigation("#list")} className="btn btn-primary me-2">
            Lista de Autos
          </button>
          <button onClick={() => handleNavigation("#add")} className="btn btn-secondary">
            Agregar Auto
          </button>
        </nav>
      </header>

      <main>
        {currentView === "#list" && <AutoList />}
        {currentView === "#add" && (
          <div>
            <h2>Agregar Auto</h2>
            <AutoItem />
          </div>
        )}
      </main>

      <footer className="mt-5 text-center">
        <small>&copy; StarCar 2025</small>
      </footer>
    </div>
  );
}
