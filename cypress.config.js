const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // CAMBIO CLAVE: El uso de **/*.cy.js permite ver todos los archivos en e2e
    specPattern: 'cypress/e2e/**/*.cy.js', 
    supportFile: false, 
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});