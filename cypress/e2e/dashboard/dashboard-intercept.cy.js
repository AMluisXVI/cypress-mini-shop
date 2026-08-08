describe('Dashboard with Network Interception', () => {
    it('spies on the products API request', () => {
      // Spy (no stub): the request fires and passes through to the network.
      cy.intercept('GET', '/api/products').as('getProducts');

      cy.login();

      cy.visit('/dashboard');

      // Prove the request actually fired and received a response.
      cy.wait('@getProducts').then((interception) => {
        expect(interception.response).to.exist;
      });

      // The page still renders real products via the fallback path.
      cy.get('.products-list').should('contain', 'Coffee Beans');
    });

    it('renders stubbed products instead of real data', () => {
      // Stub: the API response is replaced with fixture data, proving the UI
      // is driven by whatever the intercept returns.
      cy.intercept('GET', '/api/products', { fixture: 'products.json' }).as('getProducts');

      cy.login();
      cy.visit('/dashboard');

      cy.wait('@getProducts');

      // Stubbed data appears...
      cy.get('.products-list').should('contain', 'Stubbed Headphones');

      // ...and real mock data does not.
      cy.get('.products-list').should('not.contain', 'Coffee Beans');
    });
  });
