describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get("#user-name").type("standard_user");
    cy.get("[name='password']").type("secret_sauce");

    cy.get("[name='login-button']").click();

  })
})