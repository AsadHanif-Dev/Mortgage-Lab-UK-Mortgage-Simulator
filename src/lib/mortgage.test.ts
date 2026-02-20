import { describe, it, expect } from 'vitest'
import { calculateMortgage } from './mortgage'

describe('calculateMortgage', () => {
  it('calculates monthly payment and schedules', () => {
    const result = calculateMortgage({
      salary: 50000,
      deposit: 20000,
      interestRate: 3.5,
      termYears: 25,
      overpayment: 100,
      salaryMultiplier: 4.5,
    })

    expect(result.maxAffordablePrice).toBe(225000)
    expect(result.loanAmount).toBe(205000)
    expect(result.monthlyPayment).toBeGreaterThan(0)
    expect(result.amortizationSchedule.length).toBeGreaterThan(0)
  })

  it('reduces term with overpayment', () => {
    const base = calculateMortgage({
      salary: 60000,
      deposit: 10000,
      interestRate: 4,
      termYears: 30,
      salaryMultiplier: 4.5,
    })
    const over = calculateMortgage({
      salary: 60000,
      deposit: 10000,
      interestRate: 4,
      termYears: 30,
      overpayment: 200,
      salaryMultiplier: 4.5,
    })
    expect(over.amortizationSchedule.length).toBe(base.amortizationSchedule.length)
    expect(over.overpaymentSchedule.length).toBeLessThan(base.amortizationSchedule.length)
  })
})
