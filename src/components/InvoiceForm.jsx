import './InvoiceForm.css'

export default function InvoiceForm({ data, onChange }) {
  const update = (field, value) =>
    onChange((prev) => ({ ...prev, [field]: value }))

  const updateItem = (id, field, rawValue) => {
    const numFields = ['units', 'rate', 'discount']
    const value = numFields.includes(field)
      ? parseFloat(rawValue) || 0
      : rawValue
    onChange((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }))
  }

  const addItem = () => {
    const newId = Math.max(...data.items.map((i) => i.id), 0) + 1
    onChange((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: newId,
          ordNo: '',
          ordDate: '',
          oFormNo: '',
          productName: '',
          notationTop: '',
          notationBottom: '',
          units: 1,
          rate: 0,
          discount: 0,
          patient: '',
        },
      ],
    }))
  }

  const removeItem = (id) =>
    onChange((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }))

  return (
    <form className="invoice-form" onSubmit={(e) => e.preventDefault()}>
      {/* Invoice Details */}
      <section className="form-section">
        <h3>Invoice Details</h3>
        <div className="field-row">
          <Field label="Invoice No">
            <input
              value={data.invoiceNo}
              onChange={(e) => update('invoiceNo', e.target.value)}
            />
          </Field>
          <Field label="Invoice Date">
            <input
              value={data.invoiceDate}
              onChange={(e) => update('invoiceDate', e.target.value)}
            />
          </Field>
        </div>
        <div className="field-row">
          <Field label="CGST Rate (%)">
            <input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={data.cgstRate}
              onChange={(e) => update('cgstRate', parseFloat(e.target.value) || 0)}
            />
          </Field>
          <Field label="SGST Rate (%)">
            <input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={data.sgstRate}
              onChange={(e) => update('sgstRate', parseFloat(e.target.value) || 0)}
            />
          </Field>
        </div>
      </section>

      {/* Bill To */}
      <section className="form-section">
        <h3>Bill To</h3>
        <Field label="Client Name">
          <input
            value={data.clientName}
            onChange={(e) => update('clientName', e.target.value)}
          />
        </Field>
        <Field label="Address Line 1">
          <input
            value={data.clientAddressLine1}
            onChange={(e) => update('clientAddressLine1', e.target.value)}
          />
        </Field>
        <Field label="Address Line 2">
          <input
            value={data.clientAddressLine2}
            onChange={(e) => update('clientAddressLine2', e.target.value)}
          />
        </Field>
        <Field label="Address Line 3">
          <input
            value={data.clientAddressLine3}
            onChange={(e) => update('clientAddressLine3', e.target.value)}
          />
        </Field>
        <Field label="Address Line 4">
          <input
            value={data.clientAddressLine4}
            onChange={(e) => update('clientAddressLine4', e.target.value)}
          />
        </Field>
      </section>

      {/* Line Items */}
      <section className="form-section">
        <h3>Line Items</h3>
        {data.items.map((item, index) => (
          <div key={item.id} className="item-block">
            <div className="item-header">
              <span>Item {index + 1}</span>
              {data.items.length > 1 && (
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              )}
            </div>
            <div className="field-row">
              <Field label="Order No">
                <input
                  value={item.ordNo}
                  onChange={(e) => updateItem(item.id, 'ordNo', e.target.value)}
                />
              </Field>
              <Field label="Order Date">
                <input
                  value={item.ordDate}
                  onChange={(e) => updateItem(item.id, 'ordDate', e.target.value)}
                />
              </Field>
            </div>
            <div className="field-row">
              <Field label="O.Form No">
                <input
                  value={item.oFormNo}
                  onChange={(e) => updateItem(item.id, 'oFormNo', e.target.value)}
                />
              </Field>
              <Field label="Product Name">
                <input
                  value={item.productName}
                  onChange={(e) => updateItem(item.id, 'productName', e.target.value)}
                />
              </Field>
            </div>
            <div className="field-row">
              <Field label="Notation (Upper)">
                <input
                  value={item.notationTop}
                  onChange={(e) => updateItem(item.id, 'notationTop', e.target.value)}
                />
              </Field>
              <Field label="Notation (Lower)">
                <input
                  value={item.notationBottom}
                  onChange={(e) =>
                    updateItem(item.id, 'notationBottom', e.target.value)
                  }
                />
              </Field>
            </div>
            <Field label="Patient Name">
              <input
                value={item.patient}
                onChange={(e) => updateItem(item.id, 'patient', e.target.value)}
              />
            </Field>
            <div className="field-row">
              <Field label="Units">
                <input
                  type="number"
                  min="1"
                  value={item.units}
                  onChange={(e) => updateItem(item.id, 'units', e.target.value)}
                />
              </Field>
              <Field label="Rate (₹, incl. GST)">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={item.rate}
                  onChange={(e) => updateItem(item.id, 'rate', e.target.value)}
                />
              </Field>
              <Field label="Discount (₹)">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={item.discount}
                  onChange={(e) => updateItem(item.id, 'discount', e.target.value)}
                />
              </Field>
            </div>
          </div>
        ))}
        <button type="button" className="add-btn" onClick={addItem}>
          + Add Item
        </button>
      </section>


    </form>
  )
}

function Field({ label, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  )
}
