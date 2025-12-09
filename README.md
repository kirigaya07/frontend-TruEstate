# TruEstate Frontend

Frontend application for the TruEstate Retail Sales Management System.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your backend API URL (default: `http://localhost:5000/api`)

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

To build for production:
```bash
npm run build
```

The built files will be in the `dist` folder.
