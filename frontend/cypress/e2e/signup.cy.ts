describe('Signup Flow', () => {
  it('successful signup redirects to profile', () => {
    cy.intercept('POST', '**/auth/signup', {
      statusCode: 201,
      body: {
        token: 'fake-token',
        user: { id: 1, name: 'Jane', email: 'jane@example.com' },
      },
    }).as('signup');

    cy.visit('/signup');
    cy.findByLabelText(/name/i).type('Jane');
    cy.findByLabelText(/email/i).type('jane@example.com');
    cy.findByLabelText('Password').type('Str0ng!Pass');
    cy.findByLabelText('Confirm Password').type('Str0ng!Pass');
    cy.findByRole('button', { name: /create account/i }).click();
    cy.wait('@signup');
    // Wait for navigation to complete and verify we're on /profile route
    cy.url().should('include', '/profile');
    cy.contains(/player profile/i).should('be.visible');
  });

  it('duplicate email shows error', () => {
    cy.intercept('POST', '**/auth/signup', {
      statusCode: 409,
      body: { error: 'DUPLICATE_EMAIL', message: 'An account with that email already exists' },
    }).as('signup-dup');

    cy.visit('/signup');
    cy.findByLabelText(/name/i).type('Jane');
    cy.findByLabelText(/email/i).type('jane@example.com');
    cy.findByLabelText('Password').type('Str0ng!Pass');
    cy.findByLabelText('Confirm Password').type('Str0ng!Pass');
    cy.findByRole('button', { name: /create account/i }).click();
    cy.wait('@signup-dup');
    cy.contains(/already exists/i).should('be.visible');
  });
});
