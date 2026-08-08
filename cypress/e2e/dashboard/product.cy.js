describe('Product Flow', () => {
    beforeEach(() => {
      cy.login();

      // The dashboard reads userProducts from localStorage on load, so clear it
      // before the dashboard mounts to keep each run deterministic.
      localStorage.removeItem('userProducts');
    });

    it('adds a product and sees it on the dashboard', () => {
      const productName = `Cypress Mug ${Date.now()}`;

      cy.addProduct({
        name: productName,
        price: '$12.99',
        category: 'Drinkware'
      });

      cy.url().should('include', '/dashboard');

      // The added product must actually appear in the list, not just redirect.
      cy.get('.products-list').should('contain', productName);
      cy.get('.products-list').should('contain', '$12.99');
    });
  });
