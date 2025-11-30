import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react'
import { EstadoArmazem, Acao, Cliente, Hospedagem, Acomodacao, Dependente } from './types'
import { gerarAcomodacoesSeed } from './seeds'
import { nanoid } from 'nanoid'

const inicial: EstadoArmazem = {
  clientes: [],
  acomodacoes: gerarAcomodacoesSeed(),
  hospedagens: []
}

function reducer(state: EstadoArmazem, acao: Acao): EstadoArmazem {
  switch (acao.type) {
    case 'CLIENTE_CRIAR':
      return { ...state, clientes: [...state.clientes, acao.payload] }
    case 'CLIENTE_ATUALIZAR':
      return { ...state, clientes: state.clientes.map(c => c.id === acao.payload.id ? acao.payload : c) }
    case 'CLIENTE_EXCLUIR':
      return { ...state, clientes: state.clientes.filter(c => c.id !== acao.payload.id) }
    case 'CLIENTE_ADICIONAR_DEPENDENTE': {
      const { titularId, dependente } = acao.payload
      return {
        ...state,
        clientes: state.clientes.map(c => {
          if (c.id === titularId) {
            return { ...c, dependentes: [...(c.dependentes || []), dependente] }
          }
          return c
        })
      }
    }
    case 'HOSPEDAGEM_CHECKIN':
      return { ...state, hospedagens: [...state.hospedagens, acao.payload] }
    case 'HOSPEDAGEM_CHECKOUT':
      return {
        ...state,
        hospedagens: state.hospedagens.map(h => h.id === acao.payload.id ? { ...h, ativa: false, saida: acao.payload.dataSaida } : h)
      }
    case 'ACOMODACAO_CRIAR':
      return { ...state, acomodacoes: [...state.acomodacoes, acao.payload] }
    case 'ACOMODACAO_ATUALIZAR':
      return { ...state, acomodacoes: state.acomodacoes.map(a => a.id === acao.payload.id ? acao.payload : a) }
    case 'ACOMODACAO_EXCLUIR':
      return { ...state, acomodacoes: state.acomodacoes.filter(a => a.id !== acao.payload.id) }
    case 'SEED_ACOMODACOES':
      return { ...state, acomodacoes: acao.payload }
    case 'SET_CLIENTES':
      return { ...state, clientes: acao.payload }
    case 'SET_HOSPEDAGENS':
      return { ...state, hospedagens: acao.payload }
    default:
      return state
  }
}

interface ArmazemCtx {
  estado: EstadoArmazem
  dispatch: React.Dispatch<Acao>
  criarCliente: (dados: Omit<Cliente, 'id' | 'dataCadastro' | 'documentos' | 'telefones' | 'dependentes'> & { documentos?: any[]; telefones?: any[] }) => Promise<void>
  atualizarCliente: (cliente: Cliente) => void
  excluirCliente: (id: string) => void
  adicionarDependente: (titularId: string, baseDependente: { nome: string; dataNascimento: string }) => Promise<void>
  checkin: (clienteId: string, acomodacaoId: string) => void
  checkout: (hospedagemId: string) => void
  criarAcomodacao: (a: Omit<Acomodacao, 'id'>) => void
  atualizarAcomodacao: (a: Acomodacao) => void
  excluirAcomodacao: (id: string) => void
}

const Contexto = createContext<ArmazemCtx | undefined>(undefined)

