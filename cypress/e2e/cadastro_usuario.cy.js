/// <reference types="cypress" />

const registerPage = require('../support/pages/registerPage');

describe('cadastro de usuario', () => {
  beforeEach(() => {
    registerPage.visit();
  });

  it('campo nome vazio', () => {
    registerPage.fillUserData('', 'kterto@gmail.com', '123456');
    registerPage.submitRegister();
    registerPage.assertErrorMessage('O campo nome deve ser prenchido');
  });

  it('campo email vazio', () => {
    registerPage.fillUserData('Keris', '', '123456');
    registerPage.submitRegister();
    registerPage.assertErrorMessage('O campo e-mail deve ser prenchido corretamente');
  });

  it('campo senha vazio', () => {
    registerPage.fillUserData('Keris', 'kterto@gmail.com', '');
    registerPage.submitRegister();
    registerPage.assertErrorMessage('O campo senha deve ter pelo menos 6 dígitos');
  });

  it('cadastro com sucesso', () => {
    registerPage.fillUserData('Keris', 'kterto@gmail.com', '123456');
    registerPage.submitRegister();
    registerPage.assertSuccessMessage('Cadastro realizado!');
  });
});