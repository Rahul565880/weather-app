## Cirrus Weather HQ

SaaS-style glassmorphic console on top of the Weatherstack API, built with React and Vite.

### Setup

1. Install dependencies:

```bash
npm install
```

2. Configure your Weatherstack key (optional, a default key has been wired for local testing):

Create a `.env.local` file in the project root:

```bash
VITE_WEATHERSTACK_API_KEY=f068eb8825d23a97e364384eb7948b49
```

3. Run the dev server:

```bash
npm run dev
```

### Features

- Current, forecast, historical, marine and location (autocomplete) endpoints exposed as a left-hand data suite.
- Glassmorphic, production-style layout with search, temperature band filtering and JSON inspector.
- Single API utility wrapping Weatherstack so you can adjust query parameters or endpoints in one place.

