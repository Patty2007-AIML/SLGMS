// Firestore collection and indexing setup for Shree Leela General Medical Stores
// This script is for documentation and initial setup reference only.
// Use the Firebase Console or Firebase CLI to create collections and indexes as described.

/**
 * COLLECTIONS (as per requirements.md and folder-structure.md):
 *
 * - medicines
 * - medical_details
 * - companies
 * - company_accounts
 * - company_banks
 * - employees
 * - employee_salaries
 * - admins
 * - customers
 * - bills
 * - bill_details
 * - orders
 * - order_items
 * - customer_requests
 */

/**
 * RELATIONS (Reference fields for consistency):
 *
 * - medicines: { companyId, ... }
 * - medical_details: { medicineId, ... }
 * - company_accounts: { companyId, ... }
 * - company_banks: { companyId, ... }
 * - employee_salaries: { employeeId, ... }
 * - bills: { customerId, ... }
 * - bill_details: { billId, medicineId, ... }
 * - orders: { customerId, ... }
 * - order_items: { orderId, medicineId, ... }
 * - customer_requests: { customerId, ... }
 */

/**
 * INDEXING SUGGESTIONS (for Firestore Console):
 *
 * - medicines: expiryDate (asc), inStockTotal (asc), name (asc), companyId (asc)
 * - bills: date (desc), customerId (asc)
 * - orders: date (desc), customerId (asc)
 * - employees: role (asc), joiningDate (desc)
 * - company_accounts: transactionDate (desc), companyId (asc)
 * - customer_requests: status (asc), date (desc)
 */

/**
 * SECURITY RULES (to be set in Firebase Console):
 * - Only authenticated users can read/write their own data
 * - Admins can read/write all
 * - Use custom claims for role-based access
 */

// No code to run. This file is for documentation and onboarding only.
