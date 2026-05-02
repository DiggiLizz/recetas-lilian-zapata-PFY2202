// cambiamos los instrumentos de la v2 por la v1
import { rest, graphql } from 'msw';

export const handlers = [
  // mock para la api rest (listado) usando rest.get
  rest.get('/api/listado', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        { 
          id: '1', 
          titulo: 'Pastel de Choclo', 
          categoria: 'Platos Principales', 
          dificultad: 'Media', 
          imagen: 'test.jpg' 
        }
      ])
    );
  }),

  // mock para la api graphql (detalles) usando graphql.query
  graphql.query('ObtenerDetalleReceta', (req, res, ctx) => {
    return res(
      ctx.data({
        receta: {
          ingredientes: ['Choclo', 'Carne', 'Cebolla'],
          preparacion: ['Cocinar carne', 'Moler choclo'],
          tiempo: '45 min'
        }
      })
    );
  }),
];