import './Catalogo.css'

export function Catalogo() {
  const peliculas = [
    { id: 1, titulo: 'Relatos Salvajes', anio: '2014', duracion: '2h 02m', rating: '4.8', calidad: '4K', genero: 'Drama · Suspenso', poster: '/alien.png' },
    { id: 2, titulo: 'El Secreto de sus Ojos', anio: '2009', duracion: '2h 09m', rating: '4.9', calidad: '4K', genero: 'Suspenso · Crimen', poster: '/alien.png' },
    { id: 3, titulo: 'Nueve Reinas', anio: '2000', duracion: '1h 54m', rating: '4.7', calidad: 'HD', genero: 'Crimen · Drama', poster: '/alien.png' },
    { id: 4, titulo: 'Amores Perros', anio: '2000', duracion: '2h 34m', rating: '4.8', calidad: '4K', genero: 'Drama', poster: '/alien.png' },
    { id: 5, titulo: 'El Laberinto del Fauno', anio: '2006', duracion: '1h 58m', rating: '4.8', calidad: '4K', genero: 'Fantasía · Drama', poster: '/alien.png' },
    { id: 6, titulo: 'Ciudad de Dios', anio: '2002', duracion: '2h 10m', rating: '4.9', calidad: '4K', genero: 'Crimen · Drama', poster: '/alien.png' },
    { id: 7, titulo: 'Roma', anio: '2018', duracion: '2h 15m', rating: '4.6', calidad: '4K', genero: 'Drama', poster: '/alien.png' },
    { id: 8, titulo: 'Argentina, 1985', anio: '2022', duracion: '2h 20m', rating: '4.8', calidad: '4K', genero: 'Historia · Drama', poster: '/alien.png' },
  ]

  return (
    <div className="app-container">

      {/* misma barra superior */}
      <header className="navbar">
        <div className="nav-left">
          <span className="brand">● STREAMBIT</span>
          <nav className="nav-links">
            <a href="#inicio">INICIO</a>
            <a href="#catalogo" className="active">CATÁLOGO</a>
            <a href="#colecciones">COLECCIONES</a>
            <a href="#directores">DIRECTORES</a>
            <a href="#proximamente">PRÓXIMAMENTE</a>
          </nav>
        </div>
        <div className="nav-right">
          <input type="text" placeholder="Buscar título, director..." className="search-input" />
          <div className="avatar-user">J</div>
        </div>
      </header>

      {/* cabecera de catalogo y filtro*/}
      <section className="catalog-header">
        <div className="catalog-title-row">
          <div>
            <span className="badge-top">● ARCHIVO PÚBLICO · +1,200 TÍTULOS RESTAURADOS</span>
            <h1>CATÁLOGO GENERAL</h1>
          </div>
          
          {/* Selector visual de orden */}
          <div className="sort-box">
            <span>Ordenar por:</span>
            <select className="sort-select">
              <option>Más populares</option>
              <option>Mejor valoradas</option>
              <option>Más recientes</option>
            </select>
          </div>
        </div>

        {/* Barra de categorías */}
        <div className="filter-pills">
          <button className="pill active">Todos</button>
          <button className="pill">Cine Latinoamericano</button>
          <button className="pill">Ciencia Ficción</button>
          <button className="pill">Drama & Suspenso</button>
          <button className="pill">Clásicos Restaurados</button>
          <button className="pill">Documentales</button>
        </div>
      </section>

      {/* cuadriculas de peliculas */}
      <section className="catalog-grid-section">
        <div className="movies-grid">
          {peliculas.map((peli) => (
            <article key={peli.id} className="movie-card">
              <div className="card-poster-wrapper">
                <img src={peli.poster} alt={peli.titulo} />
                <span className="badge-quality">{peli.calidad}</span>
                <div className="card-overlay">
                  <button className="btn-card-play">▶ VER FICHA</button>
                </div>
                <div className="card-rating">★ {peli.rating}</div>
              </div>

              <div className="card-info">
                <h3>{peli.titulo}</h3>
                <div className="card-meta">
                  <span>{peli.anio}</span>
                  <span>•</span>
                  <span>{peli.duracion}</span>
                </div>
                <p className="card-genre">{peli.genero}</p>
              </div>
            </article>
          ))}
        </div>

        {/* paginacion visual */}
        <div className="pagination-bar">
          <span className="pagination-info">Mostrando 1–8 de 1,240 títulos restaurados</span>
          <div className="pagination-controls">
            <button className="page-btn disabled">← Anterior</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <span className="page-dots">...</span>
            <button className="page-btn">155</button>
            <button className="page-btn">Siguiente →</button>
          </div>
        </div>
      </section>

      {/* pie de la pagina */}
      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="brand">● STREAMBIT</span>
            <p>Plataforma abierta de preservación y difusión cinematográfica en alta definición.</p>
          </div>
          <div className="footer-links">
            <a href="#acerca">Acerca del Archivo</a>
            <a href="#restauracion">Estándares 4K</a>
            <a href="#licencias">Licencias Públicas</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 STREAMBIT · Archivo Fílmico Digital</span>
          <span>Transmisión libre y pública</span>
        </div>
      </footer>
    </div>
  )
}
