export const formatINR = (value: number, showDecimals = false): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(value);
};

/* Mathematically consistent sample transaction data */
export const SAMPLE_TRANSACTION = {
  invoiceNo: 'INV-2026-0418',
  date: '22 Dec 2026',
  dueDate: '05 Jan 2027',
  customer: 'Kaveri Precision Tools Pvt. Ltd.',
  customerGstin: '29AABCK4821M1Z5',
  customerCity: 'Bengaluru, Karnataka',
  itemName: 'Precision Servo Valve — SV-40',
  hsn: '8481',
  qty: 5,
  unitPrice: 4375, // 5 * 4375 = 21,875
  taxableValue: 21875,
  cgstRate: 6,
  sgstRate: 6,
  cgst: 1312.5,
  sgst: 1312.5,
  gstTotal: 2625,
  invoiceTotal: 24500, // 21,875 + 2,625 = 24,500 EXACT
  stockBefore: 120,
  stockAfter: 115,
  priorReceivable: 48000,
  receivableWithInvoice: 72500, // 48,000 + 24,500
  priorSales: 1226625, // 12,26,625 + 21,875 = 12,48,500
  salesAfter: 1248500,
  priorExpenses: 375200,
  priorBank: 848800, // 8,48,800 + 24,500 = 8,73,300
  bankAfter: 873300,
  paymentRef: 'NEFT/IN42612228941',
  paymentMode: 'NEFT · HDFC Current A/c',
};

export interface ExplorerModule {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  description: string;
  kpis: { label: string; value: string; delta: string; tone: 'blue' | 'teal' | 'amber' | 'neutral' }[];
  columns: string[];
  rows: { cells: string[]; status?: { text: string; tone: 'teal' | 'blue' | 'amber' | 'red' } }[];
  annotation: string;
  chartLabel: string;
  chartPoints: number[];
}

