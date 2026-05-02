import dataReal from '../../src/data/recetas.json'; 

describe('Evaluación de Comportamiento - Sistema Sekhmet', () => {
  
  beforeEach(() => {
    // Evitamos que errores menores de la interfaz detengan la cirugía (test)
    Cypress.on('uncaught:exception', () => false);

    // 1. Interceptor de LISTADO: Usamos una ruta más flexible para capturar el fetch('/api/listado')
    // Cambia el interceptor por este:
    cy.intercept('GET', '**/api/listado*', (req) => { //
      req.reply({
        statusCode: 200,
        body: dataReal.recetas 
      });
    }).as('getListado');

    // 2. Interceptor de DETALLE: Ajustado para capturar cualquier llamada GraphQL
    cy.intercept('POST', '**/api/graphql*', (req) => {
      // Extraemos el ID enviado en la consulta
      const { id } = req.body.variables || {};
      const recetaOriginal = dataReal.recetas.find(r => r.id === id) || dataReal.recetas[0];

      req.reply({
        statusCode: 200,
        body: {
          data: {
            receta: { // Debe llamarse 'receta' como espera tu componente
              ingredientes: recetaOriginal.detalle.ingredientes,
              preparacion: recetaOriginal.detalle.preparacion,
              tiempo: recetaOriginal.detalle.tiempo
            }
          }
        }
      });
    }).as('getReceta');

    // Visitamos la aplicación
    cy.visit('http://localhost:3000');
  });

  it('1. Carga de Interfaz: Debería mostrar el título y las tarjetas reales', () => {
    // Esperamos la llegada de los suministros (datos)
    cy.wait('@getListado');
    cy.get('h1').contains('Sekhmet', { matchCase: false }).should('be.visible');
    // Verificamos por la clase o testid que definiste en tu JSX
    cy.get('[data-testid="receta-card"]').should('have.length.at.least', 1);
  });

  it('2. Biopsia de Datos: Debería abrir la ficha técnica con ingredientes', () => {
    cy.wait('@getListado');
    // Buscamos el botón específico según tu ListaRecetas.jsx
    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    
    cy.wait('@getReceta'); 
    cy.contains('Ingredientes', { matchCase: false }).should('be.visible');
  });

  it('3. Registro de Favoritos: Debería aumentar el contador de muestras', () => {
    cy.wait('@getListado');
    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    
    // Acción de guardar
    cy.contains('Guardar Receta', { matchCase: false }).click();
    
    // Verificamos el estado en la navegación (Tabs)
    cy.contains('Muestras Guardadas (1)', { matchCase: false }).should('be.visible');
  });

  it('4. Persistencia en Tabs: Debería visualizarse en el Banco de Muestras', () => {
    cy.wait('@getListado');
    const primeraRecetaNombre = dataReal.recetas[0].titulo;

    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    cy.contains('Guardar Receta', { matchCase: false }).click();
    
    // Cerramos el modal usando el botón de la esquina que definiste (×)
    cy.get('button').contains('×').click();
    
    // Navegación kinestésica entre pestañas
    cy.contains('Muestras Guardadas', { matchCase: false }).click();
    
    // Verificación final del banco histórico
    cy.contains('Banco De Muestras Guardadas', { matchCase: false }).should('be.visible');
    cy.contains(primeraRecetaNombre, { matchCase: false }).should('be.visible');
  });
});