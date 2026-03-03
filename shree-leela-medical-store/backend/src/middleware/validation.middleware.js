// Customer request validation
export const validateCustomerRequest = (req, res, next) => {
  const { customerId, items, date } = req.body;
  if (!customerId || typeof customerId !== 'string') return res.status(400).json({ error: 'Customer ID required' });
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'At least one item required' });
  if (!date || typeof date !== 'string') return res.status(400).json({ error: 'Date required' });
  for (const item of items) {
    if (!item.name || typeof item.name !== 'string') return res.status(400).json({ error: 'Name required for each item' });
    if (item.quantity == null || isNaN(item.quantity)) return res.status(400).json({ error: 'Quantity required for each item' });
  }
  next();
};

// Request status validation
export const validateRequestStatus = (req, res, next) => {
  const { status } = req.body;
  if (!status || typeof status !== 'string') return res.status(400).json({ error: 'Status required' });
  next();
};
// Order validation
export const validateOrder = (req, res, next) => {
  const { customerId, date, items, address, paymentMode } = req.body;
  if (!customerId || typeof customerId !== 'string') return res.status(400).json({ error: 'Customer ID required' });
  if (!date || typeof date !== 'string') return res.status(400).json({ error: 'Date required' });
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'At least one item required' });
  if (!address || typeof address !== 'string') return res.status(400).json({ error: 'Address required' });
  if (!paymentMode || typeof paymentMode !== 'string') return res.status(400).json({ error: 'Payment mode required' });
  for (const item of items) {
    if (!item.medicineId || typeof item.medicineId !== 'string') return res.status(400).json({ error: 'Medicine ID required for each item' });
    if (item.quantity == null || isNaN(item.quantity)) return res.status(400).json({ error: 'Quantity required for each item' });
    if (item.price == null || isNaN(item.price)) return res.status(400).json({ error: 'Price required for each item' });
  }
  next();
};

// Order status validation
export const validateOrderStatus = (req, res, next) => {
  const { status } = req.body;
  if (!status || typeof status !== 'string') return res.status(400).json({ error: 'Status required' });
  next();
};
// Bill validation
export const validateBill = (req, res, next) => {
  const { customerId, date, items } = req.body;
  if (!customerId || typeof customerId !== 'string') return res.status(400).json({ error: 'Customer ID required' });
  if (!date || typeof date !== 'string') return res.status(400).json({ error: 'Date required' });
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'At least one item required' });
  for (const item of items) {
    if (!item.medicineId || typeof item.medicineId !== 'string') return res.status(400).json({ error: 'Medicine ID required for each item' });
    if (item.quantity == null || isNaN(item.quantity)) return res.status(400).json({ error: 'Quantity required for each item' });
    if (item.price == null || isNaN(item.price)) return res.status(400).json({ error: 'Price required for each item' });
  }
  next();
};
// Employee validation
export const validateEmployee = (req, res, next) => {
  const { name, role, joiningDate, contact, address } = req.body;
  if (!name || typeof name !== 'string') return res.status(400).json({ error: 'Name required' });
  if (!role || typeof role !== 'string') return res.status(400).json({ error: 'Role required' });
  if (!joiningDate || typeof joiningDate !== 'string') return res.status(400).json({ error: 'Joining date required' });
  if (!contact || typeof contact !== 'string') return res.status(400).json({ error: 'Contact required' });
  if (!address || typeof address !== 'string') return res.status(400).json({ error: 'Address required' });
  next();
};

// Salary validation
export const validateSalary = (req, res, next) => {
  const { salaryDate, salaryAmount, employeeId } = req.body;
  if (!salaryDate || typeof salaryDate !== 'string') return res.status(400).json({ error: 'Salary date required' });
  if (salaryAmount == null || isNaN(salaryAmount)) return res.status(400).json({ error: 'Salary amount required' });
  if (!employeeId || typeof employeeId !== 'string') return res.status(400).json({ error: 'Employee ID required' });
  next();
};
// Company validation
export const validateCompany = (req, res, next) => {
  const { name, licenseNo, contact, email, description } = req.body;
  if (!name || typeof name !== 'string') return res.status(400).json({ error: 'Name required' });
  if (!licenseNo || typeof licenseNo !== 'string') return res.status(400).json({ error: 'License No required' });
  if (!contact || typeof contact !== 'string') return res.status(400).json({ error: 'Contact required' });
  if (!email || typeof email !== 'string' || !email.includes('@')) return res.status(400).json({ error: 'Valid email required' });
  if (!description || typeof description !== 'string') return res.status(400).json({ error: 'Description required' });
  next();
};
export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email required' });
  }
  if (!password || typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  next();
};

export const validateRegister = (req, res, next) => {
  const { email, password, name } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email required' });
  }
  if (!password || typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  if (!name || typeof name !== 'string' || name.length < 2) {
    return res.status(400).json({ error: 'Name required' });
  }
  next();
};


// Medicine validation
export const validateMedicine = (req, res, next) => {
  const {
    name, medicalType, buyPrice, sellPrice, CGST, SGST, batchNo, shelfNo,
    expiryDate, manufacturingDate, companyId, description, inStockTotal
  } = req.body;
  if (!name || typeof name !== 'string') return res.status(400).json({ error: 'Name required' });
  if (!medicalType || typeof medicalType !== 'string') return res.status(400).json({ error: 'Medical type required' });
  if (buyPrice == null || isNaN(buyPrice)) return res.status(400).json({ error: 'Buy price required' });
  if (sellPrice == null || isNaN(sellPrice)) return res.status(400).json({ error: 'Sell price required' });
  if (CGST == null || isNaN(CGST)) return res.status(400).json({ error: 'CGST required' });
  if (SGST == null || isNaN(SGST)) return res.status(400).json({ error: 'SGST required' });
  if (!batchNo || typeof batchNo !== 'string') return res.status(400).json({ error: 'Batch No required' });
  if (!shelfNo || typeof shelfNo !== 'string') return res.status(400).json({ error: 'Shelf No required' });
  if (!expiryDate || typeof expiryDate !== 'string') return res.status(400).json({ error: 'Expiry date required' });
  if (!manufacturingDate || typeof manufacturingDate !== 'string') return res.status(400).json({ error: 'Manufacturing date required' });
  if (!companyId || typeof companyId !== 'string') return res.status(400).json({ error: 'Company ID required' });
  if (!description || typeof description !== 'string') return res.status(400).json({ error: 'Description required' });
  if (inStockTotal == null || isNaN(inStockTotal)) return res.status(400).json({ error: 'In stock total required' });
  next();
};
