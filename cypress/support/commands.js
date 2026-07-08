// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

Cypress.Commands.add('login', () => {
  cy.visit('https://automationpratice.com.br/login');
  cy.get('#user').type('kterto@gmail.com');
  cy.get('#password').type('123456');
  cy.get('#btnLogin').click();
});