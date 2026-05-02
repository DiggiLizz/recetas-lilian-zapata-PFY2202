import React, { useState, useEffect } from 'react';

const ListaRecetas = () => {
  const [recetas, setRecetas] = useState([]);

  useEffect(() => {
    // Aquí conectaremos luego con nuestra API REST Mock
    fetch('https://api-recetas.com/v1/listado')
      .then(res => res.json())
      .then(data => setRecetas(data));
  }, []);

  return (
    <div>
      <h1>Explorador de Recetas</h1>
      <ul>
        {recetas.map(receta => (
          <li key={receta.id} data-testid="receta-item">
            {receta.titulo} - <strong>{receta.categoria}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaRecetas;