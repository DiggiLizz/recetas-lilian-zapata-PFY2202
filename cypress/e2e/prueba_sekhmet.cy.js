// pruebas 

import dataReal from '../../src/data/recetas.json'; 

describe('Evaluación de Comportamiento - Sistema Sekhmet', () => {
  
  beforeEach(() => {
    // evitamos que colapse la receta por errores menores externos
    Cypress.on('uncaught:exception', () => false);

    // 1. interceptor de listado: sintoniza la señal de los suministros base
    cy.intercept('GET', '**/api/listado*', (req) => {
      req.reply({
        statusCode: 200,
        body: dataReal.recetas   //minyeccion de los datos
      });
    }).as('getListado');

    // 2. interceptor de detalle (graphql): realiza la biopsia profunda de la receta
    cy.intercept('POST', '**/api/graphql*', (req) => {
      const { id } = req.body.variables || {};
      // busqueda del id espeficico en las recetas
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

    // 3. visita: ingresamos al pabellon (localhost) con los monitores ya encendidos
    cy.visit('http://localhost:3000');
  });

  // --- test ---

  it('1. Carga de Interfaz: Debería mostrar el título y las tarjetas reales', () => {
    // verificacion que el nombre de la clinica sekhmet este visible
    cy.get('h1').contains('Sekhmet', { matchCase: false }).should('be.visible');
    // confirmacion que hay al menos una muestra (tarjeta) en el mostrador
    cy.get('[data-testid="receta-card"]').should('have.length.at.least', 1);
  });

  it('2. Biopsia de Datos: Debería abrir la ficha técnica con ingredientes', () => {
    // seleccionar la primera muestra para examen
    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    // esperamos que el monitor graphql termine de procesar la biopsia
    cy.wait('@getReceta'); 
    // validacion que los ingredientes (tejido interno) sean visibles
    cy.contains('Ingredientes', { matchCase: false }).should('be.visible');
  });

  it('3. Registro de Favoritos: Debería aumentar el contador de muestras', () => {
    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    // inocular la receta en el registro de guardados
    cy.contains('Guardar Receta', { matchCase: false }).click();
    // el contador debe reflejar el ingreso de la nueva cepa 
    cy.contains('Muestras Guardadas (1)', { matchCase: false }).should('be.visible');
  });

  it('4. Persistencia en Tabs: Debería visualizarse en el Banco de Muestras', () => {
    const primeraRecetaNombre = dataReal.recetas[0].titulo;

    cy.contains('Ver Ficha', { matchCase: false }).first().click();
    cy.wait('@getReceta');
    cy.contains('Guardar Receta', { matchCase: false }).click();
    
    // cerrar la ficha tecnica usando el instrumento quirurgico (x)
    cy.get('button').contains('×').click();
    
    // se traslada a la unidad de archivos (pestaña guardados)
    cy.contains('Muestras Guardadas', { matchCase: false }).click();
    
    // confirmacion que el banco historico este abierto y la muestra este preservada
    cy.contains('Banco De Muestras Guardadas', { matchCase: false }).should('be.visible');
    cy.contains(primeraRecetaNombre, { matchCase: false }).should('be.visible');
  });
});