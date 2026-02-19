# People Manager – Angular 7/8 SPA

A small Single Page Application built with **Angular 8** to manage a list of people. It includes three main views: **list all people**, **edit a person**, and **delete a person**, using REST API calls via Angular `HttpClient`.

## Features

- **List all people** – Table view with all people from the API, with Edit and Delete actions.
- **Edit a person** – Form to update name, email, phone, and website; saves via PUT request.
- **Delete a person** – Confirmation view showing person details; confirms deletion via DELETE request.

## REST API

The app uses the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API by default (fake REST API for testing):

| Action   | Method | URL |
|----------|--------|-----|
| List all | GET    | `https://jsonplaceholder.typicode.com/users` |
| Get one  | GET    | `https://jsonplaceholder.typicode.com/users/:id` |
| Update   | PUT    | `https://jsonplaceholder.typicode.com/users/:id` |
| Delete   | DELETE | `https://jsonplaceholder.typicode.com/users/:id` |

To use your own API, set the base URL in:

- `src/environments/environment.ts` (development)
- `src/environments/environment.prod.ts` (production)

Update the `apiBaseUrl` and ensure your API exposes the same endpoints (e.g. `/users` for list and CRUD by `id`). You can change the path in `src/app/services/person.service.ts` (e.g. from `/users` to `/people`).

## Prerequisites

- **Node.js** 10.x, 12.x (recommended for Angular 8), or 16+ with legacy OpenSSL (see below)
- **npm** 6.x

If you use **Node.js 17+**, the app uses the OpenSSL legacy provider in `npm start` and `npm run build` to avoid crypto errors. On Windows you can also run: `set NODE_OPTIONS=--openssl-legacy-provider` before `ng serve` or `ng build`.

## Setup and run

```bash
# Install dependencies
npm install

# Start development server (http://localhost:4200)
npm start
```

Then open **http://localhost:4200** in your browser.

## Build

```bash
npm run build
```

Output is in `dist/people-manager/`. For production build with AOT:

```bash
ng build --configuration production
```

## Project structure

```
src/
├── app/
│   ├── app.module.ts          # App module (HttpClient, Forms, Router)
│   ├── app-routing.module.ts  # Routes: /people, /people/edit/:id, /people/delete/:id
│   ├── app.component.*        # Root component with header and <router-outlet>
│   ├── models/
│   │   └── person.model.ts    # Person interface
│   ├── services/
│   │   └── person.service.ts  # HttpClient GET, PUT, DELETE
│   └── people/
│       ├── people-list/       # List view
│       ├── people-edit/       # Edit view
│       └── people-delete/     # Delete confirmation view
├── environments/              # apiBaseUrl config
├── index.html
├── main.ts
├── polyfills.ts
└── styles.css
```

## References

- [Angular Router – Single Page Applications](https://dev.to/codev206/how-to-set-up-routing-in-angular-to-create-single-page-applications-4ch2)
- [Angular HttpClient GET, POST, PUT, DELETE](https://www.javaguides.net/2020/01/angular-9-httpclient-get-post-put-and-delete-request-example.html)
- [Getting started with Angular CLI](https://www.digitalocean.com/community/tutorials/getting-started-with-angular-using-the-angular-cli)
- [Angular Tutorial](https://angular.io/tutorial)
