/**
 * Calculate invoice totals.
 * The rate stored per item is GST-inclusive (as in the sample invoice).
 * lineTotal = rate * units - discount  (inclusive of GST, shown in the table)
 * netAmount = sum of lineTotals        (what the client pays)
 * totalAmount = netAmount / (1 + GST%) (pre-tax base, shown as "Total Amount")
 */
export function calculateTotals(items, cgstRate, sgstRate) {
  const itemsWithTotals = items.map((item) => ({
    ...item,
    lineTotal: parseFloat(
      (item.rate * item.units - item.discount).toFixed(2)
    ),
  }))

  const netAmount = parseFloat(
    itemsWithTotals.reduce((sum, i) => sum + i.lineTotal, 0).toFixed(2)
  )

  const divisor = 1 + (cgstRate + sgstRate) / 100
  const totalAmount = parseFloat((netAmount / divisor).toFixed(2))
  const cgst = parseFloat((totalAmount * (cgstRate / 100)).toFixed(2))
  const sgst = parseFloat((totalAmount * (sgstRate / 100)).toFixed(2))

  return { itemsWithTotals, totalAmount, cgst, sgst, netAmount }
}

/** Format a number to Indian locale with 2 decimal places. */
export function formatAmount(amount) {
  return Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

/** Convert a numeric amount to words (Indian numbering system). */
export function amountToWords(amount) {
  const rupees = Math.floor(amount)
  const paise = Math.round((amount - rupees) * 100)

  let words = 'Rupees ' + numberToWords(rupees)
  if (paise > 0) {
    words += ' and ' + numberToWords(paise) + ' Paise'
  }
  return words + ' only.'
}

function numberToWords(num) {
  if (num === 0) return 'Zero'
  if (num < 0) return 'Minus ' + numberToWords(-num)

  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen',
  ]
  const tensWords = [
    '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty',
    'Sixty', 'Seventy', 'Eighty', 'Ninety',
  ]

  function below100(n) {
    if (n < 20) return ones[n]
    return tensWords[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '')
  }

  function below1000(n) {
    if (n < 100) return below100(n)
    return (
      ones[Math.floor(n / 100)] +
      ' Hundred' +
      (n % 100 ? ' ' + below100(n % 100) : '')
    )
  }

  const crore = Math.floor(num / 10000000)
  num = num % 10000000
  const lakh = Math.floor(num / 100000)
  num = num % 100000
  const thousand = Math.floor(num / 1000)
  const remainder = num % 1000

  let result = ''
  if (crore) result += below1000(crore) + ' Crore '
  if (lakh) result += below100(lakh) + ' Lakh '
  if (thousand) result += below100(thousand) + ' Thousand '
  if (remainder) result += below1000(remainder)

  return result.trim()
}
