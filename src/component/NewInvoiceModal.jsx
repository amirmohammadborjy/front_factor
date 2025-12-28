import { useState } from "react";

function NewInvoiceModal({ onClose, onSave }) {
  const [newInvoice, setNewInvoice] = useState({
    invoiceNumber: "",
    customer: { name: "", phone: "", email: "", address: "" },
    items: [],
    discount: 0,
    tax: 0.09,
    status: "در انتظار پرداخت",
  });

  
  const handleCustomerChange = (field, value) => {
    setNewInvoice({
      ...newInvoice,
      customer: { ...newInvoice.customer, [field]: value },
    });
  };

  
  const handleItemChange = (id, field, value) => {
    setNewInvoice({
      ...newInvoice,
      items: newInvoice.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  
  const removeItem = (id) => {
    setNewInvoice({
      ...newInvoice,
      items: newInvoice.items.filter((item) => item.id !== id),
    });
  };

  
  const addItem = () => {
    const newItem = {
      id: Date.now(),
      name: "",
      quantity: 1,
      price: 0,
    };
    setNewInvoice({
      ...newInvoice,
      items: [...newInvoice.items, newItem],
    });
  };

  const handleSave = () => {
    if (!newInvoice.invoiceNumber || !newInvoice.customer.name) {
      alert("لطفاً شماره فاکتور و نام مشتری را وارد کنید");
      return;
    }
    onSave(newInvoice);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white text-black p-6 rounded-lg shadow-xl w-[600px] max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-bold mb-4 border-b pb-2 text-blue-600">
          ثبت فاکتور جدید
        </h3>

        
        <div className="space-y-3 mb-6">
          <input
            type="text"
            value={newInvoice.invoiceNumber}
            onChange={(e) =>
              setNewInvoice({ ...newInvoice, invoiceNumber: e.target.value })
            }
            className="w-full p-2 border rounded"
            placeholder="شماره فاکتور"
          />
          <input
            type="text"
            value={newInvoice.customer.name}
            onChange={(e) => handleCustomerChange("name", e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="نام مشتری"
          />
          <input
            type="text"
            value={newInvoice.customer.phone}
            onChange={(e) => handleCustomerChange("phone", e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="شماره تماس"
          />
          <input
            type="text"
            value={newInvoice.customer.email}
            onChange={(e) => handleCustomerChange("email", e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="ایمیل"
          />
          <input
            type="text"
            value={newInvoice.customer.address}
            onChange={(e) => handleCustomerChange("address", e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="آدرس"
          />
        </div>

        {/* مدیریت آیتم‌ها */}
        <h4 className="text-md font-semibold mb-2">🛒 آیتم‌ها</h4>
        {newInvoice.items.map((item) => (
          <div key={item.id} className="grid grid-cols-3 gap-2 mb-2 items-center">
            <input
              type="text"
              value={item.name}
              onChange={(e) => handleItemChange(item.id, "name", e.target.value)}
              className="p-2 border rounded"
              placeholder="نام کالا"
            />
            <input
              type="number"
              value={item.quantity}
              onChange={(e) =>
                handleItemChange(item.id, "quantity", e.target.value)
              }
              className="p-2 border rounded"
              placeholder="تعداد"
            />
            <input
              type="number"
              value={item.price}
              onChange={(e) =>
                handleItemChange(item.id, "price", e.target.value)
              }
              className="p-2 border rounded"
              placeholder="قیمت"
            />
            <button
              onClick={() => removeItem(item.id)}
              className="col-span-3 mt-1 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              حذف
            </button>
          </div>
        ))}

        <button
          onClick={addItem}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          ➕ اضافه کردن آیتم
        </button>

        {/* دکمه‌ها */}
        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
          >
            بستن
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700"
          >
            ذخیره
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewInvoiceModal;
