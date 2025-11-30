import React, { useState } from 'react'
import { useArmazem } from '../../store/ArmazemContext'
import { NomeAcomodacao, Acomodacao } from '../../store/types'

function capacidadeDaAcomodacao(camaSolteiro: number, camaCasal: number) {
  return camaSolteiro + camaCasal * 2
}

export default function AcomodacoesPage() {
  const { estado, criarAcomodacao, atualizarAcomodacao, excluirAcomodacao } = useArmazem()
  const [form, setForm] = useState<Omit<Acomodacao, 'id'>>({ nome: 'Solteiro Simples', camaSolteiro: 1, camaCasal: 0, suite: 1, climatizacao: true, garagem: 0 })
  const [editandoId, setEditandoId] = useState<string | null>(null)

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const target = e.target as HTMLInputElement | HTMLSelectElement
    const { name, value } = target
    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setForm(f => ({ ...f, [name]: (target as HTMLInputElement).checked }))
    } else if (target instanceof HTMLInputElement && target.type === 'number') {
      setForm(f => ({ ...f, [name]: Number(value) }))
    } else if (target instanceof HTMLSelectElement) {
      setForm(f => ({ ...f, [name]: value }))
    } else {
      setForm(f => ({ ...f, [name]: value }))
    }
  }

  function limpar() { setEditandoId(null); setForm({ nome: 'Solteiro Simples', camaSolteiro: 1, camaCasal: 0, suite: 1, climatizacao: true, garagem: 0 }) }

  function editar(id: string) {
    const a = estado.acomodacoes.find(x => x.id === id)
    if (!a) return
    setEditandoId(id)
    const { nome, camaSolteiro, camaCasal, suite, climatizacao, garagem } = a
    setForm({ nome, camaSolteiro, camaCasal, suite, climatizacao, garagem })
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (editandoId) atualizarAcomodacao({ ...form, id: editandoId })
    else criarAcomodacao(form)
    limpar()
  }

  return (
    <div>
      <h2 style={{ marginTop: 0, color: '#1f2937', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        🛏️ Acomodações
        <span style={{ 
          background: '#667eea', 
          color: 'white', 
          padding: '0.25rem 0.75rem', 
          borderRadius: '20px', 
          fontSize: '0.9rem',
          fontWeight: '600'
        }}>{estado.acomodacoes.length}</span>
      </h2>

      <form onSubmit={submit} style={{ 
        background: '#f9fafb', 
        padding: '1.5rem', 
        borderRadius: '12px', 
        marginBottom: '2rem',
        border: '1px solid #e5e7eb'
      }}>
        <h3 style={{ marginTop: 0, color: '#374151' }}>
          {editandoId ? '✏️ Editar Acomodação' : '➕ Nova Acomodação'}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: '1rem' }}>
          <div>
            <label>Tipo</label>
            <select name="nome" value={form.nome} onChange={onChange}>
              {(['Solteiro Simples','Solteiro Mais','Casal Simples','Família Simples','Família Mais','Família Super'] as NomeAcomodacao[]).map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Camas Solteiro</label>
            <input type="number" name="camaSolteiro" value={form.camaSolteiro} onChange={onChange} min="0" />
          </div>
          <div>
            <label>Camas Casal</label>
            <input type="number" name="camaCasal" value={form.camaCasal} onChange={onChange} min="0" />
          </div>
          <div>
            <label>Suítes</label>
            <input type="number" name="suite" value={form.suite} onChange={onChange} min="0" />
          </div>
          <div>
            <label>Vagas Garagem</label>
            <input type="number" name="garagem" value={form.garagem} onChange={onChange} min="0" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '1.75rem' }}>
            <input type="checkbox" name="climatizacao" checked={form.climatizacao} onChange={onChange} id="clim" style={{ width: 'auto' }} />
            <label htmlFor="clim" style={{ margin: 0 }}>❄️ Climatização</label>
          </div>
        </div>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
          <button className="primary" type="submit">{editandoId ? 'Salvar' : 'Adicionar'}</button>
          {editandoId && <button type="button" onClick={limpar}>Cancelar</button>}
        </div>
      </form>

      {estado.acomodacoes.length === 0 && (
        <p style={{ 
          textAlign: 'center', 
          color: '#9ca3af', 
          padding: '3rem',
          fontSize: '1.1rem'
        }}>📋 Nenhuma acomodação cadastrada.</p>
      )}

      {estado.acomodacoes.length > 0 && (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>🛏️ Solteiro</th>
                <th>🛏️ Casal</th>
                <th>👥 Capacidade</th>
                <th>🚪 Suítes</th>
                <th>❄️ Clima</th>
                <th>🚗 Garagens</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {estado.acomodacoes.map(a => (
                <tr key={a.id}>
                  <td style={{ fontWeight: '500' }}>{a.nome}</td>
                  <td style={{ textAlign: 'center' }}>{a.camaSolteiro}</td>
                  <td style={{ textAlign: 'center' }}>{a.camaCasal}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span style={{ 
                      background: '#dbeafe',
                      color: '#1e40af',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.85rem',
                      fontWeight: '600'
                    }}>
                      {capacidadeDaAcomodacao(a.camaSolteiro, a.camaCasal)}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center' }}>{a.suite}</td>
                  <td style={{ textAlign: 'center' }}>{a.climatizacao ? '✅' : '❌'}</td>
                  <td style={{ textAlign: 'center' }}>{a.garagem}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <button type="button" onClick={() => editar(a.id)} style={{ fontSize: '0.85rem' }}>✏️ Editar</button>
                      <button type="button" onClick={() => excluirAcomodacao(a.id)} className="danger" style={{ fontSize: '0.85rem' }}>🗑️ Excluir</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