export const EXPLORER_MODULES: ExplorerModule[] = [
  {
    id: 'accounting',
    index: '01',
    title: 'Accounting & Finance',
    shortLabel: 'Accounting',
    description: 'Double-entry ledgers, bank reconciliation, and GST-ready books kept in continuous balance.',
    kpis: [
      { label: 'Bank & Cash', value: '₹8,73,300', delta: '+₹24,500 today', tone: 'teal' },
      { label: 'Total Receivables', value: '₹1,42,800', delta: '4 open invoices', tone: 'blue' },
      { label: 'Output GST Payable', value: '₹18,450', delta: 'Reconciled', tone: 'neutral' },
    ],
    columns: ['Voucher', 'Account', 'Type', 'Amount', 'Status'],
    rows: [
      { cells: ['JRN-1094', 'Kaveri Precision Tools', 'Receipt', '₹24,500'], status: { text: 'Posted', tone: 'teal' } },
      { cells: ['JRN-1093', 'INV-2026-0418 Sales', 'Invoice', '₹24,500'], status: { text: 'Balanced', tone: 'blue' } },
      { cells: ['JRN-1092', 'Narmada Freight Logistics', 'Expense', '₹12,400'], status: { text: 'Verified', tone: 'teal' } },
      { cells: ['JRN-1091', 'Industrial Power Utility', 'Payable', '₹18,900'], status: { text: 'Due 28 Dec', tone: 'amber' } },
    ],
    annotation: 'Every voucher updates trial balance instantaneously.',
    chartLabel: 'Cash position (last 6 months)',
    chartPoints: [54, 61, 58, 72, 79, 88],
  },
  {
    id: 'invoicing',
    index: '02',
    title: 'Smart Invoicing',
    shortLabel: 'Invoicing',
    description: 'Create GST invoices in seconds with automated tax splits and payment tracking.',
    kpis: [
      { label: 'Invoiced (Dec)', value: '₹12,48,500', delta: '+14.2% vs Nov', tone: 'teal' },
      { label: 'Collected', value: '₹11,05,700', delta: '88.6% rate', tone: 'blue' },
      { label: 'Overdue', value: '₹34,200', delta: '2 reminders sent', tone: 'amber' },
    ],
    columns: ['Invoice #', 'Customer', 'Due Date', 'Total', 'Status'],
    rows: [
      { cells: ['INV-2026-0418', 'Kaveri Precision Tools', '05 Jan 2027', '₹24,500'], status: { text: 'Paid', tone: 'teal' } },
      { cells: ['INV-2026-0417', 'Deccan Automation', '02 Jan 2027', '₹1,18,000'], status: { text: 'Sent', tone: 'blue' } },
      { cells: ['INV-2026-0416', 'Sahyadri Engineering', '19 Dec 2026', '₹34,200'], status: { text: 'Overdue', tone: 'red' } },
      { cells: ['INV-2026-0415', 'Vindhya Hydraulics', '29 Dec 2026', '₹76,400'], status: { text: 'Paid', tone: 'teal' } },
    ],
    annotation: 'CGST, SGST, and IGST split automatically from GSTIN.',
    chartLabel: 'Invoice velocity (weekly)',
    chartPoints: [42, 68, 55, 81, 74, 92],
  },
  {
    id: 'inventory',
    index: '03',
    title: 'Inventory Management',
    shortLabel: 'Inventory',
    description: 'Real-time stock levels, batch tracking, and HSN valuation linked to every sale.',
    kpis: [
      { label: 'Active SKUs', value: '1,248', delta: '14 low stock', tone: 'neutral' },
      { label: 'Stock Valuation', value: '₹19,64,200', delta: 'FIFO method', tone: 'blue' },
      { label: 'Last Movement', value: 'SV-40 (-5)', delta: '115 units left', tone: 'teal' },
    ],
    columns: ['SKU', 'Item Name', 'In Stock', 'Value', 'Status'],
    rows: [
      { cells: ['SV-40', 'Precision Servo Valve', '115 units', '₹5,03,125'], status: { text: 'Healthy', tone: 'teal' } },
      { cells: ['HB-12', 'Hydraulic Bearing Set', '18 units', '₹64,800'], status: { text: 'Low Stock', tone: 'amber' } },
      { cells: ['CP-88', 'CNC Coupling Flange', '240 units', '₹3,36,000'], status: { text: 'Healthy', tone: 'teal' } },
      { cells: ['MS-09', 'Micro Solenoid Coil', '8 units', '₹22,400'], status: { text: 'Reorder', tone: 'red' } },
    ],
    annotation: 'Sales deduct stock automatically across godowns.',
    chartLabel: 'Stock turnover index',
    chartPoints: [62, 66, 71, 69, 77, 84],
  },
  {
    id: 'sales-purchases',
    index: '04',
    title: 'Sales & Purchases',
    shortLabel: 'Sales & Buy',
    description: 'Track purchase orders, bills, and sales orders in one unified commercial flow.',
    kpis: [
      { label: 'Sales Orders', value: '₹14,82,000', delta: '32 fulfilled', tone: 'teal' },
      { label: 'Purchase Bills', value: '₹3,75,200', delta: '19 recorded', tone: 'neutral' },
      { label: 'Gross Margin', value: '69.9%', delta: 'Within target', tone: 'blue' },
    ],
    columns: ['Order #', 'Party', 'Direction', 'Value', 'Status'],
    rows: [
      { cells: ['SO-884', 'Kaveri Precision Tools', 'Sale', '₹24,500'], status: { text: 'Invoiced', tone: 'teal' } },
      { cells: ['PO-412', 'Bharat Alloys Ltd.', 'Purchase', '₹1,42,000'], status: { text: 'Received', tone: 'teal' } },
      { cells: ['SO-883', 'Deccan Automation', 'Sale', '₹1,18,000'], status: { text: 'Dispatched', tone: 'blue' } },
      { cells: ['PO-411', 'Apex Seals India', 'Purchase', '₹58,500'], status: { text: 'Pending', tone: 'amber' } },
    ],
    annotation: 'Convert purchase orders to bills with one click.',
    chartLabel: 'Net trade flow',
    chartPoints: [48, 56, 63, 70, 74, 86],
  },
  {
    id: 'parties',
    index: '05',
    title: 'Customers & Suppliers',
    shortLabel: 'Parties',
    description: 'Complete party profiles, credit limits, GSTIN records, and running statement balances.',
    kpis: [
      { label: 'Customers', value: '186', delta: '+9 this quarter', tone: 'blue' },
      { label: 'Suppliers', value: '64', delta: 'All verified', tone: 'neutral' },
      { label: 'Credit Health', value: '94.2%', delta: 'On-time avg', tone: 'teal' },
    ],
    columns: ['Party Name', 'City', 'Type', 'Balance', 'Status'],
    rows: [
      { cells: ['Kaveri Precision Tools', 'Bengaluru', 'Customer', '₹48,000 Dr'], status: { text: 'Current', tone: 'teal' } },
      { cells: ['Bharat Alloys Ltd.', 'Pune', 'Supplier', '₹1,42,000 Cr'], status: { text: 'Verified', tone: 'blue' } },
      { cells: ['Sahyadri Engineering', 'Chennai', 'Customer', '₹34,200 Dr'], status: { text: 'Follow-up', tone: 'amber' } },
      { cells: ['Vindhya Hydraulics', 'Indore', 'Customer', '₹0'], status: { text: 'Settled', tone: 'teal' } },
    ],
    annotation: 'Running statements stay ready to share anytime.',
    chartLabel: 'Active party retention',
    chartPoints: [78, 80, 83, 85, 89, 94],
  },
  {
    id: 'reports',
    index: '06',
    title: 'Reports & Analytics',
    shortLabel: 'Reports',
    description: 'Live Profit & Loss, Balance Sheet, GST summaries, and cash flow statements.',
    kpis: [
      { label: 'Net Revenue', value: '₹12,48,500', delta: 'FY 2026–27 Q3', tone: 'blue' },
      { label: 'Operating Expenses', value: '₹3,75,200', delta: '30.1% of sales', tone: 'neutral' },
      { label: 'Net Surplus', value: '₹8,73,300', delta: '+18.4% YoY', tone: 'teal' },
    ],
    columns: ['Report', 'Period', 'Scope', 'Last Updated', 'Format'],
    rows: [
      { cells: ['Profit & Loss Statement', 'Q3 FY26–27', 'Company', 'Just now'], status: { text: 'Live', tone: 'teal' } },
      { cells: ['Balance Sheet', 'As of 22 Dec', 'Company', 'Just now'], status: { text: 'Balanced', tone: 'blue' } },
      { cells: ['GSTR-1 Summary', 'Dec 2026', 'Tax', '2 min ago'], status: { text: 'Ready', tone: 'teal' } },
      { cells: ['Receivables Ageing', '0–90+ Days', 'Credit', '5 min ago'], status: { text: 'Updated', tone: 'blue' } },
    ],
    annotation: 'Every figure drills down to its source voucher.',
    chartLabel: 'Operating surplus trend',
    chartPoints: [38, 52, 60, 68, 76, 91],
  },
];