export function ArmazemProvider({ children }: { children: ReactNode }) {
  const [estado, dispatch] = useReducer(reducer, inicial)
  const API = (import.meta as any).env?.VITE_API_URL || 'http://localhost:4000'

  useEffect(() => {
    async function load() {
      try {
        const resClientes = await fetch(`${API}/api/clientes`)
        const clientesRaw = await resClientes.json()
        const clientes = (clientesRaw || []).map((c: any) => ({
          ...c,
          documentos: c.documentos || [],
          telefones: c.telefones || [],
          dependentes: c.dependentes || [],
          endereco: c.endereco || undefined
        }))
        dispatch({ type: 'SET_CLIENTES', payload: clientes })

        const resAcom = await fetch(`${API}/api/acomodacoes`)
        const acomodacoes = await resAcom.json()
        dispatch({ type: 'SEED_ACOMODACOES', payload: acomodacoes.length > 0 ? acomodacoes : gerarAcomodacoesSeed() })

        const resHosp = await fetch(`${API}/api/hospedagens`)
        const hospedagens = await resHosp.json()
        dispatch({ type: 'SET_HOSPEDAGENS', payload: hospedagens || [] })
      } catch (e) {
        dispatch({ type: 'SEED_ACOMODACOES', payload: gerarAcomodacoesSeed() })
      }
    }
    load()
  }, [])

  async function criarCliente(dados: Omit<Cliente, 'id' | 'dataCadastro' | 'documentos' | 'telefones' | 'dependentes'> & { documentos?: any[]; telefones?: any[] }) {
    const res = await fetch(`${API}/api/clientes`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
    const body = await res.json()
    if (!res.ok) throw new Error(body.error || 'Erro ao criar cliente')
    dispatch({ type: 'CLIENTE_CRIAR', payload: body })
  }

  function atualizarCliente(cliente: Cliente) {
    dispatch({ type: 'CLIENTE_ATUALIZAR', payload: cliente })
  }

  async function excluirCliente(id: string) {
    const res = await fetch(`${API}/api/clientes/${id}`, { method: 'DELETE' })
    const body = await res.json()
    if (!res.ok) throw new Error(body.error || 'Erro ao excluir cliente')
    dispatch({ type: 'CLIENTE_EXCLUIR', payload: { id } })
  }

  async function adicionarDependente(titularId: string, baseDependente: { nome: string; dataNascimento: string }) {
    const body = { nome: baseDependente.nome, dataNascimento: baseDependente.dataNascimento }
    const res = await fetch(`${API}/api/clientes/${titularId}/dependentes`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const dep = await res.json()
    if (!res.ok) throw new Error(dep.error || 'Erro ao criar dependente')
    dispatch({ type: 'CLIENTE_ADICIONAR_DEPENDENTE', payload: { titularId, dependente: dep as Dependente } })
  }

  async function checkin(clienteId: string, acomodacaoId: string) {
    const res = await fetch(`${API}/api/hospedagens/checkin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clienteId, acomodacaoId })
    })
    const hospedagem = await res.json()
    if (!res.ok) throw new Error(hospedagem.error || 'Erro ao fazer check-in')
    dispatch({ type: 'HOSPEDAGEM_CHECKIN', payload: hospedagem })
  }

  async function checkout(hospedagemId: string) {
    const res = await fetch(`${API}/api/hospedagens/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hospedagemId })
    })
    const hospedagem = await res.json()
    if (!res.ok) throw new Error(hospedagem.error || 'Erro ao fazer check-out')
    dispatch({ type: 'HOSPEDAGEM_CHECKOUT', payload: { id: hospedagemId, dataSaida: new Date().toISOString() } })
  }

  async function criarAcomodacao(a: Omit<Acomodacao, 'id'>) {
    const res = await fetch(`${API}/api/acomodacoes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(a)
    })
    const nova = await res.json()
    if (!res.ok) throw new Error(nova.error || 'Erro ao criar acomodação')
    dispatch({ type: 'ACOMODACAO_CRIAR', payload: nova })
  }

  async function atualizarAcomodacao(a: Acomodacao) {
    const res = await fetch(`${API}/api/acomodacoes/${a.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(a)
    })
    const atualizada = await res.json()
    if (!res.ok) throw new Error(atualizada.error || 'Erro ao atualizar acomodação')
    dispatch({ type: 'ACOMODACAO_ATUALIZAR', payload: atualizada })
  }

  async function excluirAcomodacao(id: string) {
    const res = await fetch(`${API}/api/acomodacoes/${id}`, { method: 'DELETE' })
    const body = await res.json()
    if (!res.ok) throw new Error(body.error || 'Erro ao excluir acomodação')
    dispatch({ type: 'ACOMODACAO_EXCLUIR', payload: { id } })
  }

  return (
    <Contexto.Provider value={{ estado, dispatch, criarCliente, atualizarCliente, excluirCliente, adicionarDependente, checkin, checkout, criarAcomodacao, atualizarAcomodacao, excluirAcomodacao }}>
      {children}
    </Contexto.Provider>
  )
}

export function useArmazem() {
  const ctx = useContext(Contexto)
  if (!ctx) throw new Error('useArmazem deve ser usado dentro de ArmazemProvider')
  return ctx
}
