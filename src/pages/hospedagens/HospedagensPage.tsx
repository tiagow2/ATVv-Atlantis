import React, { useState } from 'react'
import { useArmazem } from '../../store/ArmazemContext'
import { Hospedagem } from '../../store/types'

export default function HospedagensPage() {
  const { estado, checkin, checkout } = useArmazem()
  const [clienteId, setClienteId] = useState<string | null>(null)
  const [acomodacaoId, setAcomodacaoId] = useState<string | null>(null)

  const clientes = estado.clientes
  const acomodacoesLivres = estado.acomodacoes.filter(a => !estado.hospedagens.find(h => h.acomodacaoId === a.id && h.ativa))

  function onCheckin(e: React.FormEvent) {
    e.preventDefault()
    if (!clienteId || !acomodacaoId) return
    checkin(clienteId, acomodacaoId)
    setClienteId(null); setAcomodacaoId(null)
  }

  return (
    <div>
      <h2 style={{ marginTop: 0, color: '#1f2937', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        🗓️ Hospedagens
        <span style={{ 
          background: '#10b981', 
          color: 'white', 
          padding: '0.25rem 0.75rem', 
          borderRadius: '20px', 
          fontSize: '0.9rem',
          fontWeight: '600'
        }}>{estado.hospedagens.filter(h => h.ativa).length} ativas</span>
      </h2>

      <form onSubmit={onCheckin} style={{ 
        background: '#f9fafb', 
        padding: '1.5rem', 
        borderRadius: '12px', 
        marginBottom: '2rem',
        border: '1px solid #e5e7eb'
      }}>
        <h3 style={{ marginTop: 0, color: '#374151' }}>✅ Novo Check-in</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div>
            <label>Cliente</label>
            <select value={clienteId ?? ''} onChange={e => setClienteId(e.target.value || null)}>
              <option value="">-- Selecione um cliente --</option>
              {clientes.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
            </select>
          </div>
          <div>
            <label>Acomodação Disponível</label>
            <select value={acomodacaoId ?? ''} onChange={e => setAcomodacaoId(e.target.value || null)}>
              <option value="">-- Selecione uma acomodação --</option>
              {acomodacoesLivres.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}
            </select>
          </div>
        </div>
        <div style={{ marginTop: '1.5rem' }}>
          <button type="submit" className="primary" disabled={!clienteId || !acomodacaoId}>
            Realizar Check-in
          </button>
        </div>
      </form>

      <h3 style={{ color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        🟢 Hospedagens Ativas
        <span style={{ 
          background: '#dbeafe',
          color: '#1e40af',
          padding: '0.2rem 0.6rem',
          borderRadius: '12px',
          fontSize: '0.85rem',
          fontWeight: '600'
        }}>{estado.hospedagens.filter(h => h.ativa).length}</span>
      </h3>

      {estado.hospedagens.filter(h => h.ativa).length === 0 ? (
        <p style={{ 
          textAlign: 'center', 
          color: '#9ca3af', 
          padding: '2rem',
          background: '#f9fafb',
          borderRadius: '8px'
        }}>Nenhuma hospedagem ativa no momento</p>
      ) : (
        <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Acomodação</th>
                <th>Check-in</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {estado.hospedagens.filter(h => h.ativa).map(h => {
                const cliente = clientes.find(c => c.id === h.clienteId)
                const acomodacao = estado.acomodacoes.find(a => a.id === h.acomodacaoId)
                return (
                  <tr key={h.id}>
                    <td style={{ fontWeight: '500' }}>{cliente?.nome || '—'}</td>
                    <td>{acomodacao?.nome || '—'}</td>
                    <td>{new Date(h.entrada).toLocaleString('pt-BR')}</td>
                    <td>
                      <button onClick={() => checkout(h.id)} className="danger" style={{ fontSize: '0.85rem' }}>
                        ✖️ Check-out
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <h3 style={{ color: '#374151', marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        📜 Histórico
        <span style={{ 
          background: '#f3f4f6',
          color: '#6b7280',
          padding: '0.2rem 0.6rem',
          borderRadius: '12px',
          fontSize: '0.85rem',
          fontWeight: '600'
        }}>{estado.hospedagens.filter(h => !h.ativa).length}</span>
      </h3>

      {estado.hospedagens.filter(h => !h.ativa).length === 0 ? (
        <p style={{ 
          textAlign: 'center', 
          color: '#9ca3af', 
          padding: '2rem',
          background: '#f9fafb',
          borderRadius: '8px'
        }}>Nenhuma hospedagem finalizada ainda</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Acomodação</th>
                <th>Check-in</th>
                <th>Check-out</th>
              </tr>
            </thead>
            <tbody>
              {estado.hospedagens.filter(h => !h.ativa).map(h => {
                const cliente = clientes.find(c => c.id === h.clienteId)
                const acomodacao = estado.acomodacoes.find(a => a.id === h.acomodacaoId)
                return (
                  <tr key={h.id} style={{ opacity: 0.7 }}>
                    <td>{cliente?.nome || '—'}</td>
                    <td>{acomodacao?.nome || '—'}</td>
                    <td>{new Date(h.entrada).toLocaleString('pt-BR')}</td>
                    <td>{h.saida ? new Date(h.saida).toLocaleString('pt-BR') : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
