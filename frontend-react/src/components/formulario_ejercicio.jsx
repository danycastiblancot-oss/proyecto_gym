// src/components/formulario_ejercicio.jsx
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
    <section className="tarjeta-formulario">
      <h2>
        {ejercicioEnEdicion
          ? `Editar Ejercicio #${ejercicioEnEdicion.id_ejercicio} (PUT)`
          : "Nuevo Ejercicio (POST)"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid-formulario">
          <div className="campo-formulario">
            <label htmlFor="nombre_ejercicio">Nombre del ejercicio</label>
            <input
              id="nombre_ejercicio"
              name="nombre_ejercicio"
              type="text"
              placeholder="Ej. Sentadilla libre"
              value={form.nombre_ejercicio}
              onChange={handleChange}
              required
            />
          </div>

          <div className="campo-formulario">
            <label htmlFor="grupo_muscular">Grupo muscular</label>
            <input
              id="grupo_muscular"
              name="grupo_muscular"
              type="text"
              placeholder="Ej. Pierna / Cuádriceps"
              value={form.grupo_muscular}
              onChange={handleChange}
              required
            />
          </div>

          <div className="campo-formulario">
            <label htmlFor="tipo_ejercicio">Tipo de ejercicio</label>
            <input
              id="tipo_ejercicio"
              name="tipo_ejercicio"
              type="text"
              placeholder="Ej. Fuerza / Compuesto"
              value={form.tipo_ejercicio}
              onChange={handleChange}
              required
            />
          </div>

          <div className="campo-formulario campo-completo">
            <label htmlFor="descripcion_tecnica">Descripción técnica</label>
            <textarea
              id="descripcion_tecnica"
              name="descripcion_tecnica"
              placeholder="Describe la postura, ejecución y respiración..."
              value={form.descripcion_tecnica}
              onChange={handleChange}
              required
            />
          </div>

          <div className="campo-formulario campo-completo">
            <label htmlFor="observaciones">Observaciones</label>
            <textarea
              id="observaciones"
              name="observaciones"
              placeholder="Notas adicionales o precauciones..."
              value={form.observaciones}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="acciones-formulario">
          <button type="submit" className="btn-primario" disabled={enviando}>
            {enviando
              ? "Guardando..."
              : ejercicioEnEdicion
              ? "Guardar cambios (PUT)"
              : "Crear ejercicio (POST)"}
          </button>

          {ejercicioEnEdicion && (
            <button
              type="button"
              className="btn-secundario"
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