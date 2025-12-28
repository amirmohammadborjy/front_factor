function InvoiceDetail({ invoice, onEdit, onDelete }) {
  if (!invoice) {
    return (
      <section className="w-3/4 h-full flex items-center justify-center text-gray-500">
        لطفاً یک فاکتور انتخاب کنید
      </section>
    );
  }

  return (
    <section className="w-3/4 h-full overflow-y-auto p-6 bg-white text-black">
      <div className="shadow-xl rounded-lg p-6">
        <h2 className="text-xl font-bold text-blue-600 mb-4">
          جزئیات فاکتور {invoice.invoiceNumber}
        </h2>

        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <p><span className="font-semibold">👤 مشتری:</span> {invoice.customer.name}</p>
          <p><span className="font-semibold">📞 تلفن:</span> {invoice.customer.phone}</p>
          <p><span className="font-semibold">✉️ ایمیل:</span> {invoice.customer.email}</p>
          <p><span className="font-semibold">📍 آدرس:</span> {invoice.customer.address}</p>
        </div>

        
        <h3 className="text-lg font-semibold mb-2">🛒 آیتم‌ها</h3>
        <table className="w-full border-collapse mb-4 text-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">نام کالا</th>
              <th className="p-2 border">تعداد</th>
              <th className="p-2 border">قیمت</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="p-2 border">{item.name}</td>
                <td className="p-2 border">{item.quantity}</td>
                <td className="p-2 border">{item.price.toLocaleString()} تومان</td>
              </tr>
            ))}
          </tbody>
        </table>

        
        <div className="flex gap-2 mt-6">
          <button
            onClick={onEdit}
            className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
          >
            ✏️ ویرایش
          </button>
          <button
            onClick={() => onDelete(invoice.id)}
            className="px-4 py-2 bg-red-600 text-white rounded shadow hover:bg-red-700"
          >
            🗑️ حذف
          </button>
        </div>
      </div>
    </section>
  );
}

export default InvoiceDetail;
