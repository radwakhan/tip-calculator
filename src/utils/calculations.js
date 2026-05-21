export function calculateTotals(bill, tip, people) {
  const billAmount = Number(bill)
  const tipPercent = Number(tip)
  const peopleCount = Number(people)

  if (
    isNaN(billAmount) ||
    isNaN(tipPercent) ||
    isNaN(peopleCount)
  ) {
    return null
  }

  if (
    billAmount <= 0 ||
    peopleCount < 1
  ) {
    return null
  }

  const tipAmount =
    (billAmount * tipPercent) / 100

  const grandTotal =
    billAmount + tipAmount

  const perPerson =
    grandTotal / peopleCount

  return {
    tipAmount,
    grandTotal,
    perPerson,
  }
}