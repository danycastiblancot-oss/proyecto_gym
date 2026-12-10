// consumir la API
import { useEffect, useState } from "react";
import {
  listarEjercicios,
  crearEjercicio,
  actualizarEjercicio,
  eliminarEjercicio,
} from "./services/ejerciciosApi";
import FormularioEjercicio from "./components/formulario_ejercicio.jsx";
import ListaEjercicios from "./components/lista_ejercicios.jsx";

export default function App() {
  const [ejercicios, setEjercicios] = useState([]);
  const [ejercicioEnEdicion, setEjercicioEnEdicion] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const cargarEjercicios = async () => {
    setCargando(true);
    setError(null);
    try {
      const datos = await listarEjercicios();
      setEjercicios(datos);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEjercicios();
  }, []);

  const handleGuardar = async (datosFormulario, idEdicion) => {
    setEnviando(true);
    setError(null);
    setMensaje(null);

    try {
      if (idEdicion !== null) {
        const actualizado = await actualizarEjercicio(idEdicion, datosFormulario);
        setEjercicios((prev) =>
          prev.map((item) => (item.id_ejercicio === idEdicion ? actualizado : item))
        );
        setEjercicioEnEdicion(null);
        setMensaje(`Ejercicio "${actualizado.nombre_ejercicio}" actualizado (PUT).`);
      } else {
        const creado = await crearEjercicio(datosFormulario);
        setEjercicios((prev) => [creado, ...prev]);
        setMensaje(`Ejercicio "${creado.nombre_ejercicio}" creado (POST).`);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const handleEliminar = async (idEjercicio) => {
    setEliminandoId(idEjercicio);
    setError(null);
    setMensaje(null);

    try {
      await eliminarEjercicio(idEjercicio);
      setEjercicios((prev) => prev.filter((item) => item.id_ejercicio !== idEjercicio));
      if (ejercicioEnEdicion?.id_ejercicio === idEjercicio) {
        setEjercicioEnEdicion(null);
      }
      setMensaje(`Ejercicio #${idEjercicio} eliminado (DELETE).`);
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminandoId(null);
    }
  };

  const gruposUnicos = new Set(
    ejercicios.map((item) => item.grupo_muscular).filter(Boolean)
  ).size;

  return (
    <main className="gym-shell">
      <header className="gym-header">
        <div>
          <span className="gym-brand-badge">Athletic Performance Suite</span>
          <h1 className="gym-title">
            Gimnasio <span>REST</span> · Ejercicios
          </h1>
          <p className="gym-subtitle">
            Plataforma de catálogo técnico conectada a Django REST Framework (GET, POST, PUT, DELETE)
          </p>
        </div>
      </header>

      <section className="gym-kpis" aria-label="Resumen operativo">
        <article className="gym-kpi-card">
          <div className="gym-kpi-label">Ejercicios activos</div>
          <div className="gym-kpi-value">{ejercicios.length}</div>
        </article>
        <article className="gym-kpi-card">
          <div className="gym-kpi-label">Grupos musculares</div>
          <div className="gym-kpi-value">{gruposUnicos}</div>
        </article>
        <article className="gym-kpi-card">
          <div className="gym-kpi-label">Modo actual</div>
          <div className="gym-kpi-value">{ejercicioEnEdicion ? "Edición" : "Catálogo"}</div>
        </article>
      </section>

      {error && <div className="gym-alert gym-alert--error">{error}</div>}
      {mensaje && <div className="gym-alert gym-alert--success">{mensaje}</div>}

      <section className="gym-workspace">
        <div className="gym-panel">
          <FormularioEjercicio
            ejercicioEnEdicion={ejercicioEnEdicion}
            onGuardar={handleGuardar}
            onCancelarEdicion={() => setEjercicioEnEdicion(null)}
            enviando={enviando}
          />
        </div>

        <div className="gym-panel">
          <ListaEjercicios
            ejercicios={ejercicios}
            cargando={cargando}
            eliminandoId={eliminandoId}
            onEditar={(item) => {
              setEjercicioEnEdicion(item);
              setMensaje(null);
              setError(null);
            }}
            onEliminar={handleEliminar}
            onRecargar={cargarEjercicios}
          />
        </div>
      </section>
    </main>
  );
}