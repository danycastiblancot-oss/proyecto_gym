import { useEffect, useMemo, useState } from "react";
import {
  actualizarEquipo,
  crearEquipo,
  eliminarEquipo,
  listarEquipos,
} from "../services/maquinasService";

const ESTADO_INICIAL = {
  marca: "",
  categoria: "",
  numero_serie: "",
};

export default function MaquinasPanel() {
  const [equipos, setEquipos] = useState([]);
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [editandoId, setEditandoId] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("todas");
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  async function cargarDatos() {
    setCargando(true);
    setError("");
    try {
      const data = await listarEquipos();
      setEquipos(Array.isArray(data) ? data : data.results ?? []);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  const categoriasDisponibles = useMemo(() => {
    const setCats = new Set(
      equipos.map((eq) => (eq.categoria || "").trim()).filter(Boolean)
    );
    return ["todas", ...Array.from(setCats)];
  }, [equipos]);

  const equiposFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return equipos.filter((eq) => {
      const coincideCategoria =
        categoriaFiltro === "todas" ||
        (eq.categoria || "").toLowerCase() === categoriaFiltro.toLowerCase();

      if (!coincideCategoria) return false;
      if (!q) return true;

      return (
        String(eq.id_equipo ?? "").toLowerCase().includes(q) ||
        (eq.marca || "").toLowerCase().includes(q) ||
        (eq.categoria || "").toLowerCase().includes(q) ||
        (eq.numero_serie || "").toLowerCase().includes(q)
      );
    });
  }, [equipos, busqueda, categoriaFiltro]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function iniciarEdicion(equipo) {
    setError("");
    setAviso("");
    setEditandoId(equipo.id_equipo);
    setForm({
      marca: equipo.marca ?? "",
      categoria: equipo.categoria ?? "",
      numero_serie: equipo.numero_serie ?? "",
    });
  }

  function cancelarEdicion() {
    setEditandoId(null);
    setForm(ESTADO_INICIAL);
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setAviso("");

    if (!form.marca.trim() || !form.categoria.trim()) {
      setError("La marca y la categoría son obligatorias.");
      return;
    }

    const payload = {
      marca: form.marca.trim(),
      categoria: form.categoria.trim(),
      numero_serie: form.numero_serie.trim(),
    };

    setGuardando(true);
    try {
      if (editandoId !== null) {
        await actualizarEquipo(editandoId, payload);
        setAviso("Equipo actualizado correctamente.");
      } else {
        await crearEquipo(payload);
        setAviso("Equipo registrado en el inventario.");
      }
      setForm(ESTADO_INICIAL);
      setEditandoId(null);
      await cargarDatos();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  async function handleDelete(idEquipo) {
    setError("");
    setAviso("");
    try {
      await eliminarEquipo(idEquipo);
      setEquipos((prev) => prev.filter((item) => item.id_equipo !== idEquipo));
      if (editandoId === idEquipo) {
        cancelarEdicion();
      }
      setAviso(`Equipo #${idEquipo} eliminado.`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="gym-module">
      <div className="module-header">
        <div>
          <span className="eyebrow">Inventario · Piso de entrenamiento</span>
          <h2>Máquinas y Equipos</h2>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={cargarDatos}
          disabled={cargando}
        >
          {cargando ? "Actualizando..." : "Recargar"}
        </button>
      </div>

      <div className="kpi-grid">
        <article className="kpi-card">
          <span className="kpi-label">Total equipos</span>
          <strong className="kpi-value">{equipos.length}</strong>
        </article>
        <article className="kpi-card">
          <span className="kpi-label">Categorías</span>
          <strong className="kpi-value">
            {Math.max(categoriasDisponibles.length - 1, 0)}
          </strong>
        </article>
        <article className="kpi-card">
          <span className="kpi-label">Mostrando</span>
          <strong className="kpi-value">{equiposFiltrados.length}</strong>
        </article>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}
      {aviso && <div className="alert alert-success">{aviso}</div>}

      <div className="workspace-grid">
        <form className="card form-card" onSubmit={handleSubmit}>
          <div className="card-top">
            <h3>{editandoId !== null ? `Editar Equipo #${editandoId}` : "Nuevo Equipo"}</h3>
            <span className="badge-method">
              {editandoId !== null ? "PUT" : "POST"}
            </span>
          </div>

          <div className="field">
            <label htmlFor="marca">Marca</label>
            <input
              id="marca"
              type="text"
              name="marca"
              placeholder="Ej. Life Fitness, Technogym"
              value={form.marca}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="categoria">Categoría</label>
            <input
              id="categoria"
              type="text"
              name="categoria"
              placeholder="Ej. Cardio, Fuerza, Peso libre"
              value={form.categoria}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="numero_serie">Número de serie</label>
            <input
              id="numero_serie"
              type="text"
              name="numero_serie"
              placeholder="Ej. SN-2026-0094"
              value={form.numero_serie}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={guardando}>
              {guardando
                ? "Guardando..."
                : editandoId !== null
                ? "Guardar cambios"
                : "Registrar equipo"}
            </button>
            {editandoId !== null && (
              <button
                type="button"
                className="btn-ghost"
                onClick={cancelarEdicion}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="list-column">
          <div className="toolbar card">
            <input
              type="search"
              className="search-input"
              placeholder="Buscar por marca, categoría, serie o ID..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <select
              className="filter-select"
              value={categoriaFiltro}
              onChange={(e) => setCategoriaFiltro(e.target.value)}
              aria-label="Filtrar por categoría"
            >
              {categoriasDisponibles.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "todas" ? "Todas las categorías" : cat}
                </option>
              ))}
            </select>
          </div>

          {cargando ? (
            <div className="card empty-state">Cargando equipos del gimnasio...</div>
          ) : equiposFiltrados.length === 0 ? (
            <div className="card empty-state">
              No hay equipos que coincidan con el filtro actual.
            </div>
          ) : (
            <div className="equipos-grid">
              {equiposFiltrados.map((eq) => (
                <article className="card equipo-card" key={eq.id_equipo}>
                  <div className="equipo-head">
                    <span className="chip-cat">{eq.categoria || "General"}</span>
                    <span className="equipo-id">#{eq.id_equipo}</span>
                  </div>

                  <h3 className="equipo-marca">{eq.marca}</h3>

                  <p className="equipo-serie">
                    <span>Serie:</span>{" "}
                    <code>{eq.numero_serie || "Sin registro"}</code>
                  </p>

                  <div className="equipo-actions">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => iniciarEdicion(eq)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleDelete(eq.id_equipo)}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}