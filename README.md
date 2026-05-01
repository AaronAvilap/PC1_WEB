# Plan to Eat Recipe Book

Plan to Eat Recipe Book is a Vue 3.5 web application that promotes recipe planning by displaying recipes from the Sample APIs recipes endpoint.

## Features

- Displays a top toolbar with the Plan to Eat logo from Logo.dev and the application title.
- Provides English and Spanish interface language selection with Vue I18n.
- Retrieves recipes with Axios from `https://api.sampleapis.com/recipes/recipes`.
- Shows the Recipe Book view with two PrimeVue cards per row on desktop.
- Presents each recipe photo, title, cuisine, human-friendly details, nutrition data, external recipe link, and PrimeVue tags.
- Includes a footer with copyright and developer information.

## Technology Stack

- Vue 3.5 with Composition API
- Vite
- PrimeVue with `@primeuix/themes` Material preset
- PrimeFlex
- PrimeIcons
- Axios
- Vue I18n

## Architecture

The project follows a domain-driven, layered, and component-based organization:

```text
src/
  recipes/
    application/       # reactive store and use-case orchestration
    domain/model/      # Recipe entity
    infrastructure/    # Axios gateway and assembler
    presentation/      # Recipe Book and Recipe Card components
  shared/
    infrastructure/    # Logo.dev API helper
    presentation/      # layout, language switcher, footer
  locales/             # English and Spanish dictionaries
```

The code applies Request/Response, Resource, and Assembler patterns so API resources are mapped into domain entities without leaking provider naming into the domain layer.

## Environment Variables

The project includes development and production environment files with:

```bash
VITE_RECIPES_API_URL="https://api.sampleapis.com"
VITE_RECIPES_ENDPOINT_PATH="/recipes/recipes"
VITE_LOGO_API_URL="https://img.logo.dev"
VITE_LOGO_PUBLISHABLE_API_KEY="pk_TpJWaAUSRPiAROFr5Dd-nw"
```

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Available Scripts

- `npm run dev`: starts the development server.
- `npm run build`: creates a production build in `dist/`.
- `npm run preview`: serves the production build locally.

## Author

- Aarón Alexander Avila Palacios
- Student code: U201823654
- NRC: 10215

## Attribution

- [Plan to Eat](https://www.plantoeat.com/)
- [Sample APIs Recipes](https://sampleapis.com/api-list/recipes)
- [Logo.dev Logo API](https://logo.dev)
