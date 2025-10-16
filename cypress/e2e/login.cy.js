
describe('React Login Page E2E Test', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000'); // update URL if needed
  });

  it('should render login form', () => {
    cy.get('[data-testid="email-input"]').should('be.visible');
    cy.get('[data-testid="password-input"]').should('be.visible');
    cy.get('[data-testid="login-button"]').should('be.visible');
  });

  it('should show error for invalid credentials', () => {
    cy.get('[data-testid="email-input"]').type('wrong@example.com');
    cy.get('[data-testid="password-input"]').type('wrongpassword');
    cy.get('[data-testid="login-button"]').click();
    cy.on('window:alert', (text) => {
      expect(text).to.contains('Invalid credentials');
    });
  });

  it('should login successfully with valid credentials', () => {
    cy.get('[data-testid="email-input"]').type('test@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-button"]').click();
    cy.on('window:alert', (text) => {
      expect(text).to.contains('Login successful!');
    });

    cy.then(() => {
      const token = localStorage.getItem('token');
      expect(token).to.equal('dummy_jwt_token');
    });
  });
});
