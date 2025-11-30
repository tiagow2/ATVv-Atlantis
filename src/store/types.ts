export type DocumentoTipo = 'CPF' | 'RG' | 'Passaporte'
export interface Documento { id: string; numero: string; tipo: DocumentoTipo; dataExpedicao: string }
export interface Telefone { id: string; ddd: string; numero: string }
export interface Endereco { rua: string; bairro: string; cidade: string; estado: string; pais: string; codigoPostal: string }
export interface Dependente {
  id: string
  nome: string
  nomeSocial?: string
  dataNascimento: string
  dataCadastro: string
  endereco?: Endereco
  telefones?: Telefone[]
  documentos?: Documento[]
}
export interface Cliente {
  id: string
  nome: string
  nomeSocial?: string
  dataNascimento: string
  dataCadastro: string
  endereco?: Endereco
  documentos: Documento[]
  telefones: Telefone[]
  dependentes: Dependente[]
  titularId?: string
}
export type NomeAcomodacao = 'Solteiro Simples' | 'Solteiro Mais' | 'Casal Simples' | 'Família Simples' | 'Família Mais' | 'Família Super'
export interface Acomodacao {
  id: string
  nome: NomeAcomodacao
  camaSolteiro: number
  camaCasal: number
  suite: number
  climatizacao: boolean
  garagem: number
}
export interface Hospedagem {
  id: string
  clienteId: string
  acomodacaoId: string
  entrada: string
  saida?: string
  ativa: boolean
}

export interface EstadoArmazem {
  clientes: Cliente[]
  acomodacoes: Acomodacao[]
  hospedagens: Hospedagem[]
}

export type Acao =
  | { type: 'CLIENTE_CRIAR'; payload: Cliente }
  | { type: 'CLIENTE_ATUALIZAR'; payload: Cliente }
  | { type: 'CLIENTE_EXCLUIR'; payload: { id: string } }
  | { type: 'CLIENTE_ADICIONAR_DEPENDENTE'; payload: { titularId: string; dependente: Dependente } }
  | { type: 'ACOMODACAO_CRIAR'; payload: Acomodacao }
  | { type: 'ACOMODACAO_ATUALIZAR'; payload: Acomodacao }
  | { type: 'ACOMODACAO_EXCLUIR'; payload: { id: string } }
  | { type: 'HOSPEDAGEM_CHECKIN'; payload: Hospedagem }
  | { type: 'HOSPEDAGEM_CHECKOUT'; payload: { id: string; dataSaida: string } }
  | { type: 'SEED_ACOMODACOES'; payload: Acomodacao[] }
  | { type: 'SET_CLIENTES'; payload: Cliente[] }
  | { type: 'SET_HOSPEDAGENS'; payload: Hospedagem[] }
