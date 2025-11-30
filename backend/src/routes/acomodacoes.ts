import { Router } from 'express'
import prisma from '../prismaClient'

const router = Router()

router.get('/', async (req, res) => {
  const acoms = await prisma.acomodacao.findMany({ include: { hospedagens: true } })
  res.json(acoms)
})

router.get('/:id', async (req, res) => {
  const { id } = req.params
  const a = await prisma.acomodacao.findUnique({ where: { id }, include: { hospedagens: true } })
  if (!a) return res.status(404).json({ error: 'Acomodação não encontrada' })
  res.json(a)
})

router.post('/', async (req, res) => {
  try {
    const data = req.body
    const nova = await prisma.acomodacao.create({ data: {
      nome: data.nome,
      camaSolteiro: Number(data.camaSolteiro || 0),
      camaCasal: Number(data.camaCasal || 0),
      suite: Number(data.suite || 0),
      climatizacao: !!data.climatizacao,
      garagem: Number(data.garagem || 0)
    } })
    res.status(201).json(nova)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  const { id } = req.params
  const data = req.body
  try {
    const updated = await prisma.acomodacao.update({ where: { id }, data: {
      nome: data.nome,
      camaSolteiro: Number(data.camaSolteiro || 0),
      camaCasal: Number(data.camaCasal || 0),
      suite: Number(data.suite || 0),
      climatizacao: !!data.climatizacao,
      garagem: Number(data.garagem || 0)
    } })
    res.json(updated)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  const { id } = req.params
  try {
    await prisma.hospedagem.deleteMany({ where: { acomodacaoId: id } })
    await prisma.acomodacao.delete({ where: { id } })
    res.json({ ok: true })
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

export default router
