# 🏥 Shree Leela General Medical Stores
## 3D E-Commerce Medical Website
Tech Stack: React + Node.js + Firebase

---

# 1. Project Overview

This project is a full-stack 3D-enabled e-commerce website for a medical store.
It includes:

- Admin Panel
- User E-Commerce Section
- Inventory Management
- Billing System
- Sales Analytics
- Firebase-based Database

---

# 2. Technology Stack

## Frontend
- React (Vite or Next.js)
- Tailwind CSS
- React Three Fiber (3D background)
- Framer Motion (animations)
- Axios (API communication)
- React Router

## Backend
- Node.js
- Express.js
- Firebase Admin SDK
- JWT Authentication
- Bcrypt
- Helmet
- Express Rate Limit

## Database
- Firebase Firestore

## Payment Integration
- Razorpay (India)

---

# 3. Functional Requirements

---

# A. ADMIN PANEL

## 1. Authentication
- Admin Login
- Role-based access
- Secure password hashing
- JWT-based authentication

---

## 2. Dashboard
- Total Sales
- Today’s Revenue
- Low Stock Alerts
- Expiry Alerts
- Pending Customer Requests
- Total Customers
- Total Employees

---

## 3. Medicine Management

Fields:
- ID
- Name
- Medical Type
- Buy Price
- Sell Price
- CGST
- SGST
- Batch No
- Shelf No
- Expiry Date
- Manufacturing Date
- Company ID
- Description
- In Stock Total

Features:
- Add Medicine
- Edit Medicine
- Delete Medicine
- Search & Filter
- Expiry alert system
- Auto GST calculation

---

## 4. Medical Salt Details
- Medicine ID
- Salt Name
- Salt Quantity
- Salt Quantity Type

---

## 5. Company Management
- Add Company
- Update Company
- Delete Company
- License No
- Contact & Email
- Description

---

## 6. Company Account
- Credit/Debit transactions
- Transaction Amount
- Transaction Date
- Payment Mode

---

## 7. Company Bank Details
- Bank Account Number
- IFSC
- Company ID

---

## 8. Employee Management
- Add Employee
- Update Employee
- Delete Employee
- Role
- Joining Date
- Contact
- Address

---

## 9. Employee Salary
- Salary Date
- Salary Amount
- Employee ID

---

## 10. Sell Medicine System
- Select customer
- Add medicines to cart
- Auto GST + total calculation
- Generate bill

---

## 11. Billing System
Bill:
- Bill ID
- Customer ID
- Date

Bill Details:
- Medicine ID
- Quantity
- Price

Features:
- Download PDF invoice
- Print bill

---

## 12. Sales Reports
- Filter by date/month
- Revenue charts
- Export CSV
- Medicine-wise report

---

# B. USER SECTION

## 1. Homepage
- 3D animated background
- Search bar
- Featured medicines
- Offers banner

---

## 2. Medicine Listing
- Search functionality
- Filter by price/company
- Add to cart

---

## 3. Cart System
- Update quantity
- Remove items
- Auto GST calculation
- Price summary

---

## 4. Checkout
- Login required
- Address management
- Payment:
  - Razorpay
  - Cash on Delivery

---

## 5. User Dashboard
- Order history
- Track order
- Download invoice
- Profile update

---

## 6. Medicine Request
- Request unavailable medicine
- Upload prescription
- Status tracking

---

# 4. Non-Functional Requirements

- Mobile responsive
- Fast loading
- Secure authentication
- Scalable architecture
- Firestore indexing
- Clean UI/UX
- SEO friendly

---

# 5. Security Requirements

- JWT Authentication
- Role-based route protection
- Firebase security rules
- Input validation
- Rate limiting
- Helmet middleware
- Password hashing (bcrypt)

---

# 6. Performance Requirements

- Lazy loading
- Code splitting
- Optimized images
- Indexed Firestore queries
- Caching where required

---

# 7. Optional Advanced Features

- Dark mode toggle
- WhatsApp order confirmation
- SMS notification
- Audit logs
- Low stock auto email alert
- Expiry auto-notification system

---

# 8. Deployment Requirements

- Backend: Render / Railway / VPS
- Frontend: Vercel / Netlify
- Firebase hosting optional
- Environment variables for secrets

---

END OF DOCUMENT