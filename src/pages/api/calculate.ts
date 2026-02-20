import type { NextApiRequest, NextApiResponse } from 'next'
import { z } from 'zod'
import { prisma } from '../../lib/prisma'
import { calculateMortgage } from '../../lib/mortgage'

const bodySchema = z.object({
  salary: z.number().positive(),
  deposit: z.number().min(0),
  interestRate: z.number().min(0),
  termYears: z.number().int().min(1),
  overpayment: z.number().min(0).optional(),
  propertyPrice: z.number().min(0).optional(),
})

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  try {
    const parsed = bodySchema.parse(req.body)
    const rule = await prisma.affordabilityRule.findFirst()
    const multiplier = rule?.salaryMultiplier ?? 4.5

    const result = calculateMortgage({ ...parsed, salaryMultiplier: multiplier })

    // persist calculation (no auth in this starter)
    await prisma.calculation.create({
      data: {
        salary: parsed.salary,
        deposit: parsed.deposit,
        interestRate: parsed.interestRate,
        termYears: parsed.termYears,
        overpayment: parsed.overpayment ?? 0,
        propertyPrice: result.maxAffordablePrice,
        loanAmount: result.loanAmount,
        monthlyPayment: result.monthlyPayment,
        interestSaved: result.interestSaved,
        monthsSaved: result.monthsSaved,
      },
    })

    return res.json(result)
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors })
    }
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
