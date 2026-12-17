# CargoLoop

**No wasted miles. No lost cargo.**

Built for **WOXHACK 2026** by **Team Techx** — **PS_ID: 3.1** (*Unused Transport Capacity and Reverse Logistics*, with integrated innovation from *3.3 — Lost and Misrouted Cargo Recovery*).

---

## 1. Overview & Architecture

CargoLoop is a full-stack logistics optimization and individual package security platform:

- **Frontend (`frontend/`)**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Leaflet + OpenStreetMap (interactive logistics map with clearly labelled simulated GPS), Recharts (analytics), `qrcode.react` (privacy-safe QR generation), and `html5-qrcode` (camera QR scanning + manual fallback).
- **Backend (`backend/`)**: Node.js (v24) + Express REST API with built-in `node:sqlite` (`DatabaseSync`) persisting to `backend/data/cargoloop.db` and `multer` for package/delivery photo uploads.
- **Database Schema (12 tables)**: `users`, `businesses`, `transporters`, `vehicles`, `vehicle_routes`, `shipments`, `packages`, `bookings`, `tracking_events`, `security_incidents`, `recovery_cases`, `delivery_verifications`.

---

## 2. Algorithms Used

### Smart Cargo Matching Engine (`backend/src/matching.js`)
1. **Hard Constraints** (rejects incompatible vehicles with explicit reasons):
   - Available weight >= shipment weight
   - Available volume >= shipment volume
   - Cargo type compatibility
   - Corridor detour <= 250 km (Haversine distance)
   - Route arrival <= shipment deadline
2. **Weighted Scoring (0–100)**:
   - Route & Detour Fit (**35%**)
   - Capacity Utilization Optimization (**25%**)
   - Cost Efficiency vs. Standalone Freight (**20%**)
   - Empty Return Journey / Reverse Logistics Synergy (**10%**)
   - Transporter Reliability Score (**10%**)
3. **Overbooking Prevention**: Booking atomically checks remaining capacity and deducts weight & volume from the vehicle.

### Wrong-Vehicle & Misrouting Detection (`backend/src/index.js`)
- On every `loaded` QR scan, CargoLoop compares the scanned vehicle against `packages.assigned_vehicle_id`.
- On mismatch, the API returns HTTP `409 Conflict`, rejects loading confirmation, logs a `WRONG_VEHICLE_LOAD` security incident, and returns the expected vehicle, scanned vehicle, intended destination, and recommended corrective action.

### Sustainability Calculations (`GET /api/overview`)
- Dynamically computed from live SQLite records:
  - CO₂ avoided: `0.26 kg/km` consolidated (1.15× multiplier for empty return journeys)
  - Diesel fuel saved: `CO₂ saved ÷ 2.68 kg/L`

---

## 3. Running Locally in VS Code

1. Open `C:\Users\tosha\OneDrive\Documents\Hackathon\CargoLoop` in VS Code.
2. Install dependencies:
   ```bash
   npm run install:all
   ```
3. Start the Backend API (Terminal 1):
   ```bash
   npm run dev:backend
   ```
   *(Runs on `http://localhost:4000` and automatically seeds Indian logistics corridors: Bengaluru, Hyderabad, Chennai, Pune, Mumbai.)*
4. Start the Frontend App (Terminal 2):
   ```bash
   npm run dev:frontend
   ```
   *(Runs on `http://localhost:5173` and proxies `/api` to `http://localhost:4000`.)*

---

## 4. Demo Accounts (Built-in Role Switcher)

Use the top-right **Role Switcher** to switch instantly without login friction:
- **Shipper**: Ananya Rao (`Deccan Electronics Pvt Ltd`)
- **Transporter**: Vikram Reddy (`SouthCorridor Freight`)
- **Admin**: Meera Deshmukh (`CargoLoop Operations`)

---

## 5. Two-Minute Hackathon Demo Script

1. **Landing Page (20s)**: Show the animated empty-truck optimization card (`TRK-102` filling from 18% → 89%) and click **Enter as Business / Shipper**.
2. **Smart Matching & Capacity Update (30s)**: Click **Smart Match** on `CL-SHP-2026-002` (Bengaluru → Hyderabad). Show the match score, cost/CO₂ savings, rejected vehicles, and click **Book Space** to update truck capacity live.
3. **Wrong-Truck Misrouting Prevention (35s)**: Open **Package QR & Security** → click **Simulate Wrong-Truck Load (`EM-PKG-0042` → `TRK-108`)**. Show the red **CRITICAL SECURITY ALERT** rejecting the load, then click **Correct & Re-Scan onto `TRK-102`** to verify loading.
4. **Cargo Recovery, Map & Analytics (35s)**: Open **Cargo Recovery** to show `EM-PKG-0091` and run the **Unidentified Package Matcher**; glance at **Reverse Logistics**, **Interactive Map** (simulated GPS), and **Analytics & Impact** showing live SQLite-computed KPIs.
