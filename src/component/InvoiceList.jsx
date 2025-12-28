function InvoiceList({ invoices, onSelect }) {
  return (
    <aside className="w-1/4 h-full overflow-y-auto bg-white text-black shadow-lg p-4 border-r">
      <h2 className="text-lg font-semibold mb-4">📑 فاکتورها</h2>
      <div className="space-y-3">
        {invoices.map((inv) => (
          <div
            key={inv.id}
            onClick={() => onSelect(inv)}
            className="p-3 rounded-lg border hover:shadow-md cursor-pointer transition bg-gray-50 hover:bg-blue-50"
          >
            <p className="font-bold text-blue-600">{inv.invoiceNumber}</p>
            <p className="text-sm">{inv.customer.name}</p>
            <p className="text-xs">{inv.status}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default InvoiceList;