export type PeriodKey = 'month' | 'quarter' | 'year';

export interface FinancialPoint {
  label: string;
  revenue: number;
  expenses: number;
  cashFlow: number;
  receivables: number;
}

export interface PeriodDataset {
  label: string;
  summary: {
    revenue: number;
    expenses: number;
    netCashFlow: number; // Always revenue - expenses
    receivables: number;
  };
  points: FinancialPoint[];
}

export const FINANCIAL_PERIODS: Record<PeriodKey, PeriodDataset> = {
  quarter: {
    label: 'Q3 FY 2026–27',
    summary: {
      revenue: 1248500,
      expenses: 375200,
      netCashFlow: 873300,
      receivables: 142800,
    },
    points: [
      { label: 'Jul', revenue: 168000, expenses: 54000, cashFlow: 114000, receivables: 31000 },
      { label: 'Aug', revenue: 184500, expenses: 59200, cashFlow: 125300, receivables: 28000 },
      { label: 'Sep', revenue: 196000, expenses: 61500, cashFlow: 134500, receivables: 24500 },
      { label: 'Oct', revenue: 214000, expenses: 64800, cashFlow: 149200, receivables: 22100 },
      { label: 'Nov', revenue: 231000, expenses: 66200, cashFlow: 164800, receivables: 19800 },
      { label: 'Dec', revenue: 255000, expenses: 69500, cashFlow: 185500, receivables: 17400 },
    ],
  },
  month: {
    label: 'December 2026',
    summary: {
      revenue: 255000,
      expenses: 69500,
      netCashFlow: 185500,
      receivables: 48000,
    },
    points: [
      { label: 'W1', revenue: 52000, expenses: 15800, cashFlow: 36200, receivables: 14000 },
      { label: 'W2', revenue: 61500, expenses: 17200, cashFlow: 44300, receivables: 11500 },
      { label: 'W3', revenue: 68000, expenses: 18100, cashFlow: 49900, receivables: 12500 },
      { label: 'W4', revenue: 73500, expenses: 18400, cashFlow: 55100, receivables: 10000 },
    ],
  },
  year: {
    label: 'FY 2026–27 YTD',
    summary: {
      revenue: 2486000,
      expenses: 784500,
      netCashFlow: 1701500,
      receivables: 198400,
    },
    points: [
      { label: 'Apr', revenue: 240000, expenses: 82000, cashFlow: 158000, receivables: 42000 },
      { label: 'Jun', revenue: 295000, expenses: 94000, cashFlow: 201000, receivables: 39000 },
      { label: 'Aug', revenue: 352000, expenses: 111000, cashFlow: 241000, receivables: 36500 },
      { label: 'Oct', revenue: 445000, expenses: 142000, cashFlow: 303000, receivables: 31900 },
      { label: 'Nov', revenue: 524000, expenses: 164500, cashFlow: 359500, receivables: 26000 },
      { label: 'Dec', revenue: 630000, expenses: 191000, cashFlow: 439000, receivables: 23000 },
    ],
  },
};

