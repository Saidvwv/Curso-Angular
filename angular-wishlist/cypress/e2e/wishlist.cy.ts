describe('lista de destinos', () => {
  beforeEach(() => cy.visit('/home'));

  it('valida el nombre del formulario', () => {
    cy.contains('Nombre requerido!').should('be.visible');

    cy.get('#nombre').type('ab');
    cy.contains('Nombre debe tener al menos 3 caracteres').should('be.visible');

    cy.get('#nombre').type('c');
    cy.get('.alert-danger').should('not.exist');
  });

  it('agrega un destino y lo marca como preferido', () => {
    cy.get('#nombre').type('Paris');
    cy.get('#imagenUrl').type('paris.jpg');
    cy.contains('button', 'Guardar!').click();

    cy.get('app-destino-viaje h3').should('contain', 'Paris');
    cy.contains('- PREFERIDO -').should('be.visible');
    cy.contains('li', 'Se ha elegido a Paris').should('exist');
  });

  it('permite votar un destino', () => {
    cy.get('#nombre').type('Barcelona');
    cy.get('#imagenUrl').type('barcelona.jpg');
    cy.contains('button', 'Guardar!').click();

    cy.contains('Votos: 0').should('exist');
    cy.contains('.material-icons', 'thumb_up').click();
    cy.contains('Votos: 1').should('exist');
    cy.contains('.material-icons', 'thumb_down').click();
    cy.contains('Votos: 0').should('exist');
  });

  it('sugiere ciudades desde el servidor mientras se escribe', () => {
    cy.get('#nombre').type('Bar');
    cy.contains('li', 'Barcelona').should('be.visible');
    cy.contains('li', 'Barranquilla').should('be.visible');
  });
});