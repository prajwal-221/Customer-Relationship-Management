# Application Information: IDURAR CRM-ERP

## 1. Application Overview
IDURAR CRM-ERP is an open-source Customer Relationship Management (CRM) and Enterprise Resource Planning (ERP) application. Its main goal is to help small and medium-sized businesses manage their entire business cycle, from lead generation/quotations to invoicing and payment tracking.

- **Primary Purpose**: Business management, invoicing, client tracking.
- **Target Users**: Small businesses, freelancers, and administrative staff.
- **High-Level Architecture**: 
  - **Frontend**: React-based Single Page Application (SPA).
  - **Backend**: Node.js Express REST API.
  - **Database**: MongoDB.

---

## 2. Technology Stack
- **Frontend**:
  - React 18 (Vite build tool)
  - Redux (using `@reduxjs/toolkit` and `redux-persist`)
  - Ant Design (UI Component Library)
  - React Router 6 (Navigation)
  - Axios (API Requests)
- **Backend**:
  - Node.js & Express
  - Mongoose (MongoDB ODM)
  - JWT (JSON Web Tokens) for authentication
- **Infra/Services**:
  - Docker (support for containerization)
  - Local file storage for uploads (via `multer` or custom middleware)

---

## 3. Application Architecture
### Communication
The frontend communicates with the backend via a RESTful API. The base URL for the API is typically `http://localhost:8888/api/` (dev) or configurable via environment variables (`VITE_BACKEND_SERVER`).

### State Management
- **Frontend**: Centralized state management using Redux. Persistent state (like auth tokens) is handled via LocalStorage.
- **Backend**: Stateless REST API. User state is verified per request using JWT in the `Authorization` header.

### Key Architectural Patterns
- **Entity-Based Controllers**: The backend dynamically generates CRUD routes for entities defined in `appModels`.
- **Generic CRUD Module**: The frontend uses a reusable `CrudModule` component to provide consistent List/Create/Read/Update/Delete interfaces for different entities (Clients, Invoices, etc.).
- **Middleware-Centric Auth**: Routes are protected by an `isValidAuthToken` middleware on the backend.

### Folder Structure (Backend)
- `src/models`: Mongoose schemas.
- `src/controllers`: Business logic (separated into `coreControllers` and `appControllers`).
- `src/routes`: API route definitions.
- `src/middlewares`: Auth, file uploads, and request validation.

### Folder Structure (Frontend)
- `src/pages`: Individual page components.
- `src/modules`: Reusable business logic units (e.g., `CrudModule`).
- `src/redux`: Redux slices and store configuration.
- `src/request`: Axios wrappers for API calls.

---

## 4. Frontend Pages & Routes (Confirmed Working)

- **Route**: `/login`
  - **Purpose**: User authentication.
  - **Key UI**: Email input, password input, Login button, "Forget Password" link.
  - **Actions**: Login, navigate to Register, navigate to Forget Password.
  - **APIs Used**: `POST /api/login`
  - **Auth Required**: No

- **Route**: `/register`
  - **Purpose**: New admin registration.
  - **Key UI**: Name, Surname, Email, Password inputs, Submit button.
  - **Actions**: Create new admin account.
  - **APIs Used**: `POST /api/register`
  - **Auth Required**: No

- **Route**: `/` (Dashboard)
  - **Purpose**: Overview of business metrics.
  - **Key UI**: Summary cards (Total Invoices, Pending, Paid), Charts.
  - **APIs Used**: `GET /api/invoice/summary`, `GET /api/quote/summary`, `GET /api/payment/summary`.
  - **Auth Required**: Yes

- **Route**: `/customer`
  - **Purpose**: Client management.
  - **Key UI**: Search bar, Client list table, "Add New Client" button, Side panel for Create/Update.
  - **Actions**: Search, Create, Read, Update, Delete clients.
  - **APIs Used**: `GET /api/client/list`, `POST /api/client/create`, `GET /api/client/read/:id`, `PATCH /api/client/update/:id`, `DELETE /api/client/delete/:id`.
  - **Auth Required**: Yes

- **Route**: `/invoice`
  - **Purpose**: Invoice management.
  - **Key UI**: Invoice list table, "Create Invoice" button.
  - **Actions**: Create/View/Edit/Delete invoices, Record payments, Send via email.
  - **APIs Used**: `GET /api/invoice/list`, `POST /api/invoice/create`, `POST /api/invoice/mail`.
  - **Auth Required**: Yes

- **Route**: `/quote`
  - **Purpose**: Quotation management.
  - **Key UI**: Quotation list table, "Create Quote" button.
  - **Actions**: Create/View/Edit/Delete quotes, Convert quote to invoice.
  - **APIs Used**: `GET /api/quote/list`, `GET /api/quote/convert/:id`.
  - **Auth Required**: Yes

