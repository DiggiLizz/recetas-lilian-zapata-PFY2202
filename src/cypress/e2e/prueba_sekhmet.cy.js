describe('Evaluación de Comportamiento - Sistema Sekhmet', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('1. Carga de Interfaz: Debería mostrar el título y la marca Sekhmet', () => {
    cy.get('h1').contains('Sekhmet').should('be.visible');
  });

  it('2. Biopsia de Datos: Debería abrir la ficha técnica al presionar VER FICHA', () => {
    cy.contains('VER FICHA').click();
    cy.contains('Ingredientes').should('be.visible');
  });

  it('3. Registro de Favoritos: Debería aumentar el contador de muestras al guardar', () => {
    cy.contains('VER FICHA').click();
    cy.contains('Guardar Receta').click();
    cy.contains('Muestras Guardadas (1)').should('be.visible');
  });

  it('4. Navegación por Tabs: Debería mostrar la receta en la pestaña de guardados', () => {
    cy.contains('VER FICHA').click();
    cy.contains('Guardar Receta').click();
    // Ajustado para usar el texto del botón de cierre que vimos antes
    cy.contains('Volver Al Explorador').click(); 
    cy.contains('Muestras Guardadas').click();
    cy.contains('Pastel de Choclo').should('be.visible');
  });
});