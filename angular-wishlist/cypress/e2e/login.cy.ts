describe('login y rutas protegidas', () => {
  it('rechaza credenciales incorrectas', () => {
    cy.visit('/login');
    cy.get('#username').type('otro');
    cy.get('#password').type('mal');
    cy.contains('button', 'Entrar!').click();
    cy.contains('Login incorrecto.').should('be.visible');
  });

  it('permite entrar y salir con user / password', () => {
    cy.visit('/login');
    cy.get('#username').type('user');
    cy.get('#password').type('password');
    cy.contains('button', 'Entrar!').click();
    cy.contains('button', 'Salir!').should('be.visible').click();
    cy.contains('button', 'Entrar!').should('be.visible');
  });

  it('solo muestra /protected si el usuario está logueado', () => {
    cy.visit('/protected');
    cy.contains('protected works!').should('not.exist');

    cy.visit('/login');
    cy.get('#username').type('user');
    cy.get('#password').type('password');
    cy.contains('button', 'Entrar!').click();

    cy.visit('/protected');
    cy.contains('protected works!').should('be.visible');
  });
});