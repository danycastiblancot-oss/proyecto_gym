// post y put de ejercicios
import { useEffect, useState } from "react";

const ESTADO_INICIAL = {
  nombre_ejercicio: "",
  grupo_muscular: "",
  tipo_ejercicio: "",
  descripcion_tecnica: "",
  observaciones: "",
};

export default function FormularioEjercicio({
  ejercicioEnEdicion,
  onGuardar,
  onCancelarEdicion,
  enviando,
}) {
  const [form, setForm] = useState(ESTADO_INICIAL);

  useEffect(() => {
    if (ejercicioEnEdicion) {
      setForm({
        nombre_ejercicio: ejercicioEnEdicion.nombre_ejercicio ?? "",
        grupo_muscular: ejercicioEnEdicion.grupo_muscular ?? "",
        tipo_ejercicio: ejercicioEnEdicion.tipo_ejercicio ?? "",
        descripcion_tecnica: ejercicioEnEdicion.descripcion_tecnica ?? "",
        observaciones: ejercicioEnEdicion.observaciones ?? "",
      });
    } else {
      setForm(ESTADO_INICIAL);
    }
  }, [ejercicioEnEdicion]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const idEdicion = ejercicioEnEdicion ? ejercicioEnEdicion.id_ejercicio : null;
    const ok = await onGuardar(form, idEdicion);
    if (ok && !ejercicioEnEdicion) {
      setForm(ESTADO_INICIAL);
    }
  };

  return (
    <section>
      <div className="gym-panel-header">
        <h2 className="gym-panel-title">
          {ejercicioEnEdicion
            ? `Editar Ejercicio #${ejercicioEnEdicion.id_ejercicio} (PUT)`
            : "Nuevo Ejercicio (POST)"}
        </h2>
      </div>

      <form className="gym-form" onSubmit={handleSubmit}>
        <div className="gym-field">
          <label className="gym-label" htmlFor="nombre_ejercicio">
            Nombre del ejercicio
          </label>
          <input
            id="nombre_ejercicio"
            name="nombre_ejercicio"
            type="text"
            className="gym-input"
            placeholder="Ej. Sentadilla libre"
            value={form.nombre_ejercicio}
            onChange={handleChange}
            required
          />
        </div>

        <div className="gym-field">
          <label className="gym-label" htmlFor="grupo_muscular">
            Grupo muscular
          </label>
          <input
            id="grupo_muscular"
            name="grupo_muscular"
            type="text"
            className="gym-input"
            placeholder="Ej. Pierna / Cuádriceps"
            value={form.grupo_muscular}
            onChange={handleChange}
            required
          />
        </div>

        <div className="gym-field">
          <label className="gym-label" htmlFor="tipo_ejercicio">
            Tipo de ejercicio
          </label>
          <input
            id="tipo_ejercicio"
            name="tipo_ejercicio"
            type="text"
            className="gym-input"
            placeholder="Ej. Fuerza / Compuesto"
            value={form.tipo_ejercicio}
            onChange={handleChange}
            required
          />
        </div>

        <div className="gym-field">
          <label className="gym-label" htmlFor="descripcion_tecnica">
            Descripción técnica
          </label>
          <textarea
            id="descripcion_tecnica"
            name="descripcion_tecnica"
            className="gym-textarea"
            placeholder="Describe la postura, ejecución y respiración..."
            value={form.descripcion_tecnica}
            onChange={handleChange}
            required
          />
        </div>

        <div className="gym-field">
          <label className="gym-label" htmlFor="observaciones">
            Observaciones
          </label>
          <textarea
            id="observaciones"
            name="observaciones"
            className="gym-textarea"
            placeholder="Notas adicionales o precauciones..."
            value={form.observaciones}
            onChange={handleChange}
          />
        </div>

        <div className="gym-card-actions">
          <button
            type="submit"
            className="gym-btn gym-btn--gold gym-btn--sm"
            disabled={enviando}
          >
            {enviando
              ? "Guardando..."
              : ejercicioEnEdicion
              ? "Guardar cambios (PUT)"
              : "Crear ejercicio (POST)"}
          </button>

          {ejercicioEnEdicion && (
            <button
              type="button"
              className="gym-btn gym-btn--ghost gym-btn--sm"
              onClick={onCancelarEdicion}
              disabled={enviando}
            >
              Cancelar edición
            </button>
          )}
        </div>
      </form>
    </section>
  );
}