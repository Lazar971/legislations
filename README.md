# Legislations search app

Web app for searching legislations and bills

It consists of two pages:

- Search page - searching through all legislations and showing paginated results
- Favorites page - shows legislations marked as favorite

## Running the project

To run the project, first we need to install all dependencies:

```shell
npm install
```

When the dependencies are install we can run the project using

```shell
npm run dev
```

## Project structure

Project is divided in the following sections

- Pages
- Context
- Components
- Hooks
- Types
- Utils

### Pages section

Inside pages section, we have defined all top level components for each page.

### Context

Inside this section have defined all contexts used in our application as well as

- Custom hooks for accessing context
- Custom provider component

### Components

Here, we have defined all other components that are used in our application.
Additionally, we have separated components into subsections such as table, modal, layout,...

### Hooks

Inside this section, we have defined hooks used in application.
Hooks are divided based on entity they are working with

### Types

Type definitions used in app.

### Utils

Common utilities such as functions and constants used throughout the app.
