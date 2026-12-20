# Lecturas para Todos

Proyecto desarrollado para la asignatura **Desarrollo Frontend II (PFY2202)** de Duoc UC.

**Estudiante:** Militza Fernández  
**Asignatura:** Desarrollo Frontend II  
**Código:** PFY2202  
**Proyecto:** Sistema de gestión bibliotecaria  
**Año:** 2026

---

## Descripción

**Lecturas para Todos** es una aplicación frontend desarrollada con React para la gestión y consulta de información de una biblioteca.

La aplicación integra diferentes mecanismos de comunicación y administración de datos:

- API REST para consultar préstamos activos.
- GraphQL para consultar el catálogo de libros.
- Redux Toolkit para administrar estado global.
- React Router para navegación.
- Mock Service Worker (MSW) para simular servicios.
- Jest y React Testing Library para pruebas unitarias y de integración.
- Cypress para pruebas End-to-End.

El objetivo es demostrar la integración de tecnologías modernas de desarrollo frontend junto con estrategias de pruebas automatizadas y control de calidad.

---

## Funcionalidades

### Inicio

La página principal presenta el sistema **Lecturas para Todos** y permite acceder a:

- Préstamos.
- Catálogo.
- Información de las tecnologías implementadas.

### Préstamos

La sección de préstamos obtiene la información mediante una **API REST simulada con MSW**.

Para cada préstamo se muestra:

- Nombre del usuario.
- Correo electrónico.
- Libro prestado.
- Autor.
- ISBN.
- Fecha de préstamo.
- Fecha de devolución.

La vista también incorpora:

- Estado de carga.
- Manejo de errores.
- Mensajes informativos.
- Opción de reintentar una solicitud fallida.

### Catálogo

La sección de catálogo utiliza **GraphQL y Apollo Client** para obtener la información de los libros.

Para cada libro se presenta:

- Título.
- Autor.
- ISBN.
- Género.
- Copias totales.
- Copias prestadas.
- Copias disponibles.
- Usuarios asociados a préstamos activos.

### Filtro por género

El catálogo permite filtrar los libros por género.

El género seleccionado se administra mediante **Redux Toolkit**, implementando manejo de estado global en la aplicación.

---

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Redux Toolkit
- Apollo Client
- GraphQL
- Mock Service Worker (MSW)
- Jest
- React Testing Library
- Testing Library User Event
- Cypress
- ESLint
- Git
- GitHub
- GitHub Actions
- GitHub Pages

---

## Arquitectura del proyecto

La aplicación está organizada separando responsabilidades entre componentes, páginas, servicios, estado global y pruebas.

    src/
    |-- components/
    |-- data/
    |-- mocks/
    |-- pages/
    |-- routes/
    |-- services/
    |-- store/
    `-- test/

    cypress/
    |-- e2e/
    `-- support/

### components

Contiene componentes reutilizables de la interfaz, incluyendo:

- Header.
- Tarjetas de libros.
- Tarjetas de préstamos.
- Estado de carga.
- Componente para manejo de errores.

### pages

Contiene las principales vistas de la aplicación:

- Home.
- Préstamos.
- Catálogo.
- Página 404.

### services

Contiene la lógica de comunicación con los servicios utilizados por la aplicación:

- API REST.
- GraphQL.

### store

Contiene la configuración de Redux Toolkit y el estado global utilizado para administrar el género seleccionado en el catálogo.

### mocks

Contiene la configuración de Mock Service Worker y los handlers utilizados para simular las respuestas REST y GraphQL.

### data

Contiene los datos utilizados por los servicios simulados.

### test

Contiene la configuración necesaria para ejecutar las pruebas automatizadas.

---

## Instalación

### 1. Clonar el repositorio

    git clone https://github.com/MiliDuoc/lecturas-para-todos-Militza-Fernandez-PFY2202.git

### 2. Ingresar al proyecto

    cd lecturas-para-todos-Militza-Fernandez-PFY2202

### 3. Instalar dependencias

    npm install

### 4. Ejecutar la aplicación

    npm run dev

---

## Scripts disponibles

### Desarrollo

    npm run dev

Inicia el servidor de desarrollo de Vite.

### ESLint

    npm run lint

Ejecuta el análisis estático del código.

