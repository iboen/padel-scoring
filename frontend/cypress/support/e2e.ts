import '@testing-library/cypress/add-commands';

// Prevent failing the run on unrelated app exceptions
Cypress.on('uncaught:exception', () => {
  return false;
});
