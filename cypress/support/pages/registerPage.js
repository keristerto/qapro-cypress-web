class RegisterPage {
  visit() {
    cy.visit('/register');
    return this;
  }

  fillUserData(name = '', email = '', password = '') {
    if (name) {
      cy.get('#user').clear().type(name);
    }

    if (email) {
      cy.get('#email').clear().type(email);
    }

    if (password) {
      cy.get('#password').clear().type(password);
    }

    return this;
  }

  submitRegister() {
    cy.get('#btnRegister').click();
    return this;
  }

  assertErrorMessage(message) {
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', message);
    return this;
  }

  assertSuccessMessage(message) {
    cy.get('#swal2-title').should('be.visible').and('have.text', message);
    return this;
  }
}

module.exports = new RegisterPage();
