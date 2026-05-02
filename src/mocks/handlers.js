import { rest, graphql } from 'msw';
import dataReal from '../data/recetas.json'; 

export const handlers = [
  // 1. Interceptor de LISTADO: Sincronizado con ListaRecetas.jsx
  rest.get('/api/listado', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(dataReal.recetas)
    );
  }),

  // 2. Interceptor de DETALLE: Sincronizado con DetalleReceta.jsx
  graphql.query('ObtenerDetalleReceta', (req, res, ctx) => {
    const { id } = req.variables;
    const recetaEncontrada = dataReal.recetas.find(r => r.id === id) || dataReal.recetas[0];

    return res(
      ctx.data({
        // CAMBIO CRÍTICO: Debe llamarse 'receta' para que coincida con tu componente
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