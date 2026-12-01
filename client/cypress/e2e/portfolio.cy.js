describe('MyPortfolio E2E Flow', () => {
  it('navigates across Home, Projects, Education, and Contact pages', () => {
    cy.visit('/');
    cy.contains(/projects/i).click();
    cy.url().should('include', '/projects');

    cy.contains(/education/i).click();
    cy.url().should('include', '/education');

    cy.contains(/contact/i).click();
    cy.url().should('include', '/contact');
    cy.get('form').should('exist');
  });
});
