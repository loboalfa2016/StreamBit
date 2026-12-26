import './Colecciones.css'

export function Colecciones() {
  return (
    <div className="app-container">
      {/* Barra superior */}
      <header className="navbar">
        <div className="nav-left">
          <span className="brand">● STREAMBIT</span>
          <nav className="nav-links">
            <a href="#inicio">INICIO</a>
            <a href="#catalogo">CATÁLOGO</a>
            <a href="#colecciones" className="active">COLECCIONES</a>
            <a href="#directores">DIRECTORES</a>
            <a href="#proximamente">PRÓXIMAMENTE</a>
          </nav>
        </div>
        <div className="nav-right">
          <input type="text" placeholder="Buscar título, director..." className="search-input" />
          <div className="avatar-user">J</div>
        </div>
      </header>

      {/* Cabecera */}
      <section className="collections-header">
        <span className="badge-top">● CURADURÍA OFICIAL · CICLOS Y RETROSPECTIVAS</span>
        <h1>COLECCIONES TEMÁTICAS</h1>
        <p className="collections-subtitle">
          Recorridos cinematográficos seleccionados por historiadores y archivistas para explorar movimientos, épocas y joyas restauradas.
        </p>

        {/* Píldoras visuales de filtro */}
        <div className="collections-pills">
          <button className="pill active">Todas las colecciones</button>
          <button className="pill">Movimientos Históricos</button>
          <button className="pill">Por País</button>
          <button className="pill">Premiadas en Festivales</button>
          <button className="pill">Restauraciones 4K</button>
        </div>
      </section>

      {/* 3. COLECCIÓN DESTACADA (HERO BANNER) */}
      <section className="featured-collection-section">
        <div className="featured-collection-card">
          <div className="featured-collection-info">
            <span className="featured-tag">★ COLECCIÓN DESTACADA DEL MES</span>
            <h2>NUEVO CINE LATINOAMERICANO (2000–2024)</h2>
            <p>
              Una mirada cruda, poética y renovadora que transformó la narrativa contemporánea en Argentina, México, Brasil y Colombia con reconocimiento internacional.
            </p>
            <div className="featured-meta">
              <span>18 Películas</span>
              <span>•</span>
              <span>⏱ 38h 45m de archivo</span>
              <span>•</span>
              <span>Master 4K</span>
            </div>
            <button className="btn-primary">▶ EXPLORAR COLECCIÓN</button>
          </div>

          <div className="featured-collection-visual">
            <img src="/alien.png" alt="Colección Destacada" />
            <div className="featured-badge-count">18 TÍTULOS</div>
          </div>
        </div>
      </section>
    </div>
  )
}
