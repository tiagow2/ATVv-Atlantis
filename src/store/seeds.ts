import { Acomodacao, NomeAcomodacao } from './types'
import { nanoid } from 'nanoid'

export function gerarAcomodacoesSeed(): Acomodacao[] {
  const seeds: Array<[NomeAcomodacao, number, number, number, boolean, number]> = [
    ['Solteiro Simples', 1, 0, 1, true, 0],
    ['Solteiro Mais', 1, 0, 1, true, 1],
    ['Casal Simples', 0, 1, 1, true, 1],
    ['Família Simples', 2, 1, 1, true, 1],
    ['Família Mais', 5, 1, 2, true, 2],
    ['Família Super', 6, 2, 3, true, 2]
  ]
  return seeds.map(([nome, cs, cc, suite, clim, gar]) => ({
    id: nanoid(), nome, camaSolteiro: cs, camaCasal: cc, suite, climatizacao: clim, garagem: gar
  }))
}
