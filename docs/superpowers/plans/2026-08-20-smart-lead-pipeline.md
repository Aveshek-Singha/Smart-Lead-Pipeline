# Smart Lead Pipeline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a deployable MERN mini CRM for lead management, scoring, assigned sales pipeline, and dashboard metrics.

**Architecture:** One repository contains a Vite React client and a Vercel serverless Express API. Backend code keeps layered boundaries with routes, controllers, services, models, middleware, and cached MongoDB Atlas connections.

**Tech Stack:** React, Vite, Redux Toolkit, React Router, react-toastify, @dnd-kit, Express, Mongoose, JWT, bcryptjs, Nodemailer, Vitest.

**Spec:** Approved chat design plus `CONTEXT.md` and `docs/adr/0001-vercel-serverless-and-mongodb-atlas.md`.

## Global Constraints

- Deploy from one repo with `client/` and `api/`.
- Production API calls use same-origin `/api`; local development may use `VITE_API_URL`.
- Public registration creates `sales` users only.
- Login is blocked until email confirmation, except seeded demo users start confirmed.
- Admin can do everything; sales users can view/update only assigned leads.
- Sales-created leads auto-assign to the creator.
- Duplicate email updates existing leads when allowed; sales users cannot update a duplicate lead assigned to someone else.
- Lead score is recalculated whenever stage or estimated deal value changes.
- Dashboard metrics are scoped by role.
- Use `react-toastify` for user feedback.
- Maintain `README.md` and `LICENSES.md`.

---

### Task 1: Backend Domain Logic

**Files:**
- Create: `api/package.json`
- Create: `api/src/constants.js`
- Create: `api/src/utils/leadScoring.js`
- Create: `api/src/utils/validators.js`
- Create: `api/src/utils/permissions.js`
- Test: `api/tests/domain.test.js`

**Interfaces:**
- Produces: `calculateLeadScore(stage, estimatedDealValue)`, `validateLeadInput(input)`, `canAccessLead(user, lead)`, `canDeleteLead(user)`.

- [ ] **Step 1: Write failing tests for scoring, validation, and permissions**
- [ ] **Step 2: Run tests and confirm they fail because files/functions are missing**
- [ ] **Step 3: Implement constants, scoring, validators, and permission helpers**
- [ ] **Step 4: Run tests and confirm they pass**

### Task 2: Backend API

**Files:**
- Create: `api/index.js`
- Create: `api/src/db.js`
- Create: `api/src/models/User.js`
- Create: `api/src/models/Lead.js`
- Create: `api/src/middleware/auth.js`
- Create: `api/src/services/authService.js`
- Create: `api/src/services/emailService.js`
- Create: `api/src/services/leadService.js`
- Create: `api/src/services/dashboardService.js`
- Create: `api/src/controllers/authController.js`
- Create: `api/src/controllers/leadController.js`
- Create: `api/src/routes/authRoutes.js`
- Create: `api/src/routes/leadRoutes.js`
- Create: `api/src/scripts/seed.js`

**Interfaces:**
- Consumes: Task 1 utilities.
- Produces: REST API under `/api/auth/*`, `/api/leads/*`, and `/api/dashboard`.

- [ ] **Step 1: Implement DB connection caching**
- [ ] **Step 2: Implement User and Lead models**
- [ ] **Step 3: Implement auth, email confirmation, resend, and demo seed logic**
- [ ] **Step 4: Implement lead CRUD, duplicate handling, assignment checks, stage updates**
- [ ] **Step 5: Implement dashboard metrics**
- [ ] **Step 6: Run backend tests**

### Task 3: Frontend App

**Files:**
- Create: `client/package.json`
- Create: `client/index.html`
- Create: `client/src/main.jsx`
- Create: `client/src/App.jsx`
- Create: `client/src/api/client.js`
- Create: `client/src/store/store.js`
- Create: `client/src/store/authSlice.js`
- Create: `client/src/store/leadsSlice.js`
- Create: `client/src/components/Layout.jsx`
- Create: `client/src/components/LeadForm.jsx`
- Create: `client/src/pages/Login.jsx`
- Create: `client/src/pages/Register.jsx`
- Create: `client/src/pages/ConfirmEmail.jsx`
- Create: `client/src/pages/Dashboard.jsx`
- Create: `client/src/pages/Leads.jsx`
- Create: `client/src/pages/LeadDetails.jsx`
- Create: `client/src/pages/Pipeline.jsx`
- Create: `client/src/styles.css`

**Interfaces:**
- Consumes: Task 2 REST API.
- Produces: role-aware CRM UI with dashboard, pipeline, leads list, add lead, and lead detail/edit.

- [ ] **Step 1: Scaffold Vite React app**
- [ ] **Step 2: Add API client and Redux slices**
- [ ] **Step 3: Add auth pages and protected layout**
- [ ] **Step 4: Add dashboard, leads list, lead form/details**
- [ ] **Step 5: Add pipeline drag/drop and stage dropdown fallback**
- [ ] **Step 6: Add responsive CSS and toast feedback**

### Task 4: Deployment Docs And Verification

**Files:**
- Create: `package.json`
- Create: `vercel.json`
- Create: `README.md`
- Create: `LICENSES.md`

**Interfaces:**
- Consumes: Tasks 1-3.
- Produces: runnable local scripts, Vercel deployment config, judge-facing docs.

- [ ] **Step 1: Add root install/build/dev scripts**
- [ ] **Step 2: Add Vercel routing config**
- [ ] **Step 3: Document env vars, demo credentials, local run, live URL placeholder, and MVP bullets**
- [ ] **Step 4: List third-party dependency licenses**
- [ ] **Step 5: Run tests and production build**
