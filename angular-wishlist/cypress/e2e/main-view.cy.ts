describe('ventana principal', () => {
  beforeEach(() => cy.visit('/'));

  it('tiene encabezado correcto y en español por defecto', () => {
    cy.contains('angular-wishlist');
    cy.get('h1 b').should('contain', 'HOLA es');
  });

  it('cambia el encabezado al elegir otro idioma', () => {
    cy.get('select').select('English');
    cy.get('h1 b').should('contain', 'HOLA en');
  });
});