import React, { useState, useEffect } from 'react';
import DetalleReceta from './DetalleReceta';
import './ListaRecetas.css'; 

const ListaRecetas = () => {
  const [recetas, setRecetas] = useState([]);
  const [idSeleccionado, setIdSeleccionado] = useState(null);
  const [error, setError] = useState(null);
  const [guardadas, setGuardadas] = useState([]);
  const [pestañaActiva, setPestañaActiva] = useState('explorar');

  useEffect(() => {
    // conectar con el servidor para extraer el censo de recetas
    fetch('/api/listado')
      .then((res) => {
        if (!res.ok) throw new Error('Problemas al cargar recetas (Error Api)'); 
        return res.json();
      })
      .then((data) => setRecetas(data)) 
      .catch((err) => setError(err.message));
  }, []);

  // protocolo para derivar una muestra al banco de archivos permanentes
  const guardarReceta = (receta) => {
    if (!guardadas.find(r => r.id === receta.id)) {
      setGuardadas([...guardadas, receta]);
    }
  };

  // procedimiento de descarte de muestras del banco
  const eliminarGuardada = (id) => {
    setGuardadas(guardadas.filter(r => r.id !== id));
  };

  // localizamos el especimen correcto para analizar en el microscopio (modal)
  const recetaParaModal = idSeleccionado 
    ? [...recetas, ...guardadas].find(r => r.id === idSeleccionado) 
    : null;

  return (
    <div className="container">
      {/* titulo siempre visible para que cypress no falle el "be.visible" */}
      <h1 data-testid="main-title">Recetas <span>Sekhmet</span></h1>
      <h2>Crónicas Gastronómicas Contemporáneas</h2>

      {error ? (
        <div data-testid="error-message" className="error">Error: {error}</div>
      ) : (
        <>
          <nav className="navegacion-tabs">
            <button 
              className={pestañaActiva === 'explorar' ? 'tab-link activo' : 'tab-link'} 
              onClick={() => setPestañaActiva('explorar')}
            >
              Explorar Recetas
            </button>
            <button 
              className={pestañaActiva === 'guardadas' ? 'tab-link activo' : 'tab-link'} 
              onClick={() => setPestañaActiva('guardadas')}
            >
              Muestras Guardadas ({guardadas.length})
            </button>
          </nav>

          {pestañaActiva === 'explorar' ? (
            <div className="grid-recetas">
              {recetas.map((receta) => (
                <div key={receta.id} data-testid="receta-card" className="receta-card">
                  <div className="imagen-contenedor">
                    <span className="etiqueta-categoria">{receta.categoria}</span>
                    <img src={receta.imagen} alt={receta.titulo} className="receta-foto" />
                  </div>
                  
                  <div className="contenido-card">
                    <div>
                      <h3>{receta.titulo}</h3>
                      <hr className="separador-card" />
                      <p><strong>Nivel De Cuidado:</strong> {receta.dificultad}</p>
                    </div>
                    
                    <div className="acciones-card-centrada">
                      <button 
                        onClick={() => setIdSeleccionado(receta.id)} 
                        className="boton-ver-centrado"
                      >
                        Ver Ficha
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <section className="seccion-guardados-pestana">
              <h2>Banco De Muestras Guardadas</h2>
              {guardadas.length === 0 ? (
                <div className="mensaje-vacio">
                  <p>No hay suministros registrados en el archivo histórico.</p>
                  <button onClick={() => setPestañaActiva('explorar')} className="boton-ver">Regresar Al Explorador</button>
                </div>
              ) : (
                <div className="grid-recetas">
                  {guardadas.map((r) => (
                    <div key={r.id} data-testid="receta-card-guardada" className="receta-card">
                      <div className="imagen-contenedor">
                        <span className="etiqueta-categoria">{r.categoria}</span>
                        <img src={r.imagen} alt={r.titulo} className="receta-foto" />
                      </div>
                      
                      <div className="contenido-card">
                        <div>
                          <h3>{r.titulo}</h3>
                          <hr className="separador-card" />
                        </div>
                        <div className="acciones-card">
                          <button onClick={() => setIdSeleccionado(r.id)} className="boton-ver">Detalles</button>
                          <button onClick={() => eliminarGuardada(r.id)} className="boton-descartar">Descartar</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </>
      )}

      {/* mdal de detalle */}
      {idSeleccionado && recetaParaModal && (
        <DetalleReceta 
          idReceta={idSeleccionado} 
          recetaCompleta={recetaParaModal}
          onGuardar={guardarReceta}
          alCerrar={() => setIdSeleccionado(null)} 
        />
      )}
    </div>
  );
};

export default ListaRecetas;