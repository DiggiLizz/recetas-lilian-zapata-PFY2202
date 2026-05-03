import dataReal from '../../src/data/recetas.json'; 

describe('Evaluación de Comportamiento - Sistema Sekhmet', () => {
  
  beforeEach(() => {
    Cypress.on('uncaught:exception', () => false);

    // 1. INTERCEPTOR DE LISTADO: Captura la petición inicial
    cy.intercept('GET', '**/api/listado*', (req) => {
      req.reply({
        statusCode: 200,
        body: dataReal.recetas 
      });
    }).as('getListado');

    // 2. INTERCEPTOR DE DETALLE (GraphQL): Captura la ficha técnica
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

    // 3. VISITA: Siempre al final para que los interceptores estén listos
    cy.visit('http://localhost:3000');
  });

  // --- TESTS CORREGIDOS ---

  it('1. Carga de Interfaz: Debería mostrar el título y las tarjetas reales', () => {
    // Verificamos visualmente sin bloquear con wait si los datos ya cargaron
    cy.get('h1').contains('Sekhmet', { matchCase: false }).should('be.visible');
    cy.get('[data-testid="receta-card"]').should('have.length.at.least', 1);
  });

  it('2. Biopsia de Datos: Debería abrir la ficha técnica con ingredientes', () => {
    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta'); 
    cy.contains('Ingredientes', { matchCase: false }).should('be.visible');
  });

  it('3. Registro de Favoritos: Debería aumentar el contador de muestras', () => {
    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    cy.contains('Guardar Receta', { matchCase: false }).click();
    cy.contains('Muestras Guardadas (1)', { matchCase: false }).should('be.visible');
  });

  it('4. Persistencia en Tabs: Debería visualizarse en el Banco de Muestras', () => {
    const primeraRecetaNombre = dataReal.recetas[0].titulo;

    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    cy.contains('Guardar Receta', { matchCase: false }).click();
    
    // Usamos el botón de cierre (×)
    cy.get('button').contains('×').click();
    
    // Cambio de pestaña
    cy.contains('Muestras Guardadas', { matchCase: false }).click();
    
    // Verificación en el banco histórico
    cy.contains('Banco De Muestras Guardadas', { matchCase: false }).should('be.visible');
    cy.contains(primeraRecetaNombre, { matchCase: false }).should('be.visible');
  });
});