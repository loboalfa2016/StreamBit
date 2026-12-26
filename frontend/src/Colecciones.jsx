import './Colecciones.css'

export function Colecciones() {
  const listaColecciones = [
    {
      id: 1,
      titulo: 'Cine de Oro Mexicano',
      categoria: 'Clásicos Restaurados',
      cantidad: '24 Películas',
      duracion: '46h 10m',
      descripcion: 'Obras maestras de la época dorada con restauración fotoquímica y sonido remasterizado.',
      posters: ['/alien.png', '/alien.png', '/alien.png'],
    },
    {
      id: 2,
      titulo: 'Suspenso del Río de la Plata',
      categoria: 'Drama & Suspenso',
      cantidad: '12 Películas',
      duracion: '25h 30m',
      descripcion: 'Thrillers policiales, giros narrativos y tensión psicológica desde Argentina y Uruguay.',
      posters: ['/alien.png', '/alien.png', '/alien.png'],
    },
    {
      id: 3,
      titulo: 'Realismo Mágico y Fantasía',
      categoria: 'Movimientos Históricos',
      cantidad: '9 Películas',
      duracion: '19h 15m',
      descripcion: 'Relatos donde lo cotidiano se cruza con lo fantástico, el mito y la memoria histórica.',
      posters: ['/alien.png', '/alien.png', '/alien.png'],
    },
    {
      id: 4,
      titulo: 'Ganadoras de Palma y Óscar',
      categoria: 'Premiadas en Festivales',
      cantidad: '15 Películas',
      duracion: '32h 05m',
      descripcion: 'Producciones iberoamericanas galardonadas en los principales certámenes internacionales.',
      posters: ['/alien.png', '/alien.png', '/alien.png'],
    },
    {
      id: 5,
      titulo: 'Crónicas Urbanas de los 2000',
      categoria: 'Por País',
      cantidad: '14 Películas',
      duracion: '28h 50m',
      descripcion: 'Retratos intensos de las grandes metrópolis latinoamericanas en el cambio de milenio.',
      posters: ['/alien.png', '/alien.png', '/alien.png'],
    },
    {
      id: 6,
      titulo: 'Archivo Documental y Memoria',
      categoria: 'Restauraciones 4K',
      cantidad: '16 Películas',
      duracion: '27h 40m',
      descripcion: 'Documentales esenciales que preservan la historia cultural, musical y social de la región.',
      posters: ['/alien.png', '/alien.png', '/alien.png'],
    },
  ]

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

      {/* COLECCIÓN DESTACADA (HERO BANNER) */}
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

      {/* CUADRICULA DE COLECCIONES */}
      <section className="collections-grid-section">
        <div className="collections-section-head">
          <h3>EXPLORAR CICLOS CURADOS</h3>
          <span>6 colecciones disponibles</span>
        </div>

        <div className="collections-grid">
          {listaColecciones.map((col) => (
            <article key={col.id} className="collection-card">
              {/* Mosaico de 3 posteres */}
              <div className="collection-collage">
                {col.posters.map((img, idx) => (
                  <img key={idx} src={img} alt={`${col.titulo} ${idx + 1}`} />
                ))}
                <span className="collection-pill-badge">{col.categoria}</span>
              </div>

              <div className="collection-card-body">
                <h4>{col.titulo}</h4>
                <p>{col.descripcion}</p>

                <div className="collection-card-footer">
                  <div className="collection-stats">
                    <span>{col.cantidad}</span>
                    <span>•</span>
                    <span>⏱ {col.duracion}</span>
                  </div>
                  <button className="btn-collection-view">Ver ciclo →</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PIE DE PAGINA (FOOTER) */}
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