### Pruebas

    npm test -- --runInBand

Ejecuta las pruebas mediante Jest.

### Cobertura

    npm run test:coverage -- --runInBand

Ejecuta las pruebas y genera el informe de cobertura.

### Build

    npm run build

Genera la versión optimizada para producción.

### Cypress

    npm run cypress:run

Ejecuta las pruebas End-to-End.

---

## Pruebas unitarias y de integración

Las pruebas fueron desarrolladas utilizando:

- Jest.
- React Testing Library.
- Testing Library User Event.
- Mock Service Worker.

Se probaron:

- Componentes.
- Páginas.
- Servicios REST.
- Servicios GraphQL.
- Redux.
- Estados de carga.
- Manejo de errores.
- Reintento de solicitudes.
- Interacciones del usuario.
- Filtrado del catálogo.

### Resultado final de Jest

**Test Suites:** 14 aprobadas de 14.  
**Tests:** 19 aprobados de 19.  
**Tests fallidos:** 0.

---

## Cobertura de pruebas

El proyecto genera cobertura mediante Jest.

| Métrica | Resultado |
|---|---:|
| Statements | **92.70%** |
| Branches | **68.57%** |
| Functions | **100%** |
| Lines | **92.63%** |

El proyecto tiene configurado un umbral mínimo del **70% para Statements, Functions y Lines**.

Los tres indicadores exigidos superan ampliamente el mínimo establecido.

---

## Pruebas End-to-End

Las pruebas E2E fueron implementadas mediante **Cypress**.

Se desarrollaron cuatro escenarios:

1. Visualización de la página de inicio y navegación hacia Préstamos.
2. Carga de los préstamos mediante REST.
3. Carga del catálogo mediante GraphQL y filtrado por género.
4. Navegación entre Catálogo, Préstamos e Inicio.

### Resultado final de Cypress

**Tests:** 4.  
**Passing:** 4.  
**Failing:** 0.  
**Pending:** 0.  
**Skipped:** 0.

---

## Calidad de código

El proyecto utiliza **ESLint** para realizar análisis estático del código.

El comando utilizado es:

    npm run lint

### Resultado final

**0 errores de ESLint.**

---

## Build de producción

La aplicación genera correctamente una versión optimizada para producción mediante:

    npm run build

El resultado se almacena en:

    dist/

El build final fue generado correctamente con Vite.

---

## Manejo de servicios

### REST

La información de préstamos es obtenida mediante una solicitud REST.

La aplicación contempla:

- Respuesta correcta.
- Estado de carga.
- Errores HTTP.
- Reintento de solicitudes.

### GraphQL

El catálogo utiliza Apollo Client y GraphQL.

La consulta permite obtener libros según el género seleccionado.

### Mock Service Worker

MSW permite interceptar las solicitudes realizadas por la aplicación y entregar respuestas simuladas tanto para REST como para GraphQL.

También es utilizado durante las pruebas de integración.

---

## Manejo de estado

Redux Toolkit administra el estado global relacionado con el catálogo.

El estado permite almacenar y modificar el género seleccionado, provocando la actualización de la consulta y de los libros presentados al usuario.

---

## Navegación

La aplicación utiliza React Router.

Las principales rutas corresponden a:

- Inicio.
- Préstamos.
- Catálogo.
- Página no encontrada.

Se utiliza navegación basada en hash para mantener compatibilidad con la publicación mediante GitHub Pages.

---

## GitHub Pages

El proyecto está preparado para publicación mediante **GitHub Pages** utilizando **GitHub Actions**.

Repositorio:

https://github.com/MiliDuoc/lecturas-para-todos-Militza-Fernandez-PFY2202

Aplicación:

https://miliduoc.github.io/lecturas-para-todos-Militza-Fernandez-PFY2202/

---

## Resultados finales

| Validación | Resultado |
|---|---:|
| ESLint | **0 errores** |
| Jest | **19/19** |
| Test Suites | **14/14** |
| Statements | **92.70%** |
| Functions | **100%** |
| Lines | **92.63%** |
| Cypress E2E | **4/4** |
| Build | **Correcto** |

---

## Autor

**Militza Fernández**  
Duoc UC  
Desarrollo Frontend II  
PFY2202  
2026