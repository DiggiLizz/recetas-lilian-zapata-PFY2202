import React, { useState, useEffect } from 'react';
import './DetalleReceta.css';

// Añadimos onGuardar y recetaCompleta como props
const DetalleReceta = ({ idReceta, alCerrar, onGuardar, recetaCompleta }) => {
  const [detalle, setDetalle] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `query ObtenerDetalleReceta($id: ID!) {
          receta(id: $id) {
            ingredientes
            preparacion
            tiempo
          }
        }`,
        variables: { id: idReceta },
      }),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.errors) throw new Error('Falla En El Análisis De Tejido');
        setDetalle(result.data.receta);
      })
      .catch((err) => setError(err.message));
  }, [idReceta]);

  if (error) return (
    <div className="modal-overlay">
      <div className="ficha-detalle error">Error: {error} <button onClick={alCerrar}>X</button></div>
    </div>
  );
  
  if (!detalle) return (
    <div className="modal-overlay">
      <div className="ficha-detalle cargando">Analizando Muestra...</div>
    </div>
  );

  return (
    <div className="modal-overlay" onClick={alCerrar}>
      <div className="ficha-detalle" onClick={(e) => e.stopPropagation()}>
        <button className="boton-cerrar-esquina" onClick={alCerrar}>&times;</button>
        
        <h2 data-testid="detalle-titulo">Ficha Clínica Detallada</h2>
        
        <div className="detalle-seccion">
          <h3>Ingredientes</h3>
          <ul>
            {detalle.ingredientes.map((ing, index) => <li key={index}>{ing}</li>)}
          </ul>
        </div>

        <div className="detalle-seccion">
          <h3>Preparación</h3>
          <ol>
            {detalle.preparacion.map((paso, index) => <li key={index}>{paso}</li>)}
          </ol>
        </div>

        <p><strong>Tiempo Estimado:</strong> {detalle.tiempo}</p>
        
        {/* Contenedor de acciones para alinear los botones */}
        <div className="acciones-ficha">
          <button onClick={alCerrar} data-testid="btn-cerrar-detalle" className="boton-ver">
            Volver Al Explorador
          </button>

          {/* Botón de Guardar integrado */}
          <button 
            onClick={() => {
              onGuardar(recetaCompleta);
              // Opcional: podrías poner un aviso de "Guardado con éxito"
            }} 
            className="boton-guardar"
          >
            Guardar Receta
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetalleReceta;