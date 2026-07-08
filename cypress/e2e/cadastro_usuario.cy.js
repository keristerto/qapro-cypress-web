/// <reference types="cypress" />
import { faker } from '@faker-js/faker';

const registerPage = require('../support/pages/registerPage');

const ERROR_MESSAGES = {
  nameRequired: 'O campo nome deve ser prenchido',
  emailRequired: 'O campo e-mail deve ser prenchido corretamente',
  passwordRequired: 'O campo senha deve ter pelo menos 6 dígitos',
  success: 'Cadastro realizado!'
};

const buildUserData = (overrides = {}) => ({
  name: faker.person.firstName(),
  email: faker.internet.email(),
  password: faker.string.alphanumeric(10),
  ...overrides
});

describe('cadastro de usuario', () => {
  beforeEach(() => {
    registerPage.visit();
  });

  it('campo nome vazio', () => {
    const user = buildUserData({ name: '' });

    registerPage.fillUserData(user.name, user.email, user.password);
    registerPage.submitRegister();
    registerPage.assertErrorMessage(ERROR_MESSAGES.nameRequired);
  });

  it('campo email vazio', () => {
    const user = buildUserData({ email: '' });

    registerPage.fillUserData(user.name, user.email, user.password);
    registerPage.submitRegister();
    registerPage.assertErrorMessage(ERROR_MESSAGES.emailRequired);
  });

  it('campo senha vazio', () => {
    const user = buildUserData({ password: '' });

    registerPage.fillUserData(user.name, user.email, user.password);
    registerPage.submitRegister();
    registerPage.assertErrorMessage(ERROR_MESSAGES.passwordRequired);
  });

  it('cadastro com sucesso', () => {
    const user = buildUserData();

    registerPage.fillUserData(user.name, user.email, user.password);
    registerPage.submitRegister();
    registerPage.assertSuccessMessage(ERROR_MESSAGES.success);
  });
});