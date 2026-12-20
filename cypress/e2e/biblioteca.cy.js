describe("Lecturas para Todos - Pruebas E2E", () => {
  beforeEach(() => {
    cy.visit("/")
  })

  it("muestra el inicio y navega a préstamos", () => {
    cy.contains("Lecturas para Todos").should("be.visible")
    cy.contains("Préstamos").click()

    cy.url().should("include", "#/prestamos")
    cy.contains("Usuarios y libros prestados").should("be.visible")
  })

  it("carga los préstamos desde REST", () => {
    cy.contains("Préstamos").click()

    cy.url().should("include", "#/prestamos")
    cy.contains("Camila Rojas").should("be.visible")
    cy.contains("Diego Morales").should("be.visible")
    cy.contains("Fernanda Soto").should("be.visible")
    cy.contains("Cien años de soledad").should("be.visible")
  })

  it("carga el catálogo GraphQL y filtra por género", () => {
    cy.contains("Catálogo").click()

    cy.url().should("include", "#/catalogo")
    cy.contains("Catálogo de libros").should("be.visible")
    cy.contains("Cien años de soledad").should("be.visible")

    cy.get("#genero").select("Fantasía")

    cy.contains("El Hobbit").should("be.visible")
    cy.contains("Harry Potter y la piedra filosofal").should("be.visible")
    cy.contains("1984").should("not.exist")
  })

  it("navega entre catálogo, préstamos e inicio", () => {
    cy.contains("Catálogo").click()
    cy.url().should("include", "#/catalogo")

    cy.contains("Préstamos").click()
    cy.url().should("include", "#/prestamos")

    cy.contains("Inicio").click()
    cy.url().should("match", /#\/$/)

    cy.contains("Explorar catálogo").should("be.visible")
  })
})