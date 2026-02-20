import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const existing = await prisma.affordabilityRule.findFirst()
  if (!existing) {
    await prisma.affordabilityRule.create({ data: { salaryMultiplier: 4.5 } })
    console.log('Seeded affordability rule with multiplier 4.5')
  } else {
    console.log('Affordability rule already exists')
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
