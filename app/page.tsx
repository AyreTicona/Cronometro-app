"use client"; // Necesario en Next.js para usar hooks en componentes

import { useState, useEffect, useRef } from "react";

// Componente de un cronómetro individual
function Cronometro({ id, onRemove }) {
  const [tiempo, setTiempo] = useState(0); // Guarda el tiempo en segundos
  const [activo, setActivo] = useState(false); // Indica si el cronómetro está corriendo
  const [velocidad, setVelocidad] = useState(1); // Velocidad de avance o retroceso
  const intervaloRef = useRef(null); // Guarda el intervalo para poder detenerlo

  // Efecto para manejar el avance del tiempo
  useEffect(() => {
    if (activo) {
      intervaloRef.current = setInterval(() => {
        setTiempo((t) => t + velocidad); // Suma o resta según velocidad
      }, 1000); // Cada 1 segundo
    }
    // Limpia el intervalo al detener o desmontar
    return () => clearInterval(intervaloRef.current);
  }, [activo, velocidad]);

  // Convierte segundos a formato mm:ss
  const mostrarTiempo = (seg) => {
    const m = String(Math.floor(seg / 60)).padStart(2, "0");
    const s = String(Math.abs(seg % 60)).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h3>Cronómetro {id}</h3>
      <p>{mostrarTiempo(tiempo)}</p>

      {/* Controles de botones cronometro */}
      <div><button onClick={() => setActivo(false)}>Pausar</button></div>  {/* Pausa */}
      <div><button onClick={() => setActivo(true)}>Reanudar</button></div> {/* Reanudar */}
      <div>
        <button onClick={() => setTiempo((t) => Math.max(t - 1500, 0))}>
          Regresar 25 min
        </button>
      </div>
      <div>
        <button onClick={() => { setTiempo(0); setActivo(false); setVelocidad(1); }}>
          Reiniciar
        </button>
      </div>
      <div><button onClick={() => setActivo((a) => !a)}>Activar / Desactivar</button></div>
      <div><button onClick={() => setVelocidad(2)}>Adelantar 2x</button></div>
      <div>
        <button onClick={() => { setVelocidad(-2); setActivo(true); }}>
          Retroceder 2x
        </button>
      </div>
      <div><button onClick={() => onRemove(id)}>Eliminar</button></div>
    </div>
  );
}

// Componente principal que maneja la lista de cronómetros
export default function Home() {
  const [cronometros, setCronometros] = useState([{ id: 1 }]); // Lista de cronómetros

  const agregar = () => {
    setCronometros([...cronometros, { id: cronometros.length + 1 }]);
  };

  const eliminar = (id) => {
    setCronometros(cronometros.filter((c) => c.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Cronómetros</h1>
      <button onClick={agregar}>Agregar Cronómetro</button>

      {cronometros.map((c) => (
        <Cronometro key={c.id} id={c.id} onRemove={eliminar} />
      ))}
    </div>
  );
}

