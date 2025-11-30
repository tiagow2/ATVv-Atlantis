import { Router } from 'express'
import prisma from '../prismaClient'

const router = Router()

router.get('/', async (req, res) => {
  const hosp = await prisma.hospedagem.findMany({ include: { cliente: true, acomodacao: true } })
  res.json(hosp)
})

router.post('/checkin', async (req, res) => {
  try {
    const { clienteId, acomodacaoId } = req.body
    if (!clienteId || !acomodacaoId) return res.status(400).json({ error: 'clienteId e acomodacaoId são obrigatórios' })

    const ocupado = await prisma.hospedagem.findFirst({ where: { acomodacaoId, ativa: true } })
    if (ocupado) return res.status(400).json({ error: 'Acomodação já está ocupada' })

    const nova = await prisma.hospedagem.create({ data: { clienteId, acomodacaoId } })
    res.status(201).json(nova)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

router.post('/checkout', async (req, res) => {
  try {
    const { hospedagemId } = req.body
    if (!hospedagemId) return res.status(400).json({ error: 'hospedagemId é obrigatório' })
    const h = await prisma.hospedagem.findUnique({ where: { id: hospedagemId } })
    if (!h) return res.status(404).json({ error: 'Hospedagem não encontrada' })
    if (!h.ativa) return res.status(400).json({ error: 'Hospedagem já finalizada' })

    const updated = await prisma.hospedagem.update({ where: { id: hospedagemId }, data: { saida: new Date(), ativa: false } })
    res.json(updated)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

export default router
