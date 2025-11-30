import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const acomodacoes = [
    { nome: 'Solteiro Simples', camaSolteiro: 1, camaCasal: 0, suite: 1, climatizacao: true, garagem: 0 },
    { nome: 'Solteiro Mais', camaSolteiro: 1, camaCasal: 0, suite: 1, climatizacao: true, garagem: 1 },
    { nome: 'Casal Simples', camaSolteiro: 0, camaCasal: 1, suite: 1, climatizacao: true, garagem: 1 },
    { nome: 'Família Simples', camaSolteiro: 2, camaCasal: 1, suite: 1, climatizacao: true, garagem: 1 },
    { nome: 'Família Mais', camaSolteiro: 5, camaCasal: 1, suite: 2, climatizacao: true, garagem: 2 },
    { nome: 'Família Super', camaSolteiro: 6, camaCasal: 2, suite: 3, climatizacao: true, garagem: 2 }
  ]

  for (const acom of acomodacoes) {
    const existente = await prisma.acomodacao.findFirst({ where: { nome: acom.nome } })
    if (!existente) {
      await prisma.acomodacao.create({ data: acom })
    }
  }

  console.log('Seed completo! Acomodações criadas.')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
