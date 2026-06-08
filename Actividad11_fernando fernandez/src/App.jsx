
import { useState, useEffect } from 'react'
import { comentariosData } from './data/comentariosData.js'
import TablaComentarios from './components/TablaComentarios.jsx'
import './App.css'

function App() {

  // Estado para almacenar los comentarios cargados de la API
  const [comentarios, setComentarios] = useState([])

  // Estado para el campo de búsqueda
  const [busqueda, setBusqueda] = useState('')

  // Estado para mostrar el spinner mientras carga
  const [cargando, setCargando] = useState(true)

  // useEffect: se ejecuta una sola vez al abrir la página
  // Hace la petición (fetch) a la API de JSONPlaceholder
  useEffect(() => {

    fetch('https://jsonplaceholder.typicode.com/comments')
      .then(function(respuesta) {
        return respuesta.json()
      })
      .then(function(datos) {
        // Tomamos solo los primeros 10 comentarios de la API
        setComentarios(datos.slice(0, 10))
        setCargando(false)
      })
      .catch(function() {
        // Si falla la conexión usamos los datos de respaldo
        setComentarios(comentariosData)
        setCargando(false)
      })

  }, [])

  // Filtramos los comentarios según lo que escribe el usuario
  const comentariosFiltrados = comentarios.filter(function(c) {
    const texto = busqueda.toLowerCase()
    return (
      busqueda === '' ||
      c.name.toLowerCase().includes(texto) ||
      c.email.toLowerCase().includes(texto) ||
      c.body.toLowerCase().includes(texto) ||
      String(c.postId).includes(texto)
    )
  })

  // Mientras carga mostramos un spinner
  if (cargando) {
    return (
      <div className="pantalla-carga">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3 text-muted">Cargando comentarios...</p>
      </div>
    )
  }

  return (
    <div className="pagina">

      {/* ---- Encabezado ---- */}
      <header className="encabezado text-white py-4">
        <div className="container">
          <div className="d-flex align-items-center gap-3">
            <div className="icono-header">
              <i className="bi bi-chat-left-text-fill fs-3"></i>
            </div>
            <div>
              <h1 className="mb-0 fw-bold fs-3">Consumo API con React</h1>
              <small className="texto-url">
                https://jsonplaceholder.typicode.com/comments
              </small>
            </div>
          </div>
        </div>
      </header>

      {/* ---- Contenido principal ---- */}
      <main className="container py-4">

        <div className="card shadow-sm border-0">

          {/* Título de la tarjeta con contador */}
          <div className="card-header tarjeta-header d-flex justify-content-between align-items-center py-3">
            <span className="fw-semibold">
              <i className="bi bi-table me-2"></i>
              Lista de Comentarios
            </span>
            <span className="badge bg-dark">
              {comentariosFiltrados.length} registros
            </span>
          </div>

          {/* Barra de búsqueda */}
          <div className="card-body border-bottom pb-3">
            <div className="row">
              <div className="col-12 col-md-5">
                <div className="input-group">
                  <span className="input-group-text bg-primary text-white border-0">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar comentario..."
                    value={busqueda}
                    onChange={function(e) { setBusqueda(e.target.value) }}
                  />
                  {busqueda !== '' && (
                    <button
                      className="btn btn-outline-secondary"
                      onClick={function() { setBusqueda('') }}
                    >
                      <i className="bi bi-x"></i>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Tabla con los comentarios */}
          <div className="card-body p-0">
            <TablaComentarios comentarios={comentariosFiltrados} />
          </div>

        </div>

        {/* Información de la API */}
        <p className="text-muted small text-center mt-3">
          <i className="bi bi-info-circle me-1"></i>
          Datos obtenidos de la API JSONPlaceholder — Endpoint: <strong>/comments</strong>
        </p>

      </main>

      {/* ---- Pie de página ---- */}
      <footer className="pie-pagina text-center py-3">
        <small>
          Proyecto React + Vite + JavaScript &nbsp;|&nbsp;
          <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noreferrer">
            JSONPlaceholder API
          </a>
        </small>
      </footer>

    </div>
  )
}

export default App
