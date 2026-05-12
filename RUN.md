# The Panchayath - Run Guide

## Overview

This project has two parts:

- a React + Vite frontend
- an Express backend API

Both must be running for the app to work correctly.

The current app has:

- a public complaint tracking interface for citizens
- a shared complaint filing page
- an admin-only **Panchayath Control Room** for special logins such as:
  - President
  - Vice-President
  - Security
  - Panchayath Member

## Project Location

Open your terminal in:

```powershell
C:\Users\MOHAMMAD ANOUF SAANI\Desktop\The Panchayath
```

## Prerequisites

- Node.js 18+ recommended
- npm

Check versions:

```powershell
node -v
npm -v
```

## Install Dependencies

Run this once before starting the project:

```powershell
npm install
```

## How To Run The Project

Run the backend and frontend in two separate terminals.

### Terminal 1 - Start the Backend API

Recommended:

```powershell
npm run start:server
```

Backend URL:

```text
http://localhost:4000
```

Optional auto-reload mode:

```powershell
npm run dev:server
```

If `dev:server` gives a watch/spawn error on your machine, use `npm run start:server` instead.

### Terminal 2 - Start the Frontend

```powershell
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## How To Use The App

### Public / Citizen Side

Open:

```text
http://localhost:5173
```

Citizen users can:

- view the dashboard
- open the complaints page
- track complaint working status
- file a complaint
- view amenities
- view notices

Citizen users cannot:

- update complaint status
- edit complaint details
- delete complaints
- open the Panchayath Control Room tools

### Admin Access / Panchayath Control Room

The app currently uses the role selector in the left sidebar to simulate login.

To access admin features:

1. Open the app in the browser.
2. In the left sidebar, find the `Access control` section.
3. Change `Login type` from `Citizen Login` to one of these:
   - `President Login`
   - `Vice-President Login`
   - `Security Login`
   - `Member Login`
4. After selecting one of those roles, the `Control Room` navigation item appears.
5. Open the Control Room page.

Control Room URL:

```text
http://localhost:5173/control-room
```

### What Admins Can Do In The Control Room

Special logins can:

- create complaints on behalf of citizens
- update complaint status
- edit complaint details
- delete complaints

This is the dedicated administrative page for Panchayath complaint management.

## Available Routes

### Public Routes

- `/` - Overview dashboard
- `/complaints` - Public complaint tracking page
- `/complaints/new` - Complaint filing page
- `/amenities` - Amenity listing
- `/notices` - Notices page

### Admin Route

- `/control-room` - Panchayath Control Room

This page is intended only for special Panchayath logins.

## Build For Production

```powershell
npm run build
```

Production files will be generated in:

```text
dist/
```

## Preview Production Build

```powershell
npm run preview
```

## Available Scripts

- `npm run dev` - starts the Vite frontend
- `npm run start:server` - starts the Express backend
- `npm run dev:server` - starts the backend in watch mode
- `npm run build` - builds the frontend for production
- `npm run preview` - previews the production frontend build

## Stop The Project

If both servers are running in separate terminals:

- press `Ctrl + C` in each terminal

## Optional Environment Variables

### Backend Port

Default:

```text
4000
```

Set a custom backend port in PowerShell:

```powershell
$env:PORT=4500
npm run start:server
```

### Default Tenant ID

Default:

```text
demo-panchayat
```

Set a custom tenant:

```powershell
$env:DEFAULT_TENANT_ID="my-panchayat"
npm run start:server
```

## Notes

- The frontend talks to the backend through the Vite proxy.
- If the frontend loads but shows an API connection error, check that the backend is running on port `4000` or update the configuration accordingly.
- The current login system is a role selector for demo/testing. It is not yet a real authentication system.