---

## 5. Backend APIs (Confirmed Working)

- **Auth Endpoints** (`/api/`):
  - `POST /login`: Authenticates user. Payload: `{ email, password }`.
  - `POST /register`: Registers new admin. Payload: `{ name, surname, email, password }`.
  - `POST /logout`: Invalidates session (client-side removal mostly).

- **Generic Entity Endpoints** (`/api/{entity}/`):
  - `GET /list`: Returns paginated list of items. Query params: `page`, `items`.
  - `POST /create`: Creates a new record. Payload: Entity-specific JSON.
  - `GET /read/:id`: Retrieves a single record by ID.
  - `PATCH /update/:id`: Updates an existing record.
  - `DELETE /delete/:id`: Removes a record.
  - `GET /search`: Searches records. Query params: `q` (query string), `fields`.

- **Specialized Endpoints**:
  - `POST /invoice/mail`: Sends an invoice to the client's email.
  - `GET /quote/convert/:id`: Generates an invoice from an existing quote.

---

## 6. Authentication & Authorization Flow
1. **Login**: User submits email/password to `/api/login`.
2. **Token Generation**: Backend verifies credentials and returns a JWT.
3. **Frontend Storage**: Frontend stores the JWT in Redux and persists it to LocalStorage (via `redux-persist`).
4. **Protected Requests**: All subsequent API calls include the token in the `Authorization: Bearer <token>` header.
5. **Session Validation**: Backend's `isValidAuthToken` middleware extracts and verifies the token using `jsonwebtoken`.
6. **Authorization**: Roles (e.g., `owner`, `admin`) are stored in the user object and used to restrict access if necessary. Current implementation gives full access to anyone with a valid admin token.

---

## 7. Data Models & Key Entities

### Admin (Core)
- `name`, `surname`: String
- `email`: String (Unique)
- `role`: String (e.g., 'owner', 'admin')

### Client (App)
- `name`: String (Name of the company or person)
- `email`, `phone`: String
- `type`: String (Corporation/Individual)

### Invoice (App)
- `number`: Number/String
- `client`: ObjectId (Ref: Client)
- `date`, `expiryDate`: Date
- `items`: Array of objects (Description, Quantity, Price, Total)
- `taxRate`, `taxTotal`: Number
- `subTotal`, `total`: Number
- `status`: String (Draft, Sent, Paid, Partial, Overdue)

### Quote (App)
- Similar structure to Invoice.
- `status`: String (Draft, Sent, Accepted, Declined, Expired).

---

## 8. Application Flows (Critical User Journeys)

### User Onboarding
1. User navigates to `/register`.
2. User fills registration form and submits.
3. Redirected to Login.

### Client & Quote Flow
1. **Login** with `admin@admin.com` / `admin123`.
2. Navigate to **Customer** -> Click **Add New Client**.
3. Fill details and **Save**.
4. Navigate to **Quote** -> Click **Create Quote**.
5. Select the newly created **Client**, add **Items**, and **Save**.
6. View the Quote and click **Convert to Invoice**.

### Invoice & Payment Flow
1. Navigate to **Invoice** list.
2. Select an Unpaid Invoice.
3. Click **Pay** (or "Record Payment").
4. Select Payment Mode and Amount -> **Save**.
5. Invoice status updates to **Paid** or **Partially Paid**.

---

## 9. Known Limitations & Non-Working Areas
- **Expenses**: The `expense` routes in the frontend are currently empty placeholders in `routes.jsx`.
- **User Management**: No UI for managing multiple admin users or roles in the current sidebar.
- **Reporting**: Advanced financial reporting beyond basic dashboard cards is not implemented.

---

## 10. Testing-Relevant Notes
- **Selectors**: The application uses **Ant Design**, which generates consistent but complex class names (e.g., `.ant-btn`, `.ant-input`). It is recommended to use Playwright locators based on `Role` and `Text` (e.g., `page.getByRole('button', { name: 'Submit' })`).
- **Dynamic Data**: Dates and Money formats are localized. Tests should account for configured currency and date formats.
- **Timing**: The `CrudModule` uses side panels for Create/Update. Tests should wait for these panels to be visible before interacting.
- **Stable References**:
  - The search input in tables has a key prefix `searchFilterDataTable`.
  - The "Add New" button typically triggers a side panel.
- **Test User**:
  - Email: `admin@admin.com`
  - Password: `admin123`
- **Environment**: Backend runs on `4000` (mapped to `8888` in some local setups). Frontend runs on `3000`.
