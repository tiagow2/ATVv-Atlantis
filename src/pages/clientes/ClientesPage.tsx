import React, { useState } from 'react'
import { useArmazem } from '../../store/ArmazemContext'
import { nanoid } from 'nanoid'

interface FormCliente {
  nome: string
  nomeSocial: string
  dataNascimento: string
  ddd: string
  telefone: string
  rua: string
  bairro: string
  cidade: string
  estado: string
  pais: string
  codigoPostal: string
}

const vazio: FormCliente = {
  nome: '', nomeSocial: '', dataNascimento: '', ddd: '', telefone: '', rua: '', bairro: '', cidade: '', estado: '', pais: '', codigoPostal: ''
}

export default function ClientesPage() {
  const { estado, criarCliente, atualizarCliente, excluirCliente } = useArmazem()
  const { adicionarDependente } = useArmazem()
  const [form, setForm] = useState<FormCliente>(vazio)
  const [editandoId, setEditandoId] = useState<string | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [depTarget, setDepTarget] = useState<string | null>(null)
  const [depForm, setDepForm] = useState<{ nome: string; dataNascimento: string }>({ nome: '', dataNascimento: '' })

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  function limpar() {
    setForm(vazio); setEditandoId(null); setErro(null)
  }

  function limparDependente() { setDepTarget(null); setDepForm({ nome: '', dataNascimento: '' }) }

  function validar(): string | null {
    if (!form.nome.trim()) return 'Nome é obrigatório'
    if (!form.dataNascimento) return 'Data de nascimento é obrigatória'
    if (form.ddd && form.ddd.length < 2) return 'DDD inválido'
    if (form.telefone && form.telefone.length < 8) return 'Telefone inválido'
    return null
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const v = validar()
    if (v) { setErro(v); return }
    const baseEndereco = form.rua ? {
      rua: form.rua, bairro: form.bairro, cidade: form.cidade, estado: form.estado, pais: form.pais, codigoPostal: form.codigoPostal
    } : undefined
    const telefones = form.ddd && form.telefone ? [{ ddd: form.ddd, numero: form.telefone }] : []
    if (editandoId) {
      const existente = estado.clientes.find(c => c.id === editandoId)
      if (!existente) { setErro('Cliente não encontrado para edição'); return }
      let novosTelefones = existente.telefones
      if (telefones.length) {
        if (existente.telefones.length) {
          const primeiro = existente.telefones[0]
            ? { ...existente.telefones[0], ddd: telefones[0].ddd, numero: telefones[0].numero }
            : { id: nanoid(), ddd: telefones[0].ddd, numero: telefones[0].numero }
          novosTelefones = [primeiro, ...existente.telefones.slice(1)]
        } else {
          novosTelefones = telefones.map(t => ({ id: nanoid(), ...t }))
        }
      }
      atualizarCliente({ ...existente, nome: form.nome, nomeSocial: form.nomeSocial || undefined, dataNascimento: form.dataNascimento, endereco: baseEndereco, telefones: novosTelefones })
    } else {
      criarCliente({ nome: form.nome, nomeSocial: form.nomeSocial || undefined, dataNascimento: form.dataNascimento, endereco: baseEndereco, telefones })
    }
    limpar()
  }

  function editar(id: string) {
    const c = estado.clientes.find(c => c.id === id)
    if (!c) return
    setEditandoId(id)
    setForm({
      nome: c.nome,
      nomeSocial: c.nomeSocial || '',
      dataNascimento: c.dataNascimento,
      ddd: c.telefones[0]?.ddd || '',
      telefone: c.telefones[0]?.numero || '',
      rua: c.endereco?.rua || '',
      bairro: c.endereco?.bairro || '',
      cidade: c.endereco?.cidade || '',
      estado: c.endereco?.estado || '',
      pais: c.endereco?.pais || '',
      codigoPostal: c.endereco?.codigoPostal || ''
    })
  }

  function submitDependente(e: React.FormEvent) {
    e.preventDefault()
    if (!depTarget) return
    if (!depForm.nome.trim() || !depForm.dataNascimento) {
      setErro('Nome e data de nascimento do dependente são obrigatórios')
      return
    }
    
    adicionarDependente(depTarget, { nome: depForm.nome, dataNascimento: depForm.dataNascimento })
    limparDependente()
  }

  return (
    <div>
      <h2 style={{ marginTop: 0, color: '#1f2937', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        👥 Clientes 
        <span style={{ 
          background: '#667eea', 
          color: 'white', 
          padding: '0.25rem 0.75rem', 
          borderRadius: '20px', 
          fontSize: '0.9rem',
          fontWeight: '600'
        }}>{estado.clientes.length}</span>
      </h2>

      <form onSubmit={submit} style={{ 
        background: '#f9fafb', 
        padding: '1.5rem', 
        borderRadius: '12px', 
        marginBottom: '2rem',
        border: '1px solid #e5e7eb'
      }}>
        <h3 style={{ marginTop: 0, color: '#374151' }}>
          {editandoId ? '✏️ Editar Cliente' : '➕ Novo Cliente'}
        </h3>
        {erro && <p style={{ 
          color: '#ef4444', 
          background: '#fee2e2', 
          padding: '0.75rem', 
          borderRadius: '6px',
          marginBottom: '1rem'
        }}>⚠️ {erro}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '1rem' }}>
          <div>
            <label>Nome *</label>
            <input name="nome" value={form.nome} onChange={onChange} placeholder="Nome completo" />
          </div>
          <div>
            <label>Nome Social</label>
            <input name="nomeSocial" value={form.nomeSocial} onChange={onChange} placeholder="Opcional" />
          </div>
          <div>
            <label>Data Nascimento *</label>
            <input type="date" name="dataNascimento" value={form.dataNascimento} onChange={onChange} />
          </div>
          <div>
            <label>DDD</label>
            <input name="ddd" value={form.ddd} onChange={onChange} placeholder="11" maxLength={2} />
          </div>
          <div>
            <label>Telefone</label>
            <input name="telefone" value={form.telefone} onChange={onChange} placeholder="99999-8888" />
          </div>
          <div>
            <label>Rua</label>
            <input name="rua" value={form.rua} onChange={onChange} placeholder="Endereço" />
          </div>
          <div>
            <label>Bairro</label>
            <input name="bairro" value={form.bairro} onChange={onChange} />
          </div>
          <div>
            <label>Cidade</label>
            <input name="cidade" value={form.cidade} onChange={onChange} />
          </div>
          <div>
            <label>Estado</label>
            <input name="estado" value={form.estado} onChange={onChange} placeholder="SP" maxLength={2} />
          </div>
          <div>
            <label>País</label>
            <input name="pais" value={form.pais} onChange={onChange} placeholder="Brasil" />
          </div>
          <div>
            <label>CEP</label>
            <input name="codigoPostal" value={form.codigoPostal} onChange={onChange} placeholder="00000-000" />
          </div>
        </div>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
          <button type="submit" className="primary">{editandoId ? 'Salvar' : 'Adicionar'}</button>
          {editandoId && <button type="button" onClick={limpar}>Cancelar</button>}
        </div>
      </form>

      {estado.clientes.length === 0 && (
        <p style={{ 
          textAlign: 'center', 
          color: '#9ca3af', 
          padding: '3rem',
          fontSize: '1.1rem'
        }}>📋 Nenhum cliente cadastrado ainda.</p>
      )}

      {estado.clientes.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Nascimento</th>
              <th>Dependentes</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {estado.clientes.map(c => (
              <React.Fragment key={c.id}>
                <tr>
                  <td style={{ fontWeight: '500' }}>
                    {c.nome}
                    {c.nomeSocial && <span style={{ color: '#9ca3af', fontWeight: '400' }}> ({c.nomeSocial})</span>}
                  </td>
                  <td>{new Date(c.dataNascimento).toLocaleDateString('pt-BR')}</td>
                  <td>
                    <span style={{ 
                      background: (c.dependentes?.length ?? 0) > 0 ? '#dbeafe' : '#f3f4f6',
                      color: (c.dependentes?.length ?? 0) > 0 ? '#1e40af' : '#6b7280',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.85rem',
                      fontWeight: '600'
                    }}>
                      {(c.dependentes?.length) ?? 0}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <button type="button" onClick={() => editar(c.id)} style={{ fontSize: '0.85rem' }}>✏️ Editar</button>
                      <button type="button" onClick={() => excluirCliente(c.id)} className="danger" style={{ fontSize: '0.85rem' }}>🗑️ Excluir</button>
                      <button type="button" onClick={() => setDepTarget(depTarget === c.id ? null : c.id)} style={{ fontSize: '0.85rem' }}>
                        {depTarget === c.id ? '✖️ Cancelar' : '➕ Dependente'}
                      </button>
                    </div>
                  </td>
                </tr>
                {depTarget === c.id && (
                  <tr>
                    <td colSpan={4} style={{ padding: '1rem', background: '#fef3c7' }}>
                      <form onSubmit={submitDependente} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                        <div style={{ flex: '1', minWidth: '200px' }}>
                          <label>Nome do Dependente</label>
                          <input placeholder="Nome completo" value={depForm.nome} onChange={e => setDepForm(f => ({ ...f, nome: e.target.value }))} />
                        </div>
                        <div style={{ minWidth: '160px' }}>
                          <label>Data de Nascimento</label>
                          <input type="date" value={depForm.dataNascimento} onChange={e => setDepForm(f => ({ ...f, dataNascimento: e.target.value }))} />
                        </div>
                        <button type="submit" className="primary">Adicionar</button>
                        <button type="button" onClick={limparDependente}>Cancelar</button>
                      </form>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
