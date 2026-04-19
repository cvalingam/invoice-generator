import React, { useMemo, useEffect, useRef } from 'react'
import JsBarcode from 'jsbarcode'
import { QRCodeSVG } from 'qrcode.react'
import { calculateTotals, formatAmount, amountToWords } from '../utils/helpers'
import './Invoice.css'

export default function Invoice({ data, invoiceRef }) {
  const { itemsWithTotals, totalAmount, cgst, sgst, netAmount } = useMemo(
    () => calculateTotals(data.items, data.cgstRate, data.sgstRate),
    [data.items, data.cgstRate, data.sgstRate]
  )

  const wordsText = amountToWords(netAmount)

  const qrValue = `upi://pay?pa=${data.accountNo}&pn=${encodeURIComponent(data.bankHolderName)}&cu=INR`

  return (
    <div ref={invoiceRef} className="invoice">
      {/* ── Title ── */}
      <div className="inv-title">INVOICE</div>

      {/* ── To Section ── */}
      <div className="inv-to-section">
        <div className="inv-to-label">To</div>
        <div className="inv-to-content">
          <div className="inv-client">
            <div className="inv-client-name">{data.clientName}</div>
            {data.clientAddressLine1 && (
              <div className="inv-client-addr">{data.clientAddressLine1}</div>
            )}
            {data.clientAddressLine2 && (
              <div className="inv-client-addr">{data.clientAddressLine2}</div>
            )}
            {data.clientAddressLine3 && (
              <div className="inv-client-addr">{data.clientAddressLine3}</div>
            )}
            {data.clientAddressLine4 && (
              <div className="inv-client-addr">{data.clientAddressLine4}</div>
            )}
          </div>
          <div className="inv-meta">
            <div className="inv-meta-row">
              <span className="inv-meta-key">Invoice No</span>
              <span className="inv-meta-sep">:</span>
              <span className="inv-meta-val">{data.invoiceNo}</span>
            </div>
            <div className="inv-meta-row">
              <span className="inv-meta-key">Invoice Date</span>
              <span className="inv-meta-sep">:</span>
              <span className="inv-meta-val">{data.invoiceDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Items Table ── */}
      <table className="inv-table">
        <thead>
          <tr>
            <th className="col-ord">Ord.No./Date</th>
            <th className="col-form">O.Form.No</th>
            <th className="col-product">Product Name</th>
            <th className="col-notation">Notation</th>
            <th className="col-units">Units</th>
            <th className="col-rate">Rate</th>
            <th className="col-discount">Discount</th>
            <th className="col-total">Total(₹)</th>
          </tr>
        </thead>
        <tbody>
          {itemsWithTotals.map((item) => (
            <React.Fragment key={item.id}>
              <tr>
                <td>
                  <div>{item.ordNo}</div>
                  <div>{item.ordDate}</div>
                </td>
                <td className="text-center">{item.oFormNo}</td>
                <td>{item.productName}</td>
                <td className="text-center notation-cell">
                  <div className="notation-top">{item.notationTop}</div>
                  <div className="notation-divider" />
                  <div className="notation-bottom">{item.notationBottom}</div>
                </td>
                <td className="text-center">{item.units}</td>
                <td className="text-right">{formatAmount(item.rate)}</td>
                <td className="text-right">{formatAmount(item.discount)}</td>
                <td className="text-right">{formatAmount(item.lineTotal)}</td>
              </tr>
              {item.patient && (
                <tr>
                  <td className="patient-empty-cell"></td>
                  <td colSpan={7} className="patient-row">
                    Patient :{item.patient}
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
          {/* Fill empty rows to maintain table height */}
          {itemsWithTotals.length < 3 &&
            Array.from({ length: 3 - itemsWithTotals.length }).map((_, i) => (
              <tr key={`empty-${i}`} className="empty-row">
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* ── Totals Area ── */}
      <div className="inv-totals-area">
        <table className="inv-totals-table">
          <tbody>
            <tr>
              <td className="totals-label">Total Amount</td>
              <td className="totals-value">{formatAmount(totalAmount)}</td>
            </tr>
            <tr>
              <td className="totals-label">CGST@{data.cgstRate}%</td>
              <td className="totals-value">{formatAmount(cgst)}</td>
            </tr>
            <tr>
              <td className="totals-label">SGST@{data.sgstRate}%</td>
              <td className="totals-value">{formatAmount(sgst)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ── Amount in Words + Net Amount ── */}
      <div className="inv-amount-row">
        <div className="inv-amount-words">
          Amount in words: {wordsText}
        </div>
        <div className="inv-net-amount">
          <span className="net-label">Net Amount</span>
          <span className="net-value">{formatAmount(netAmount)}</span>
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="inv-footer">This is the computer generated invoice.</div>
    </div>
  )
}

function BarcodeDisplay({ value }) {
  const svgRef = useRef(null)

  useEffect(() => {
    if (svgRef.current && value) {
      try {
        JsBarcode(svgRef.current, value, {
          format: 'CODE128',
          width: 1.2,
          height: 46,
          displayValue: false,
          margin: 2,
        })
      } catch {
        // Invalid barcode value; silently ignore
      }
    }
  }, [value])

  return <svg ref={svgRef} className="barcode-svg" />
}
