const invoices = [
  {
    id: 1,
    invoiceNumber: "INV-2025-001",
    customer: {
      name: "علی رضایی",
      phone: "09121234567",
      email: "ali@example.com",
      address: "تهران، خیابان آزادی، پلاک 12",
    },
    items: [
      { id: 1, name: "لپ‌تاپ Dell XPS 13", quantity: 1, price: 45000000 },
      { id: 2, name: "ماوس Logitech MX Master", quantity: 2, price: 2500000 },
    ],
    discount: 500000,
    tax: 0.09,
    status: "پرداخت شده",
    issueDate: "2025-12-20",
    dueDate: "2025-12-30",
    notes: "ارسال فوری",
  },
  {
    id: 2,
    invoiceNumber: "INV-2025-002",
    customer: {
      name: "مریم احمدی",
      phone: "09351234567",
      email: "maryam@example.com",
      address: "مشهد، بلوار وکیل‌آباد، پلاک 45",
    },
    items: [
      { id: 1, name: "گوشی iPhone 15 Pro", quantity: 1, price: 65000000 },
      { id: 2, name: "کاور سیلیکونی", quantity: 1, price: 500000 },
      { id: 3, name: "گلس ضدخش", quantity: 2, price: 300000 },
    ],
    discount: 0,
    tax: 0.09,
    status: "در انتظار پرداخت",
    issueDate: "2025-12-22",
    dueDate: "2026-01-05",
    notes: "پرداخت هنگام تحویل",
  },
];

export default invoices;
