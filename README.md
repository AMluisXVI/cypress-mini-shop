<div align="center">

<img src=".github/readme/header.svg" width="100%" alt="Cypress Mini Shop: E2E testing with Cypress"/>

[![Cypress E2E](https://github.com/AMluisXVI/cypress-mini-shop/actions/workflows/cypress.yml/badge.svg)](https://github.com/AMluisXVI/cypress-mini-shop/actions/workflows/cypress.yml) ![Cypress](https://img.shields.io/badge/Cypress-14-69D3A7?style=flat-square&logo=cypress&logoColor=69D3A7&labelColor=000000) ![JavaScript](https://img.shields.io/badge/JavaScript-000000?style=flat-square&logo=javascript&logoColor=F7DF1E) ![Mochawesome](https://img.shields.io/badge/report-Mochawesome-8D6748?style=flat-square&labelColor=000000)

</div>

<a id="-test-suite-what-this-repo-demonstrates"></a>
<img src=".github/readme/s01.svg" width="100%" alt="Test suite (what this repo demonstrates)"/>


End-to-end tests written with **Cypress** against a small React shop dashboard (the app under test lives in `src/`).
Last recorded run: **9/9 tests passed** ([Mochawesome report](mochawesome-report/mochawesome.html)).

| Spec | What it covers | Cypress techniques |
|---|---|---|
| `auth/login.cy.js` | Login through a reusable custom command | `Cypress.Commands.add` (`cy.login()`) |
| `auth/login-fixture.cy.js` | Login driven by fixture data | `cy.fixture` (data-driven) |
| `auth/login-env.cy.js` | Credentials read from config instead of hardcoded | `Cypress.env()` |
| `auth/session-login.cy.js` | Login cached across tests | `cy.session`, custom `cy.login()` command |
| `dashboard/dashboard-intercept.cy.js` | Products API spied and stubbed | `cy.intercept` (spy + stub with fixture), `cy.wait('@alias')` |
| `dashboard/dashboard-flaky.cy.js` | Fixing a flaky test caused by async loading | retry-able assertions instead of fixed waits |
| `dashboard/product.cy.js` | Adding a product end to end | custom `cy.addProduct()` command |

### Run the tests

```bash
npm ci
npm start              # app on http://localhost:3000
npm run test:all       # in another terminal, headless run
npm run test:report    # run + merged Mochawesome HTML report
```

In CI (`.github/workflows/cypress.yml`) GitHub Actions starts the app, runs every spec on each push and pull request, and uploads the HTML report and screenshots as an artifact.

### Test project structure

```
├── .github/workflows/cypress.yml   # CI: start the app, run all specs, upload report
├── cypress.config.js
├── cypress/
│   ├── e2e/auth/                   # login specs (command, fixture, env, session)
│   ├── e2e/dashboard/              # intercept, flaky-test fix, add product
│   ├── fixtures/                   # user and product test data
│   └── support/commands.js         # cy.login(), cy.addProduct()
├── mochawesome-report/             # last HTML report
└── Entrega_Proyecto_1_Cypress_Mini_Shop.pdf   # project write-up (Spanish)
```

### 🇪🇸 En resumen

Pruebas end to end con **Cypress** sobre una pequeña tienda en React (la app está en `src/`). La última ejecución pasó **9 de 9 pruebas**.
Cubre login con comandos propios, datos desde fixtures y variables de entorno, sesión cacheada con `cy.session`, peticiones espiadas y simuladas con `cy.intercept`,
la corrección de una prueba inestable y el alta de un producto de principio a fin. GitHub Actions levanta la app y ejecuta todas las pruebas en cada push y pull request.

---

<details>
<summary><b>About the app under test</b> (React shop used as the test target)</summary>

A simple React e-commerce dashboard application built for Cypress testing course demonstrations. This app simulates a basic online shop management system with authentication, product listing, and product creation features.

### 🚀 Features

- **Authentication System**: Login with demo credentials
- **Product Dashboard**: View existing products with loading simulation
- **Add Product**: Form to add new products with validation
- **Protected Routes**: Route protection based on authentication status
- **Responsive Design**: Clean, simple UI optimized for testing

### 📋 Demo Credentials

- **Email**: `admin@test.com`
- **Password**: `admin123`

### 🛠️ Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   # or
   npm run dev
   ```

3. **Access the Application**
   - Open [http://localhost:3000](http://localhost:3000) in your browser
   - You'll be redirected to the login page if not authenticated

### 📁 Project Structure

```
cypress-mini-shop/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   └── Navbar.js           # Navigation component
│   ├── pages/
│   │   ├── Login.js            # Login page with authentication
│   │   ├── Dashboard.js        # Product listing page
│   │   └── AddProduct.js       # Add new product form
│   ├── App.js                  # Main app with routing
│   ├── index.js                # Application entry point
│   ├── index.css               # Global styles
│   └── mockData.js             # Mock data for products and users
├── package.json
└── README.md
```

### 🌐 Available Routes

- `/login` - Authentication page (public)
- `/dashboard` - Product listing (protected)
- `/add-product` - Add new product form (protected)
- `/` - Redirects to dashboard if authenticated, login if not

### ⚙️ App Functionality

### Authentication Flow
- Login form validates against hardcoded credentials
- Successful login stores authentication state in localStorage
- Protected routes redirect to login if not authenticated
- Logout clears authentication and redirects to login

### Dashboard Features
- Displays mock product data after 500ms loading simulation
- Shows product cards with name, price, and category
- "Go to Add Product" button for navigation
- Product count display

### Add Product Features
- Form with product name, price, and category fields
- Form validation (all fields required)
- Submit simulation with 500ms delay
- Success message and automatic redirect to dashboard
- Cancel button to return to dashboard

### 🧪 Perfect for Cypress Testing

This app is specifically designed to demonstrate various Cypress testing concepts:

- **Form interactions** (login, add product)
- **Route navigation** and protection
- **Loading states** and async behavior
- **LocalStorage** authentication simulation
- **API simulation** with delays
- **Error handling** (invalid login)
- **Dynamic content** rendering

### 🔧 Technical Details

- **React 18+** with functional components and hooks
- **React Router DOM v6** for client-side routing
- **localStorage** for authentication state persistence
- **setTimeout** for simulating async operations
- **Inline styles** and CSS classes for simple styling
- **No external dependencies** beyond React ecosystem

### 🚀 Available Scripts

- `npm start` / `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### 📝 Notes for Testing

- Authentication persists across browser sessions until logout
- Product data is static and resets on page refresh
- All API calls are simulated with setTimeout
- Forms include proper validation and error states
- Navigation includes proper loading and disabled states

</details>

<br>

<div align="center">

<a href="https://github.com/AMluisXVI"><img src="https://img.shields.io/badge/MORE_PROJECTS-000000?style=flat-square&logo=github&logoColor=e6edf3"/></a>
<a href="https://amluisxvi.github.io"><img src="https://img.shields.io/badge/PORTFOLIO-000000?style=flat-square&logo=googlechrome&logoColor=ffb86c"/></a>
<a href="https://www.linkedin.com/in/amluis16/"><img src="https://img.shields.io/badge/LINKEDIN-000000?style=flat-square&logo=linkedin&logoColor=58a6ff"/></a>

<br><br>
<img src=".github/readme/footer.svg" width="100%"/>

</div>
