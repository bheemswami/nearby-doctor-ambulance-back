## About

This project was created with [express-generator-typescript](https://github.com/seanpmaxwell/express-generator-typescript).

**IMPORTANT** for demo purposes I had to disable `helmet` in production. In any real world app you should change these 3 lines of code in `src/server.ts`:
```ts
// eslint-disable-next-line n/no-process-env
if (!process.env.DISABLE_HELMET) {
  app.use(helmet());
}
```

To just this:
```ts
app.use(helmet());
```


## Available Scripts

### `npm run clean-install`

Remove the existing `node_modules/` folder, `package-lock.json`, and reinstall all library modules.

### `npm run dev` or `npm run dev:hot` (hot reloading)

Run the server in development mode.<br/>

**IMPORTANT** development mode uses `swc` for performance reasons which DOES NOT check for typescript errors. Run `npm run type-check` to check for type errors.

### `npm test` or `npm run test:hot`

Run all unit-tests.

### `npm test -- "name of test file"`

Run a single unit-test.

### `npm run lint`

Check for linting errors.

### `npm run build`

Build the project for production.

### `npm start`

Run the production build (Must be built first).

### `npm run type-check`

Check for typescript errors.

## Additional Notes

- If `npm run dev` gives you issues with bcrypt on MacOS you may need to run: `npm rebuild bcrypt --build-from-source`. 

---

# 🚑 Emergency Nearby Search – Backend API

### Node.js + Express + TypeScript + SQLite (better-sqlite3)

This is the **backend API** for the Emergency Nearby Search application. It powers all modules:

- Doctors
- Ambulances
- Dashboard
- Nearby GPS Search
- Seed Script

---

# ⚡ Build System (TypeScript)

```
npm run build
```

Runs:

```
ts-node ./scripts/build.ts
```

Which compiles with:

```
tsc --build tsconfig.prod.json
```

Output → `dist/`

---

# 🛠 Folder Structure

```
src/
│── common/
│── controllers/
│── services/
│── repos/
│── models/
│── middleware/
│── routes/
│── scripts/
│── server.ts
│── config.ts
```

---

# 📦 Backend Features

## ✔ Doctor API
## ✔ Ambulance API
## ✔ Nearby Search API
## ✔ Dashboard Stats
## ✔ Seed Records API

---

# 🚀 Local Development

```
npm install
npm run dev
```

Runs at:

```
http://localhost:4000
```

---

# 🧪 Production Build

```
npm run build
npm start
```

---

# 🌱 Seed Script

CLI:

```
npm run seed
```

---

# 🔌 DB Layer

SQLite file at:

```
/db/database.sqlite3
```

---

# 🔐 Environment Files

```
config/.env.development
config/.env.production
```

---

# 🧭 Routes

```
/api/doctors
/api/ambulances
/api/common/nearby-search
/api/common/dashboard-stats
```

---

# 🛡 Validation (Zod), CORS, Helmet, Multer

---

# 🎯 Interview Friendly

Clean modular backend, seed-driven testing, strong TypeScript usage.

---

# Example Request

```
POST /api/common/nearby-search
{
  "lat": 28.61,
  "lng": 77.20,
  "radius": 5000
}
```

---

