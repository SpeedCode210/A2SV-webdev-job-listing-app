const notBookmarkIcon = `<svg class="w-7 h-7" version="1.1" viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg"><path d="m262.69 1135.7c-6.0234 0-12.109-1.0664-17.965-3.3008-19.586-7.4648-32.531-26.242-32.531-47.207v-978.97c0-27.887 22.621-50.508 50.508-50.508h696.59c27.887 0 50.508 22.621 50.508 50.508v978.97c0 20.93-12.898 39.684-32.449 47.16-19.559 7.5117-41.676 2.1484-55.645-13.43l-311.9-347.42-309.38 347.29c-9.7695 10.969-23.594 16.91-37.73 16.91zm346.97-490.49c14.34 0 28.008 6.0977 37.586 16.766l261.54 291.35v-796.6h-595.57v795.84l258.74-290.44c9.5508-10.727 23.242-16.883 37.609-16.906 0.039062-0.011719 0.0625-0.011719 0.097656-0.011719z"></path></svg>`;

describe('template spec', () => {
  it('passes', () => {
    // Login
    cy.visit('http://localhost:3000/');
    cy.get("#signin-btn").click();
    cy.url().should('include', '/sign-in');
    cy.get('input[name=email]').type(Cypress.env('TEST_EMAIL'));
    cy.get('input[name=password]').type(Cypress.env('TEST_PASSWORD'));
    cy.get('input[type=submit]').click();
    // Offer Page
    cy.url().should('equal', 'http://localhost:3000/');
    cy.get('h3').first().click();
    cy.url().should('contain', '/offer/');
    cy.contains('Back').click();
    cy.url().should('equal', 'http://localhost:3000/');

    // Bookmarks filtering
    cy.get('select').select('bookmarks');

    cy.get('section').each($card => {
      cy.wrap($card).find('button').invoke('html').should((html) => {
        expect(html).to.not.contain(notBookmarkIcon);
      });
    });

    cy.get('select').select('all');

    // Bookmark toggle
    for (let i = 0; i < 2; i++) {
      cy.get('section').first().find('button').then($button => {
        const lastIcon = $button.html();
        cy.get('section').first().find('button').click();
        cy.get('section').first().find('button').should($button => {
          expect($button.html()).not.to.equal(lastIcon);
        });
      });
    }


  })
})