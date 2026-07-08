/// <reference types="cypress" />
import { faker } from '@faker-js/faker';

const checkoutPage = require('../support/pages/checkoutPage');

const ERROR_MESSAGES = {
  firstNameRequired: 'O campo First Name deve ser prenchido',
  lastNameRequired: 'O campo Last Name deve ser prenchido',
  companyRequired: 'O campo Company deve ser prenchido',
  emailRequired: 'O campo E-mail deve ser prenchido ou é inválido',
  countryRequired: 'O campo Country deve ser prenchido',
  cityRequired: 'O campo City deve ser prenchido',
  zipCodeRequired: 'O campo Zip Code deve ser prenchido',
  addressRequired: 'O campo Address deve ser prenchido',
  notesRequired: 'O campo Additional Notes deve ser prenchido',
  paymentRequired: 'Preencha os dados de pagamento!',
  success: 'Order success!Congrats! Your order was created with sucess!'
};

const buildCheckoutData = (overrides = {}) => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  company: faker.company.name(),
  email: faker.internet.email(),
  country: 'usa',
  state: 'Aland Islands',
  zipCode: faker.string.numeric(6),
  address: faker.location.streetAddress(),
  notes: faker.lorem.words(3),
  ...overrides
});

describe('check_out', () => {
  beforeEach(() => {
    cy.login();
    checkoutPage.visit();
  });

  it('campo first name vazio', () => {
    const data = buildCheckoutData({ firstName: '' });

    checkoutPage.fillCustomerData(data);
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage(ERROR_MESSAGES.firstNameRequired, '#errorMessageFirstName');
  });

  it('campo last name vazio', () => {
    const data = buildCheckoutData({ lastName: '' });

    checkoutPage.fillCustomerData(data);
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage(ERROR_MESSAGES.lastNameRequired, ':nth-child(2) > .form-group > #errorMessageFirstName');
  });

  it('campo empresa vazio', () => {
    const data = buildCheckoutData({ company: '' });

    checkoutPage.fillCustomerData(data);
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage(ERROR_MESSAGES.companyRequired);
  });

  it('campo email vazio', () => {
    const data = buildCheckoutData({ email: '' });

    checkoutPage.fillCustomerData(data);
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage(ERROR_MESSAGES.emailRequired);
  });

  it('campo country vazio', () => {
    const data = buildCheckoutData({ country: '' });

    checkoutPage.fillCustomerData(data);
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage(ERROR_MESSAGES.countryRequired);
  });

  it('campo state/city vazio', () => {
    const data = buildCheckoutData({ state: '' });

    checkoutPage.fillCustomerData(data);
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage(ERROR_MESSAGES.cityRequired);
  });

  it('campo zip code vazio', () => {
    const data = buildCheckoutData({ zipCode: '' });

    checkoutPage.fillCustomerData(data);
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage(ERROR_MESSAGES.zipCodeRequired);
  });

  it('campo Address vazio', () => {
    const data = buildCheckoutData({ address: '' });

    checkoutPage.fillCustomerData(data);
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage(ERROR_MESSAGES.addressRequired);
  });

  it('campo notes vazio', () => {
    const data = buildCheckoutData({ notes: '' });

    checkoutPage.fillCustomerData(data);
    checkoutPage.submitCheckout();
    checkoutPage.assertErrorMessage(ERROR_MESSAGES.notesRequired);
  });

  it('Deve exibir uma mensagem ao clicar em Place order sem preencher os dados de pagamento', () => {
    checkoutPage.placeOrder();
    checkoutPage.assertPaymentError(ERROR_MESSAGES.paymentRequired);
  });

  it('Finalizar compra', () => {
    const data = buildCheckoutData();

    checkoutPage.fillCustomerData(data);

    checkoutPage.submitCheckout();
    checkoutPage.placeOrder();
    checkoutPage.assertSuccessMessage(ERROR_MESSAGES.success);
  });
});
