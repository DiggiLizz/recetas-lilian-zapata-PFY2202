import dataReal from '../../src/data/recetas.json'; 

describe('Evaluación de Comportamiento - Sistema Sekhmet', () => {
  
  beforeEach(() => {
    Cypress.on('uncaught:exception', () => false);

    // 1. Interceptor de LISTADO (Ajustado a tu nueva estructura)
    cy.intercept('GET', '**/api/listado*', (req) => {
      req.reply({ statusCode: 200, body: dataReal.recetas });
    }).as('getListado');

    // 2. Interceptor de DETALLE (Ajustado a tu query 'ObtenerDetalleReceta')
    cy.intercept('POST', '**/api/graphql*', (req) => {
      const { id } = req.body.variables || {};
      const recetaOriginal = dataReal.recetas.find(r => r.id === id) || dataReal.recetas[0];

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

  // --- LAS 4 PRUEBAS CRÍTICAS ---

  it('1. Carga de Interfaz: Debería mostrar el título y las tarjetas reales', () => {
    cy.wait('@getListado', { timeout: 10000 });
    cy.get('h1').contains('Sekhmet', { matchCase: false }).should('be.visible');
    cy.get('[data-testid="receta-card"]').should('have.length.at.least', 1);
  });

  it('2. Biopsia de Datos: Debería abrir la ficha técnica con ingredientes', () => {
    cy.wait('@getListado');
    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta'); 
    cy.contains('Ingredientes', { matchCase: false }).should('be.visible');
  });

  it('3. Registro de Favoritos: Debería aumentar el contador de muestras', () => {
    cy.wait('@getListado');
    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    cy.contains('Guardar Receta', { matchCase: false }).click();
    // Verificamos que el contador de la pestaña suba a 1
    cy.contains('Muestras Guardadas (1)', { matchCase: false }).should('be.visible');
  });

  it('4. Persistencia en Tabs: Debería visualizarse en el Banco de Muestras', () => {
    cy.wait('@getListado');
    const primeraRecetaNombre = dataReal.recetas[0].titulo;

    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    cy.contains('Guardar Receta', { matchCase: false }).click();
    
    // Cerramos el modal para poder navegar
    cy.get('button').contains('×').click();
    
    // Cambiamos a la pestaña de guardados
    cy.contains('Muestras Guardadas', { matchCase: false }).click();
    
    // Verificamos que la receta guardada esté presente en el banco histórico
    cy.contains('Banco De Muestras Guardadas', { matchCase: false }).should('be.visible');
    cy.contains(primeraRecetaNombre, { matchCase: false }).should('be.visible');
  });
});