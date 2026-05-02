// 1. Importación de la fuente de verdad (JSON real)
import dataReal from '../data/recetas.json';

describe('Evaluación de Comportamiento - Sistema Sekhmet', () => {
  
  beforeEach(() => {
    // 2. Silenciador de excepciones para estabilidad del entorno
    Cypress.on('uncaught:exception', () => false);

    // 3. Interceptor de LISTADO (REST): Captura cualquier variante de la URL
    cy.intercept('GET', '*api/listado*', (req) => {
      req.reply({
        statusCode: 200,
        body: dataReal.recetas 
      });
    }).as('getListado');

    // 4. Interceptor de DETALLE (GraphQL): CORREGIDO para DetalleReceta.jsx
    // Usamos el comodín '**' para capturar la IP (192.168.100.13) o localhost
    cy.intercept('POST', '**/api/graphql', (req) => {
      const { id } = req.body.variables || {};
      const recetaOriginal = dataReal.recetas.find(r => r.id == id) || dataReal.recetas[0];

      req.reply({
        statusCode: 200,
        body: {
          data: {
            // CAMBIO CLAVE: Coincide con result.data.receta en tu JSX
            receta: {
              ingredientes: recetaOriginal.detalle.ingredientes,
              preparacion: recetaOriginal.detalle.preparacion,
              tiempo: recetaOriginal.detalle.tiempo
            }
          }
        }
      });
    }).as('getReceta');

    // 5. Primero interceptamos, luego visitamos
    cy.visit('http://localhost:3000');
  });

  // --- BATERÍA DE PRUEBAS ---

  it('1. Carga de Interfaz: Debería mostrar el título y las tarjetas', () => {
    cy.wait('@getListado');
    cy.get('h1').contains('Sekhmet', { matchCase: false }).should('be.visible');
    cy.get('.tarjeta-receta', { timeout: 10000 }).should('have.length.at.least', 1);
  });

  it('2. Biopsia de Datos: Debería abrir la ficha técnica con datos reales', () => {
    cy.wait('@getListado');
    cy.contains('VER FICHA', { matchCase: false }).first().click();
    cy.wait('@getReceta'); 
    
    // Al coincidir el nombre 'receta', el estado 'detalle' de React se llena correctamente
    cy.contains('Ingredientes', { matchCase: false }).should('be.visible');
    cy.get('li').should('have.length.at.least', 1);
  });

  it('3. Registro de Favoritos: Debería aumentar el contador de muestras', () => {
    cy.wait('@getListado');
    cy.contains('VER FICHA', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    cy.contains('Guardar Receta', { matchCase: false }).click();
    cy.contains('Muestras Guardadas', { matchCase: false }).should('contain', '1');
  });

  it('4. Navegación por Tabs: Debería persistir la receta en guardados', () => {
    cy.wait('@getListado');
    const primeraReceta = dataReal.recetas[0].titulo;

    cy.contains('VER FICHA', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    cy.contains('Guardar Receta', { matchCase: false }).click();
    
    // Selector para cerrar la ficha (Volver Al Explorador)
    cy.get('button').filter(':contains("Volver"), :contains("Cerrar"), :contains("X")').first().click();
    
    cy.contains('Muestras Guardadas', { matchCase: false }).click();
    cy.contains(primeraReceta, { matchCase: false }).should('be.visible');
  });
});