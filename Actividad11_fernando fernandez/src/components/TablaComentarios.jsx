// Componente: Tabla de comentarios

function TablaComentarios({ comentarios }) {

  // Si no hay resultados mostramos un mensaje
  if (comentarios.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-search fs-2 text-muted"></i>
        <p className="mt-2 text-muted">No se encontraron comentarios.</p>
      </div>
    )
  }

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover mb-0">

        {/* Encabezados de la tabla */}
        <thead className="tabla-header">
          <tr>
            <th>POST ID</th>
            <th>ID</th>
            <th>NOMBRE</th>
            <th>EMAIL</th>
            <th>COMENTARIO</th>
          </tr>
        </thead>

        {/* Filas con los datos */}
        <tbody>
          {comentarios.map((c) => (
            <tr key={c.id}>
              <td className="text-center fw-bold">{c.postId}</td>
              <td className="text-center text-muted">{c.id}</td>
              <td className="fw-semibold">{c.name}</td>
              <td>
                <a href={'mailto:' + c.email} className="link-email">
                  {c.email}
                </a>
              </td>
              <td className="text-muted small">
                {c.body.length > 55 ? c.body.substring(0, 55) + '...' : c.body}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  )
}

export default TablaComentarios
