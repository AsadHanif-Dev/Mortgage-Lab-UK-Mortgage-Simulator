export type AmortRow = {
  month: number
  payment: number
  principal: number
  interest: number
  balance: number
}

export type CalculationInput = {
  salary: number
  deposit: number
  interestRate: number
  termYears: number
  overpayment?: number
  propertyPrice?: number
}

export type CalculationResult = {
  maxAffordablePrice: number
  loanAmount: number
  monthlyPayment: number
  amortizationSchedule: AmortRow[]
  overpaymentSchedule: AmortRow[]
  interestSaved: number
  monthsSaved: number
}

function monthlyPayment(loanAmount: number, annualRate: number, termYears: number) {
  const r = annualRate / 12 / 100
  const n = termYears * 12
  if (r === 0) return loanAmount / n
  const payment = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  return payment
}

export function buildAmortization(loanAmount: number, annualRate: number, monthlyPay: number) {
  const r = annualRate / 12 / 100
  let balance = loanAmount
  const schedule: AmortRow[] = []
  let month = 0
  while (balance > 0.005 && month < 1000 * 12) {
    month++
    const interest = balance * r
    let principal = monthlyPay - interest
    if (principal > balance) principal = balance
    balance = Math.max(0, balance - principal)
    schedule.push({ month, payment: principal + interest, principal, interest, balance })
    if (schedule.length > 1000 * 12) break
  }
  return schedule
}

export function calculateMortgage(input: CalculationInput & { salaryMultiplier: number }): CalculationResult {
  const multiplier = input.salaryMultiplier
  const maxAffordablePrice = Math.round(input.salary * multiplier)
  const propertyPrice = input.propertyPrice ?? maxAffordablePrice
  const loanAmount = Math.max(0, propertyPrice - input.deposit)
  const baseMonthly = monthlyPayment(loanAmount, input.interestRate, input.termYears)

  const amortizationSchedule = buildAmortization(loanAmount, input.interestRate, baseMonthly)

  const overpayment = input.overpayment ?? 0
  let overpaymentSchedule: AmortRow[] = []
  let interestSaved = 0
  let monthsSaved = 0

  if (overpayment > 0) {
    const monthlyWithOver = baseMonthly + overpayment
    overpaymentSchedule = buildAmortization(loanAmount, input.interestRate, monthlyWithOver)
    const originalTotalInterest = amortizationSchedule.reduce((s, r) => s + r.interest, 0)
    const newTotalInterest = overpaymentSchedule.reduce((s, r) => s + r.interest, 0)
    interestSaved = Math.max(0, originalTotalInterest - newTotalInterest)
    monthsSaved = Math.max(0, amortizationSchedule.length - overpaymentSchedule.length)
  }

  return {
    maxAffordablePrice,
    loanAmount,
    monthlyPayment: Math.round(baseMonthly * 100) / 100,
    amortizationSchedule,
    overpaymentSchedule,
    interestSaved: Math.round(interestSaved * 100) / 100,
    monthsSaved,
  }
}
