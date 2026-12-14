# Getting Started with Smart Christmas

Hello!

This is smart Christmas. The goal of this project was to create a user interface for a new and innovative secret Santa generator app.

## Connecting a back-end

The structure of the app is pretty simple. Everything runs in the App.jsx file. The components folder contains the UserForm.jsx file that runs the form logic. Since this is a React app, everything runs in a single page application. Back to the logic of the code, UserForm perfoms a switch statement that condionally renders the step of the form. The inputs are all state props located inside the UserForm.jsx. With that said, the "bridge" between this interface and the backend should be at UserForm.jsx and interact with the state props.

# Initializing the App

## Available Scripts

This app is built with [Vite](https://vite.dev/). In the project directory, you can run:

### `npm start` (or `npm run dev`)

Runs the app in development mode at [http://localhost:3000](http://localhost:3000). The page reloads on edits.

### `npm test`

Runs the test suite with [Vitest](https://vitest.dev/) (jsdom + Testing Library).

### `npm run build`

Builds the app for production into the `build` folder, using `/smart-christmas/` as the base path for GitHub Pages.

### `npm run preview`

Serves the production build locally at [http://localhost:4173/smart-christmas/](http://localhost:4173/smart-christmas/).

### `npm run deploy`

Builds the app and publishes the `build` folder to the `gh-pages` branch (https://dacs30.github.io/smart-christmas/).
