/// <reference types="cypress" />

const loginPage = require('../support/pages/loginPage');

describe('Login', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('Login com email e senha vazios', () => {
    loginPage.submitLogin();
    loginPage.assertErrorMessage('E-mail inválido.');
  });

  it('Login com sucesso', () => {
    loginPage.fillCredentials('kterto@gmail.com', '123456');
    loginPage.submitLogin();
    loginPage.assertSuccessMessage('Login realizado');
  });

  it('Login com email inválido', () => {
    loginPage.submitLogin();
    loginPage.assertErrorMessage('E-mail inválido.');
  });

  it('Login com senha inválido', () => {
    loginPage.fillCredentials('kterto@gmail.com');
    loginPage.submitLogin();
    loginPage.assertErrorMessage('Senha inválida.');
  });
});