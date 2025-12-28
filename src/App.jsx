import { useState, useEffect } from "react";
import InvoiceList from "./component/InvoiceList";
import InvoiceDetail from "./component/InvoiceDetail";
import EditInvoiceModal from "./component/EditInvoiceModal";
import NewInvoiceModal from "./component/NewInvoiceModal";

function App() {
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/invoices")
      .then((res) => res.json())
      .then((data) => setInvoices(data))
      .catch((err) => console.error("خطا در گرفتن داده‌ها:", err));
  }, []);

  const addInvoice = async (newInvoice) => {
    try {
      const res = await fetch("http://localhost:3001/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newInvoice),
      });
      const data = await res.json();
      setInvoices((prev) => [...prev, data]);
      setSelectedInvoice(data);
      setIsCreating(false);
    } catch (err) {
      console.error("خطا در ایجاد فاکتور:", err);
    }
  };

  const updateInvoice = async (updatedInvoice) => {
    try {
      const res = await fetch(`http://localhost:3001/invoices/${updatedInvoice.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedInvoice),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`خطا در سرور: ${res.status} ${res.statusText} - ${text}`);
      }

      const data = await res.json();
      setInvoices((prev) => prev.map((inv) => (inv.id === data.id ? data : inv)));
      setSelectedInvoice(data);
      setIsEditing(false);
      return data;
    } catch (err) {
      console.error("خطا در ذخیره فاکتور:", err);
      throw err;
    }
  };

  const deleteInvoice = async (id) => {
    try {
      await fetch(`http://localhost:3001/invoices/${id}`, { method: "DELETE" });
      setInvoices((prev) => prev.filter((inv) => inv.id !== id));
      setSelectedInvoice(null);
    } catch (err) {
      console.error("خطا در حذف فاکتور:", err);
    }
  };

  
  const filteredInvoices = invoices.filter((inv) => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return true;
    const customerName = (inv.customer?.name || "").toLowerCase();
    return customerName.includes(term);
  });

  return (
    <div className="min-h-screen w-screen flex flex-col bg-white text-black">
      <header className="bg-blue-700 text-white shadow-md p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">پنل مدیریت فاکتورها</h1>
        <div className="flex gap-4 items-center">
          <div className="relative w-64">
            <input
              type="text"
              placeholder="جستجو بر اساس نام مشتری..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-2 pl-10 rounded-lg focus:ring-2 focus:ring-blue-300 text-black"
            />
            <span className="absolute left-3 top-2.5 text-gray-200">🔍</span>
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="px-4 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700"
          >
            ➕ ثبت فاکتور
          </button>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <InvoiceList invoices={filteredInvoices} onSelect={setSelectedInvoice} />
        <InvoiceDetail
          invoice={selectedInvoice}
          onEdit={() => setIsEditing(true)}
          onDelete={deleteInvoice}
        />
      </main>

      {isEditing && selectedInvoice && (
        <EditInvoiceModal
          invoice={selectedInvoice}
          onClose={() => setIsEditing(false)}
          onSave={updateInvoice}
        />
      )}

      {isCreating && (
        <NewInvoiceModal
          onClose={() => setIsCreating(false)}
          onSave={addInvoice}
        />
      )}
    </div>
  );
}

export default App;
