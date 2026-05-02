import { rest, graphql } from 'msw';
// Salimos una carpeta arriba y entramos a data
import dataReal from '../data/recetas.json'; 

export const handlers = [
  rest.get('/api/listado', (req, res, ctx) => {
    // Usamos la propiedad .recetas del JSON importado
    return res(ctx.status(200), ctx.json(dataReal.recetas));
  }),

  graphql.query('getRecetaById', (req, res, ctx) => {
    const { id } = req.variables;
    const recetaEncontrada = dataReal.recetas.find(r => r.id === id);

    return res(
      ctx.data({
        getRecetaById: recetaEncontrada ? {
          id: recetaEncontrada.id,
          nombre: recetaEncontrada.titulo,
          ingredientes: recetaEncontrada.detalle.ingredientes,
          preparacion: recetaEncontrada.detalle.preparacion,
          tiempo: recetaEncontrada.detalle.tiempo
        } : null
      })
    );
  }),
];