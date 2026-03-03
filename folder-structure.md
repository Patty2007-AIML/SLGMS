# 🏥 Shree Leela General Medical Stores
## Project Folder Structure

Tech Stack:
- Frontend: React (Vite)
- Backend: Node.js + Express
- Database: Firebase Firestore
- Auth: Firebase Auth + JWT
- 3D UI: React Three Fiber

---

# 🗂 Root Structure

shree-leela-medical-store/
│
├── backend/
├── frontend/
├── .env
├── .gitignore
├── README.md
├── package.json
└── firebase.json

---

# 🔹 BACKEND STRUCTURE (Node + Express)

backend/
│
├── src/
│   │
│   ├── config/
│   │   ├── firebase.js
│   │   ├── db.js
│   │   └── razorpay.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── medicine.controller.js
│   │   ├── company.controller.js
│   │   ├── employee.controller.js
│   │   ├── billing.controller.js
│   │   ├── report.controller.js
│   │   ├── order.controller.js
│   │   └── request.controller.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── medicine.routes.js
│   │   ├── company.routes.js
│   │   ├── employee.routes.js
│   │   ├── billing.routes.js
│   │   ├── report.routes.js
│   │   ├── order.routes.js
│   │   └── request.routes.js
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   ├── error.middleware.js
│   │   └── validation.middleware.js
│   │
│   ├── services/
│   │   ├── invoice.service.js
│   │   ├── stock.service.js
│   │   ├── gst.service.js
│   │   ├── notification.service.js
│   │   └── analytics.service.js
│   │
│   ├── utils/
│   │   ├── generateId.js
│   │   ├── logger.js
│   │   └── helpers.js
│   │
│   ├── constants/
│   │   ├── roles.js
│   │   ├── status.js
│   │   └── config.js
│   │
│   ├── app.js
│   └── server.js
│
├── package.json
└── .env

---

# 🔹 FRONTEND STRUCTURE (React + Vite)

frontend/
│
├── public/
│   ├── favicon.ico
│   └── assets/
│
├── src/
│   │
│   ├── api/
│   │   ├── axios.js
│   │   ├── auth.api.js
│   │   ├── medicine.api.js
│   │   ├── order.api.js
│   │   └── report.api.js
│   │
│   ├── app/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── routes.jsx
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Button.jsx
│   │   │   └── Modal.jsx
│   │   │
│   │   ├── 3d/
│   │   │   ├── Scene.jsx
│   │   │   ├── FloatingPills.jsx
│   │   │   ├── MedicalCross.jsx
│   │   │   └── BackgroundCanvas.jsx
│   │   │
│   │   ├── ui/
│   │   │   ├── Card.jsx
│   │   │   ├── Table.jsx
│   │   │   ├── Input.jsx
│   │   │   └── Badge.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── ThemeContext.jsx
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useCart.js
│   │   └── useFetch.js
│   │
│   ├── layouts/
│   │   ├── AdminLayout.jsx
│   │   └── UserLayout.jsx
│   │
│   ├── pages/
│   │
│   │   ├── admin/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Medicines.jsx
│   │   │   ├── Companies.jsx
│   │   │   ├── Employees.jsx
│   │   │   ├── Billing.jsx
│   │   │   ├── Reports.jsx
│   │   │   ├── CustomerRequests.jsx
│   │   │   └── Settings.jsx
│   │   │
│   │   ├── user/
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── MedicineRequest.jsx
│   │   │
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── AdminLogin.jsx
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   └── tailwind.css
│   │
│   ├── utils/
│   │   ├── formatCurrency.js
│   │   ├── calculateGST.js
│   │   └── constants.js
│   │
│   └── firebase/
│       ├── firebaseConfig.js
│       └── auth.js
│
├── package.json
└── vite.config.js

---

# 🔹 FIRESTORE COLLECTION STRUCTURE

Firestore Collections:

- medicines
- medical_details
- companies
- company_accounts
- company_banks
- employees
- employee_salaries
- admins
- customers
- bills
- bill_details
- orders
- order_items
- customer_requests

---

# 🔹 ENVIRONMENT VARIABLES

Backend (.env)

PORT=
JWT_SECRET=
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=
RAZORPAY_KEY_ID=
RAZORPAY_SECRET=

Frontend (.env)

VITE_API_BASE_URL=
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_RAZORPAY_KEY=

---

# 🔹 DEPLOYMENT STRUCTURE

Frontend → Vercel / Netlify  
Backend → Render / Railway  
Database → Firebase  

---

# 🔹 SCALABILITY READY

- Modular backend structure
- Service-based business logic
- Role-based middleware
- Reusable UI components
- Clean separation of concerns

---

END OF DOCUMENT