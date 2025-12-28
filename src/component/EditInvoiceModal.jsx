import { useEffect, useState } from "react";

function EditInvoiceModal({ invoice, onClose, onSave }) {
  const [editedInvoice, setEditedInvoice] = useState(invoice);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // همگام‌سازی مودال با prop
  useEffect(() => {
    setEditedInvoice(invoice);
  }, [invoice]);

  if (!invoice) return null;

  // هندل‌کردن تغییرات مشتری
  const handleCustomerChange = (field, value) => {
    setEditedInvoice((prev) => ({
      ...prev,
      customer: { ...prev.customer, [field]: value },
    }));
  };

  // هندل‌کردن آیتم‌ها
  const handleItemChange = (id, field, value) => {
    setEditedInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  // حذف آیتم
  const removeItem = (id) => {
    setEditedInvoice((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  // افزودن آیتم
  const addItem = () => {
    const newItem = { id: Date.now(), name: "", quantity: 1, price: 0 };
    setEditedInvoice((prev) => ({ ...prev, items: [...prev.items, newItem] }));
  };

  // ذخیره
  const handleSave = async () => {
    try {
      setError("");
      setSaving(true);

      // اعتبارسنجی ساده
      if (!editedInvoice?.id) throw new Error("شناسه فاکتور نامعتبر است.");
      if (!editedInvoice.customer?.name) throw new Error("نام مشتری را وارد کنید.");
      if (!editedInvoice.invoiceNumber) throw new Error("شماره فاکتور را وارد کنید.");

      // نرمال‌سازی مقادیر عددی
      const normalized = {
        ...editedInvoice,
        items: (editedInvoice.items || []).map((i) => ({
          ...i,
          quantity: Number(i.quantity) || 0,
          price: Number(i.price) || 0,
        })),
      };

      
      if (typeof onSave !== "function") {
        throw new Error("تابع ذخیره (onSave) به EditInvoiceModal پاس داده نشده است.");
      }

      await onSave(normalized); 

      setSaving(false);
      onClose();
    } catch (e) {
      setSaving(false);
      setError(e.message || "خطا در ذخیره فاکتور");
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white text-black p-6 rounded-lg shadow-xl w-[640px] max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-bold mb-4 border-b pb-2 text-blue-600">
          ویرایش فاکتور {invoice.invoiceNumber}
        </h3>

        
        {error && (
          <div className="mb-3 p-2 rounded border border-red-300 bg-red-50 text-red-700 text-sm">
            {error}
          </div>
        )}

        
        <div className="space-y-3 mb-6">
          <input
            type="text"
            value={editedInvoice.customer?.name || ""}
            onChange={(e) => handleCustomerChange("name", e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="نام مشتری"
          />
          <input
            type="text"
            value={editedInvoice.customer?.phone || ""}
            onChange={(e) => handleCustomerChange("phone", e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="شماره تماس"
          />
          <input
            type="text"
            value={editedInvoice.customer?.email || ""}
            onChange={(e) => handleCustomerChange("email", e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="ایمیل"
          />
          <input
            type="text"
            value={editedInvoice.customer?.address || ""}
            onChange={(e) => handleCustomerChange("address", e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="آدرس"
          />
          <input
            type="text"
            value={editedInvoice.invoiceNumber || ""}
            onChange={(e) =>
              setEditedInvoice((prev) => ({ ...prev, invoiceNumber: e.target.value }))
            }
            className="w-full p-2 border rounded"
            placeholder="شماره فاکتور"
          />
        </div>

        
        <h4 className="text-md font-semibold mb-2">🛒 آیتم‌ها</h4>
        {(editedInvoice.items || []).map((item) => (
          <div key={item.id} className="grid grid-cols-12 gap-2 mb-2 items-center">
            <input
              type="text"
              value={item.name}
              onChange={(e) => handleItemChange(item.id, "name", e.target.value)}
              className="col-span-6 p-2 border rounded"
              placeholder="نام کالا"
            />
            <input
              type="number"
              value={item.quantity}
              onChange={(e) =>
                handleItemChange(item.id, "quantity", Number(e.target.value))
              }
              className="col-span-2 p-2 border rounded"
              placeholder="تعداد"
              min={0}
            />
            <input
              type="number"
              value={item.price}
              onChange={(e) =>
                handleItemChange(item.id, "price", Number(e.target.value))
              }
              className="col-span-3 p-2 border rounded"
              placeholder="قیمت"
              min={0}
            />
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="col-span-1 px-2 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              title="حذف آیتم"
            >
              ✖
            </button>
          </div>
        ))}

        <div className="mt-3">
          <button
            type="button"
            onClick={addItem}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            ➕ اضافه کردن آیتم
          </button>
        </div>

        
        <div className="mt-4 p-3 bg-gray-50 rounded border text-sm">
          <p>
            مجموع آیتم‌ها:{" "}
            {editedInvoice.items?.reduce(
              (sum, i) => sum + (Number(i.quantity) || 0) * (Number(i.price) || 0),
              0
            )?.toLocaleString() || 0}{" "}
            تومان
          </p>
        </div>

        
        <div className="flex justify-end gap-2 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
          >
            بستن
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className={`px-4 py-2 rounded shadow text-white ${
              saving ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {saving ? "در حال ذخیره..." : "ذخیره"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditInvoiceModal;
