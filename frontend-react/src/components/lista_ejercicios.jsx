
export default function ListaEjercicios({
  ejercicios,
  cargando,
  eliminandoId,
  onEditar,
  onEliminar,
  onRecargar,
}) {
  return (
    <section className="seccion-lista">
      <div className="cabecera-lista">
        <h2>Ejercicios Registrados ({ejercicios.length})</h2>
        <button
          type="button"
          className="btn-secundario"
          onClick={onRecargar}
          disabled={cargando}
        >
          {cargando ? "Cargando..." : "Recargar lista (GET)"}
        </button>
      </div>

      {cargando ? (
        <div className="estado-vacio">Cargando ejercicios desde Django REST...</div>
      ) : ejercicios.length === 0 ? (
        <div className="estado-vacio">
          No hay ejercicios registrados todavía. Crea el primero usando el formulario.
        </div>
      ) : (
        <div className="grid-ejercicios">
          {ejercicios.map((ejercicio) => {
            const id = ejercicio.id_ejercicio;
            const estaEliminando = eliminandoId === id;

            return (
              <article key={id} className="tarjeta-ejercicio">
                <div>
                  <div className="tarjeta-encabezado">
                    <h3>{ejercicio.nombre_ejercicio}</h3>
                    <span className="badge-id">#{id}</span>
                  </div>

                  <div className="etiquetas-ejercicio">
                    <span className="etiqueta">{ejercicio.grupo_muscular}</span>
                    <span className="etiqueta">{ejercicio.tipo_ejercicio}</span>
                  </div>

                  <p className="detalle-ejercicio">
                    <strong>Técnica:</strong> {ejercicio.descripcion_tecnica}
                  </p>

                  {ejercicio.observaciones && (
                    <p className="detalle-ejercicio">
                      <strong>Observaciones:</strong> {ejercicio.observaciones}
                    </p>
                  )}
                </div>

                <div className="acciones-tarjeta">
                  <button
                    type="button"
                    className="btn-editar"
                    onClick={() => onEditar(ejercicio)}
                    disabled={estaEliminando}
                  >
                    Editar (PUT)
                  </button>

                  <button
                    type="button"
                    className="btn-eliminar"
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