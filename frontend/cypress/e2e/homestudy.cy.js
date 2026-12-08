/* global describe, it, cy */
describe('HomeStudy End-to-End Tests', () => {
  const testEmail = `cypress${Date.now()}@example.com`
  const testPassword = 'TestPassword123!'

  it('should display the landing page', () => {
    cy.visit('/', { waitUntil: 'domcontentloaded' })
    cy.contains('HomeStudy').should('be.visible')
  })
  it('should allow a student to register', () => {
    cy.visit('/register')
    cy.get('#name').type('Cypress Student')
    cy.get('#email').type(testEmail)
    cy.get('#password').type(testPassword)
    cy.contains('button', 'Create Account').click()
    cy.url().should('include', '/dashboard')
  })
  it('should allow a student to sign out and sign back in', () => {
    cy.visit('/login')
    cy.get('#email').type(testEmail)
    cy.get('#password').type(testPassword)
    cy.contains('button', 'Sign In').click()
    cy.url().should('include', '/dashboard')
  })
})