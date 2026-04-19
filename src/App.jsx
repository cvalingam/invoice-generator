import { useState, useRef } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import Invoice from './components/Invoice'
import InvoiceForm from './components/InvoiceForm'
import './App.css'

const initialData = {
  // Company
  companyName: 'Dantech Digital Dental Solutions Pvt Ltd',
  companyAddressLine1: 'Raj Tower, Old No.31, New No. 15,',
  companyAddressLine2: 'Whites Lane, Whites Road, Royapettah,',
  companyAddressLine3: 'Chennai - 600014',
  companyPhone: '8925852381',
  companyMobile: '',
  companyEmail: 'accounts@dantechdentallab.com',
  // Invoice meta
  invoiceNo: 'DDL25-26/4497',
  invoiceDate: '18-Mar-26',
  cgstRate: 2.5,
  sgstRate: 2.5,
  // Client
  clientName: 'M/s.Skin Klove Dental and Cosmetic Clinic',
  clientAddressLine1: 'New No.1, Old No.5, Nanganallur 5th Main Road, 47th St,',
  clientAddressLine2: 'opposite Jaigopal Garodia Government Girls School,',
  clientAddressLine3: 'Nanganallur,',
  clientAddressLine4: 'Chennai - 600061.',
  // Items (rate is GST-inclusive)
  items: [
    {
      id: 1,
      ordNo: 'DDL25-26/10643',
      ordDate: '16-Mar-26',
      oFormNo: '21572',
      productName: 'Zirconia Economy',
      notationTop: '1',
      notationBottom: '',
      units: 1,
      rate: 2090.0,
      discount: 0.0,
      patient: 'SHIVALI',
    },
  ],
  // Bank
  bankHolderName: 'Dantech Digital Dental Solutions Pvt Ltd',
  bankName: 'HDFC Bank',
  accountNo: '99904414141414',
  ifsc: 'HDFC0001097',
  branch: 'R.K.Salai.',
}

export default function App() {
  const [data, setData] = useState(initialData)
  const [downloading, setDownloading] = useState(false)
  const invoiceRef = useRef(null)

  const handleDownloadPDF = async () => {
    if (!invoiceRef.current) return
    setDownloading(true)
    try {
      const canvas = await html2canvas(invoiceRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`invoice-${data.invoiceNo}.pdf`)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Invoice Generator</h1>
        <button
          className="download-btn"
          onClick={handleDownloadPDF}
          disabled={downloading}
        >
          {downloading ? 'Generating…' : '⬇ Download PDF'}
        </button>
      </header>

      <div className="app-body">
        <aside className="form-panel">
          <InvoiceForm data={data} onChange={setData} />
        </aside>
        <main className="preview-panel">
          <div className="preview-label">Live Preview</div>
          <Invoice data={data} invoiceRef={invoiceRef} />
        </main>
      </div>
    </div>
  )
}
