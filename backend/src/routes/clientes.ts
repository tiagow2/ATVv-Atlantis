import { Router } from 'express'
import prisma from '../prismaClient'

const router = Router()

router.get('/', async (req, res) => {
  const clientes = await prisma.cliente.findMany({ include: { documentos: true, telefones: true, endereco: true } })
  const dependentes = await prisma.dependente.findMany()
  const byTitular: Record<string, any[]> = {}
  for (const d of dependentes) {
    if (!byTitular[d.titularId]) byTitular[d.titularId] = []
    byTitular[d.titularId].push(d)
  }
  const normalized = clientes.map((c: any) => ({
    ...c,
    dependentes: (byTitular[c.id] || []).map((d: any) => ({
      ...d,
      endereco: d.endereco ? JSON.parse(d.endereco) : undefined,
      telefones: d.telefones ? JSON.parse(d.telefones) : undefined,
      documentos: d.documentos ? JSON.parse(d.documentos) : undefined
    }))
  }))
  res.json(normalized)
})

router.get('/:id', async (req, res) => {
  const { id } = req.params
  const cliente = await prisma.cliente.findUnique({ where: { id }, include: { documentos: true, telefones: true, endereco: true } })
  if (!cliente) return res.status(404).json({ error: 'Cliente não encontrado' })
  const dependentes = await prisma.dependente.findMany({ where: { titularId: id } })
  const parsed = dependentes.map((d: any) => ({
    ...d,
    endereco: d.endereco ? JSON.parse(d.endereco) : undefined,
    telefones: d.telefones ? JSON.parse(d.telefones) : undefined,
    documentos: d.documentos ? JSON.parse(d.documentos) : undefined
  }))
  res.json({ ...cliente, dependentes: parsed })
})

router.post('/', async (req, res) => {
  try {
    const data = req.body
    
    const cliente = await prisma.cliente.create({
      data: {
        nome: data.nome,
        nomeSocial: data.nomeSocial,
        dataNascimento: data.dataNascimento ? new Date(data.dataNascimento) : new Date(),
        endereco: data.endereco ? { create: data.endereco } : undefined,
        documentos: data.documentos ? { create: data.documentos.map((d: any) => ({ numero: d.numero, tipo: d.tipo, dataExpedicao: d.dataExpedicao ? new Date(d.dataExpedicao) : undefined })) } : undefined,
        telefones: data.telefones ? { create: data.telefones.map((t: any) => ({ ddd: t.ddd, numero: t.numero })) } : undefined
      },
      include: { documentos: true, telefones: true, endereco: true }
    })
    res.status(201).json(cliente)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

router.post('/:id/dependentes', async (req, res) => {
  const { id: titularId } = req.params
  const dados = req.body
  try {
    const titular = await prisma.cliente.findUnique({ where: { id: titularId }, include: { telefones: true, endereco: true } })
    if (!titular) return res.status(404).json({ error: 'Titular não encontrado' })

    const dependentePayload: any = {
      nome: dados.nome,
      nomeSocial: dados.nomeSocial,
      dataNascimento: dados.dataNascimento ? new Date(dados.dataNascimento) : new Date(),
      titular: { connect: { id: titular.id } }
    }

    dependentePayload.endereco = (dados.endereco ? JSON.stringify(dados.endereco) : (titular.endereco ? JSON.stringify(titular.endereco) : undefined))
    dependentePayload.telefones = (dados.telefones && dados.telefones.length) ? JSON.stringify(dados.telefones) : (titular.telefones && titular.telefones.length ? JSON.stringify(titular.telefones) : undefined)
    dependentePayload.documentos = (dados.documentos && dados.documentos.length) ? JSON.stringify(dados.documentos) : undefined

    const dep = await prisma.dependente.create({ data: dependentePayload })
    const depParsed = {
      ...dep,
      endereco: dep.endereco ? JSON.parse(dep.endereco) : undefined,
      telefones: dep.telefones ? JSON.parse(dep.telefones) : undefined,
      documentos: dep.documentos ? JSON.parse(dep.documentos) : undefined
    }
    res.status(201).json(depParsed)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  const { id } = req.params
  const data = req.body
  try {
    const existing = await prisma.cliente.findUnique({ where: { id } })
    if (!existing) return res.status(404).json({ error: 'Cliente não encontrado' })

    const updated = await prisma.cliente.update({
      where: { id },
      data: {
        nome: data.nome,
        nomeSocial: data.nomeSocial,
        dataNascimento: new Date(data.dataNascimento)
      }
    })
    res.json(updated)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  const { id } = req.params
  try {
    const cliente = await prisma.cliente.findUnique({ where: { id } })
    if (!cliente) return res.status(404).json({ error: 'Cliente não encontrado' })

    await prisma.hospedagem.deleteMany({ where: { clienteId: id } })
    await prisma.dependente.deleteMany({ where: { titularId: id } })
    await prisma.documento.deleteMany({ where: { clienteId: id } })
    await prisma.telefone.deleteMany({ where: { clienteId: id } })
    
    if (cliente.enderecoId) {
      try {
        await prisma.endereco.delete({ where: { id: cliente.enderecoId } })
      } catch (e) {}
    }

    await prisma.cliente.delete({ where: { id } })
    res.json({ ok: true })
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

export default router
