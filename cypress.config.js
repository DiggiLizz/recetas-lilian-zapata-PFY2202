const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Esto obliga a Cypress a ignorar cualquier carpeta de ejemplo
    specPattern: 'cypress/e2e/prueba_sekhmet.cy.js', 
    supportFile: false, // Desactivamos esto momentáneamente para evitar conflictos
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});