import { rest, graphql } from 'msw';
import dataReal from '../data/recetas.json'; 

export const handlers = [
  // 1. Corregimos la ruta para que coincida con ListaRecetas.jsx
  rest.get('https://api-recetas.com/v1/listado', (req, res, ctx) => {
    return res(
      ctx.status(200), 
      ctx.json(dataReal.recetas)
    );
  }),

  // 2. Corregimos el nombre de la query para que coincida con DetalleReceta.jsx
  graphql.query('ObtenerDetalleReceta', (req, res, ctx) => {
    const { id } = req.variables;
    const recetaEncontrada = dataReal.recetas.find(r => r.id === id) || dataReal.recetas[0];

    return res(
      ctx.data({
        // IMPORTANTE: Este nombre debe ser 'receta' para que setDetalle(result.data.receta) funcione
        receta: {
          id: recetaEncontrada.id,
          nombre: recetaEncontrada.titulo,
          ingredientes: recetaEncontrada.detalle.ingredientes,
          preparacion: recetaEncontrada.detalle.preparacion,
          tiempo: recetaEncontrada.detalle.tiempo
        }
      })
    );
  }),
];