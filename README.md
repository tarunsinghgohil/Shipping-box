# Shipping Box App

This project contains a React + Vite + TypeScript front-end and a minimal Express server (JS) that provides two endpoints:
- `GET /api/boxes` - retrieve saved boxes
- `POST /api/boxes` - save a new box

It meets the requirements: Form view, Table view, Navbar, validations, RGB color, env-based multipliers, responsive layout, local state management and persistence (localStorage + server).

## How to run

1. Install dependencies:
```bash
npm install
```

2. Start both client and server:
```bash
npm run dev
```

- Client will run on the Vite port (default 5173) and API requests are proxied to the server (default 4000).
- You can change multipliers/server port in the `.env` file.

Enjoy!
