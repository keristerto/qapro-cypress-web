class LoginPage {
  visit() {
    cy.visit('/login');
    return this;
  }

  fillCredentials(email = '', password = '') {
    if (email) {
      cy.get('#user').clear().type(email);
    }

    if (password) {
      cy.get('#password').clear().type(password);
    }

    return this;
  }

  submitLogin() {
    cy.get('#btnLogin').click();
    return this;
  }

  assertErrorMessage(message) {
    cy.get('.invalid_input').should('be.visible').and('have.text', message);
    return this;
  }

  assertSuccessMessage(message) {
    cy.get('#swal2-title').should('be.visible').and('have.text', message);
    return this;
  }
}

module.exports = new LoginPage();