export interface EditionOption {
  id: 'desktop' | 'multi-business';
  name: string;
  tagline: string;
  summary: string;
  highlights: string[];
  environment: string;
  availability: string;
  metrics: { label: string; value: string }[];
}

export const EDITIONS: EditionOption[] = [
  {
    id: 'desktop',
    name: 'Desktop Suite',
    tagline: 'Focused single-company workspace',
    summary: 'Built for everyday accounting, GST invoicing, inventory, and reporting with fast local responsiveness.',
    highlights: [
      'Accounting, invoicing, inventory & reports',
      'Offline-ready local workspace support',
      'Encrypted backup & restore workflows',
      'Fast keyboard-driven voucher entry',
    ],
    environment: 'Desktop Workspace',
    availability: 'Windows · Local Workspace',
    metrics: [
      { label: 'Companies', value: '1 Active' },
      { label: 'Storage', value: 'Local DB' },
      { label: 'Reporting', value: 'Full Suite' },
    ],
  },
  {
    id: 'multi-business',
    name: 'Multi-Business Suite',
    tagline: 'Consolidated control for growing groups',
    summary: 'Manage multiple firms, GST registrations, godowns, and separate ledgers inside one cohesive AARTHA suite.',
    highlights: [
      'Switch cleanly across business entities',
      'Separate GSTINs, series & chart of accounts',
      'Structured backup & export per company',
      'Unified financial visibility & controls',
    ],
    environment: 'Multi-Entity Workspace',
    availability: 'Desktop · Multi-Company',
    metrics: [
      { label: 'Companies', value: 'Multiple' },
      { label: 'Storage', value: 'Isolated' },
      { label: 'Reporting', value: 'Per Entity' },
    ],
  },
];
