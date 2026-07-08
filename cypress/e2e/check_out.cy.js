/// <reference types="cypress" />

const checkoutPage = require('../support/pages/checkoutPage');

describe('check_out', () => {
  beforeEach(() => {
    cy.login();
    checkoutPage.visit();
  });

  it('campo first name vazio', () => {
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage('O campo First Name deve ser prenchido', '#errorMessageFirstName');
  });

  it('campo last name vazio', () => {
    checkoutPage.fillCustomerData({ firstName: 'keris' });
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage('O campo Last Name deve ser prenchido', ':nth-child(2) > .form-group > #errorMessageFirstName');
  });

  it('campo empresa vazio', () => {
    checkoutPage.fillCustomerData({ firstName: 'keris', lastName: 'Terto' });
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage('O campo Company deve ser prenchido');
  });

  it('campo email vazio', () => {
    checkoutPage.fillCustomerData({ firstName: 'keris', lastName: 'Terto', company: 'mtp' });
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage('O campo E-mail deve ser prenchido ou é inválido');
  });

  it('campo country vazio', () => {
    checkoutPage.fillCustomerData({ firstName: 'keris', lastName: 'Terto', company: 'mtp', email: 'kterto@gmail.com' });
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage('O campo Country deve ser prenchido');
  });

  it('campo state/city vazio', () => {
    checkoutPage.fillCustomerData({ firstName: 'keris', lastName: 'Terto', company: 'mtp', email: 'kterto@gmail.com', country: 'usa' });
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage('O campo City deve ser prenchido');
  });

  it('campo zip code vazio', () => {
    checkoutPage.fillCustomerData({ firstName: 'keris', lastName: 'Terto', company: 'mtp', email: 'kterto@gmail.com', country: 'usa', state: 'Aland Islands' });
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage('O campo Zip Code deve ser prenchido');
  });

  it('campo Address vazio', () => {
    checkoutPage.fillCustomerData({ firstName: 'keris', lastName: 'Terto', company: 'mtp', email: 'kterto@gmail.com', country: 'usa', state: 'Aland Islands', zipCode: '123456' });
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage('O campo Address deve ser prenchido');
  });

  it('campo notes vazio', () => {
    checkoutPage.fillCustomerData({ firstName: 'keris', lastName: 'Terto', company: 'mtp', email: 'kterto@gmail.com', country: 'usa', state: 'Aland Islands', zipCode: '123456', address: 'Calle A' });
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage('O campo Additional Notes deve ser prenchido');
  });

  it('Deve exibir uma mensagem ao clicar em Place order sem preencher os dados de pagamento', () => {
    checkoutPage.placeOrder();
    checkoutPage.assertPaymentError('Preencha os dados de pagamento!');
  });

  it('Finalizar compra', () => {
    checkoutPage.fillCustomerData({
      firstName: 'keris',
      lastName: 'Terto',
      company: 'mtp',
      email: 'kterto@gmail.com',
      country: 'usa',
      state: 'Aland Islands',
      zipCode: '123456',
      address: 'Calle A',
      notes: 'Cadastro'
    });

    checkoutPage.submitCheckout();
    checkoutPage.placeOrder();
    checkoutPage.assertSuccessMessage('Order success!Congrats! Your order was created with sucess!');
  });
});
