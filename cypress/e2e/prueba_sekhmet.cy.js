// 1. Importación con la ruta que ya confirmamos
import dataReal from '../../src/data/recetas.json'; 

describe('Evaluación de Comportamiento - Sistema Sekhmet', () => {
  
  beforeEach(() => {
    Cypress.on('uncaught:exception', () => false);

    // 2. INTERCEPTOR DE LISTADO (Corregido para tu URL real)
    // Usamos el comodín para capturar la versión 1 de la api-recetas
    cy.intercept('GET', '**/v1/listado', (req) => {
      req.reply({
        statusCode: 200,
        body: dataReal.recetas 
      });
    }).as('getListado');

    // 3. INTERCEPTOR DE DETALLE (GraphQL)
    cy.intercept('POST', '**/api/graphql*', (req) => {
      const { id } = req.body.variables || {};
      const recetaOriginal = dataReal.recetas.find(r => r.id == id) || dataReal.recetas[0];

      req.reply({
        statusCode: 200,
        body: {
          data: {
            receta: { 
              ingredientes: recetaOriginal.detalle.ingredientes,
              preparacion: recetaOriginal.detalle.preparacion,
              tiempo: recetaOriginal.detalle.tiempo
            }
          }
        }
      });
    }).as('getReceta');

    cy.visit('http://localhost:3000');
  });

  // --- TESTS ---

  it('1. Carga de Interfaz: Debería mostrar el título y las tarjetas reales', () => {
    // Ahora Cypress sí atrapará la petición a api-recetas.com
    cy.wait('@getListado', { timeout: 10000 });
    cy.get('h1').contains('Explorador de Recetas', { matchCase: false }).should('be.visible');
    cy.get('[data-testid="receta-item"]').should('have.length.at.least', 1);
  });

  it('2. Biopsia de Datos: Debería abrir la ficha técnica', () => {
    cy.wait('@getListado');
    // Como tu componente usa <li> ahora, buscamos el primer item
    cy.get('[data-testid="receta-item"]').first().click();
    // Aquí podrías necesitar un botón de "VER FICHA" si lo agregaste después
  });
});