import React from 'react'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import ClientesPage from './clientes/ClientesPage'
import AcomodacoesPage from './acomodacoes/AcomodacoesPage'
import HospedagensPage from './hospedagens/HospedagensPage'

export default function App() {
  return (
    <div style={{ 
      fontFamily: 'system-ui, -apple-system, sans-serif',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '2rem' 
      }}>
        <header style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '12px', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          marginBottom: '2rem'
        }}>
          <h1 style={{ 
            margin: 0, 
            color: '#667eea',
            fontSize: '2rem',
            fontWeight: '700'
          }}>🏨 Atlantis Resort</h1>
          <p style={{ 
            margin: '0.5rem 0 0 0', 
            color: '#666',
            fontSize: '0.95rem'
          }}>Sistema de Gerenciamento de Hospedagens</p>
        </header>

        <nav style={{ 
          display: 'flex', 
          gap: '1rem', 
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          <Link to="/clientes" style={{
            padding: '0.75rem 1.5rem',
            background: 'white',
            color: '#667eea',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '500',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s',
          }}>👥 Clientes</Link>
          <Link to="/acomodacoes" style={{
            padding: '0.75rem 1.5rem',
            background: 'white',
            color: '#667eea',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '500',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s',
          }}>🛏️ Acomodações</Link>
          <Link to="/hospedagens" style={{
            padding: '0.75rem 1.5rem',
            background: 'white',
            color: '#667eea',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '500',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s',
          }}>🗓️ Hospedagens</Link>
        </nav>

        <main style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          minHeight: '500px'
        }}>
          <Routes>
            <Route path="/" element={<Navigate to="/clientes" replace />} />
            <Route path="/clientes" element={<ClientesPage />} />
            <Route path="/acomodacoes" element={<AcomodacoesPage />} />
            <Route path="/hospedagens" element={<HospedagensPage />} />
          </Routes>
        </main>
      </div>

      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; }
        input, select, textarea {
          padding: 0.5rem;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 0.95rem;
          width: 100%;
        }
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        button {
          padding: 0.6rem 1.2rem;
          border: 1px solid #ddd;
          border-radius: 6px;
          background: white;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.2s;
        }
        button:hover {
          background: #f5f5f5;
          transform: translateY(-1px);
        }
        button.primary {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }
        button.primary:hover {
          background: #5568d3;
        }
        button.danger {
          background: #ef4444;
          color: white;
          border-color: #ef4444;
        }
        button.danger:hover {
          background: #dc2626;
        }
        table {
          width: 100%;
          border-collapse: collapse;
        }
        th, td {
          padding: 0.75rem;
          text-align: left;
          border-bottom: 1px solid #e5e7eb;
        }
        th {
          font-weight: 600;
          color: #374151;
          background: #f9fafb;
        }
        tr:hover {
          background: #f9fafb;
        }
        label {
          display: block;
          margin-bottom: 0.3rem;
          font-size: 0.9rem;
          font-weight: 500;
          color: #374151;
        }
      `}</style>
    </div>
  )
}
