describe('Evaluación de Comportamiento - Sistema Sekhmet', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('1. Carga de Interfaz: Debería mostrar el título y la marca Sekhmet', () => {
    cy.get('h1').contains('Sekhmet', { matchCase: false }).should('be.visible');
  });

  it('2. Biopsia de Datos: Debería abrir la ficha técnica al presionar VER FICHA', () => {
    // Usamos matchCase: false para asegurar que encuentre el botón
    cy.contains('VER FICHA', { matchCase: false }).click();
    cy.contains('Ingredientes', { matchCase: false }).should('be.visible');
  });

  it('3. Registro de Favoritos: Debería aumentar el contador de muestras al guardar', () => {
    cy.contains('VER FICHA', { matchCase: false }).click();
    cy.contains('Guardar Receta', { matchCase: false }).click();
    cy.contains('Muestras Guardadas', { matchCase: false }).should('contain', '1');
  });

  it('4. Navegación por Tabs: Debería mostrar la receta en la pestaña de guardados', () => {
    cy.contains('VER FICHA', { matchCase: false }).click();
    cy.contains('Guardar Receta', { matchCase: false }).click();
    // Intentamos cerrar con un texto más genérico si el anterior falló
    cy.get('button').contains('Volver', { matchCase: false }).click(); 
    cy.contains('Muestras Guardadas', { matchCase: false }).click();
    cy.contains('Pastel de Choclo', { matchCase: false }).should('be.visible');
  });
});