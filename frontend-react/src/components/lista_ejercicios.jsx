// get y delete de ejercicios
export default function ListaEjercicios({
  ejercicios,
  cargando,
  eliminandoId,
  onEditar,
  onEliminar,
  onRecargar,
}) {
  return (
    <section>
      <div className="gym-panel-header">
        <h2 className="gym-panel-title">
          Ejercicios Registrados ({ejercicios.length})
        </h2>
        <button
          type="button"
          className="gym-btn gym-btn--ghost"
          onClick={onRecargar}
          disabled={cargando}
        >
          {cargando ? "Cargando..." : "Recargar lista (GET)"}
        </button>
      </div>

      {cargando ? (
        <div className="gym-empty">Cargando ejercicios desde Django REST...</div>
      ) : ejercicios.length === 0 ? (
        <div className="gym-empty">
          No hay ejercicios registrados todavía. Crea el primero usando el formulario.
        </div>
      ) : (
        <div className="gym-grid">
          {ejercicios.map((ejercicio) => {
            const id = ejercicio.id_ejercicio;
            const estaEliminando = eliminandoId === id;

            return (
              <article key={id} className="gym-card">
                <div>
                  <div className="gym-card-top">
                    <h3 className="gym-card-title">{ejercicio.nombre_ejercicio}</h3>
                    <span className="gym-card-id">#{id}</span>
                  </div>

                  <div className="gym-card-meta">
                    <span className="gym-chip gym-chip--accent">
                      {ejercicio.grupo_muscular}
                    </span>
                    <span className="gym-chip">{ejercicio.tipo_ejercicio}</span>
                  </div>

                  <p className="gym-card-desc">
                    <strong>Técnica:</strong> {ejercicio.descripcion_tecnica}
                  </p>

                  {ejercicio.observaciones && (
                    <p className="gym-card-desc">
                      <strong>Observaciones:</strong> {ejercicio.observaciones}
                    </p>
                  )}
                </div>

                <div className="gym-card-actions">
                  <button
                    type="button"
                    className="gym-btn gym-btn--ghost gym-btn--sm"
                    onClick={() => onEditar(ejercicio)}
                    disabled={estaEliminando}
                  >
                    Editar (PUT)
                  </button>

                  <button
                    type="button"
                    className="gym-btn gym-btn--danger gym-btn--sm"
                    onClick={() => onEliminar(id)}
                    disabled={estaEliminando}
                  >
                    {estaEliminando ? "Eliminando..." : "Eliminar (DELETE)"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}