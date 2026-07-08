class CheckoutPage {
  visit() {
    cy.visit('/checkout-one');
    return this;
  }

  fillCustomerData({
    firstName = '',
    lastName = '',
    company = '',
    email = '',
    country = '',
    state = '',
    zipCode = '',
    address = '',
    notes = ''
  } = {}) {
    if (firstName) {
      cy.get('.form-control').eq(0).clear().type(firstName);
    }

    if (lastName) {
      cy.get('.form-control').eq(1).clear().type(lastName);
    }

    if (company) {
      cy.get('.form-control').eq(2).clear().type(company);
    }

    if (email) {
      cy.get('.form-control').eq(3).clear().type(email);
    }

    if (country) {
      cy.get('.form-control').eq(4).select(country);
    }

    if (state) {
      cy.get('.form-control').eq(5).select(state);
    }

    if (zipCode) {
      cy.get('.form-control').eq(6).clear().type(zipCode);
    }

    if (address) {
      cy.get('#faddress').clear().type(address);
    }

    if (notes) {
      cy.get('#messages').clear().type(notes);
    }

    return this;
  }

  submitCheckout() {
    cy.get('.checkout-area-bg > .theme-btn-one').click();
    return this;
  }

  placeOrder() {
    cy.get(':nth-child(2) > :nth-child(2) > .theme-btn-one').click();
    return this;
  }

  assertErrorMessage(message, selector = '.errorLabel') {
    cy.get(selector).first().should('be.visible').and('have.text', message);
    return this;
  }

  assertPaymentError(message) {
    cy.get('.payment_method > #errorMessageFirstName')
      .should('be.visible')
      .and('have.text', message);
    return this;
  }

  assertSuccessMessage(message) {
    cy.get('.offer_modal_left').should('be.visible').and('have.text', message);
    return this;
  }
}

module.exports = new CheckoutPage();
