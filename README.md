# Plainsight Module Federation Demo

A Lunch & Learn and Company Demo showcasing **Module Federation 2.0 (`@module-federation/vite`)** with **React 19**, **Vite**, **TypeScript**, **React Router**, and **Plainsight BBOX (`@plainsightai/bbox`)**.

## Project Structure (3 Standalone Sites — No Monorepo)

Each site is a completely independent project with its own `package.json`, `.npmrc`, `vite.config.ts`, and `node_modules`:

| Site | Directory | Port | Role | Federated Module |
| :--- | :--- | :---: | :--- | :--- |
| **Main App (Host)** | `./main-app` | `3000` | Host shell with Topbar (50px), collapsible Left Nav (250px / 50px), `/hub` view, and remote routes | Consumes `operator_app/Operator` & `diagnostics_app/Diagnostics` |
| **Operator App** | `./operator-app` | `3001` | Standalone Operator site + Federated remote | Exposes `./Operator` (`src/components/Operator.tsx`) |
| **Diagnostics App** | `./diagnostics-app` | `3002` | Standalone Diagnostics site + Federated remote | Exposes `./Diagnostics` (`src/components/Diagnostics.tsx`) |

## Running the Demo

### Option 1: Run all 3 sites in separate terminals

```bash
# Terminal 1 — Operator Remote (http://localhost:3001)
cd operator-app
pnpm dev

# Terminal 2 — Diagnostics Remote (http://localhost:3002)
cd diagnostics-app
pnpm dev

# Terminal 3 — Main Host App (http://localhost:3000)
cd main-app
pnpm dev
```

### Option 2: Start all 3 sites at once

```bash
./start-demo.sh
```

## Demo Flow

1. **Authenticate on `main-app` (`http://localhost:3000`)**:
   - Unauthenticated users are directed to `/login`.
   - Signing in stores `token` in `sessionStorage` and redirects to `/hub` (`Hub.tsx` — *"Home of the Hub!!!"*).
2. **Navigate via Left Nav or Hub Links**:
   - **Left Nav** expands to `250px` and collapses to `50px`, highlighting the active section (**Hub**, **Operator**, **Diagnostics**).
   - **Topbar (`50px`)** displays the BBOX `<PlainsightLogo />` on the far left, BBOX `<Badge />` counters (`Operator ({op-counter})` and `Diagnostics ({diag-counter})`), `<ColorModeToggle />` (Light/Dark mode), and the **Logout** button on the far right.
3. **Federated Remote Modules**:
   - Visiting `/operator` loads `Operator.tsx` federated live from `operator-app`. Clicking **"Add Operator Count"** increments the counter across both `Operator.tsx` and `main-app`.
   - Visiting `/diagnostics` loads `Diagnostics.tsx` federated live from `diagnostics-app`. Clicking **"Add Diagnostics Count"** increments the counter across both `Diagnostics.tsx` and `main-app`.
4. **Standalone Execution (`http://localhost:3001` & `http://localhost:3002`)**:
   - Each remote site can also be logged into and used independently on its own port with a local header (including Logout) and no left navigation, loading the exact same exposed `Operator.tsx` or `Diagnostics.tsx` component via `App.tsx`.
