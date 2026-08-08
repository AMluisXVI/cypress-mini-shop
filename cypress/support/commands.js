// Credentials are read from Cypress.env() (set in cypress.config.js under
// e2e.env) so the same command works across environments without hardcoding.

Cypress.Commands.add('login', () => {
    cy.visit('/login');
    cy.get('#email').type(Cypress.env('testEmail'));
    cy.get('#password').type(Cypress.env('testPassword'));
    cy.get('button[type="submit"]').click();
  });

  Cypress.Commands.add('addProduct', (product) => {
    cy.visit('/add-product');
    cy.get('#name').type(product.name);
    cy.get('#price').type(product.price);
    cy.get('#category').type(product.category);
    cy.get('button[type="submit"]').click();
  });