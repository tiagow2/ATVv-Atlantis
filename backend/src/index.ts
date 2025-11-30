import express from 'express'
import cors from 'cors'
import clientesRouter from './routes/clientes'
import acomodacoesRouter from './routes/acomodacoes'
import hospedagensRouter from './routes/hospedagens'

const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.use('/api/clientes', clientesRouter)
app.use('/api/acomodacoes', acomodacoesRouter)
app.use('/api/hospedagens', hospedagensRouter)

app.get('/', (req, res) => res.send('Atlantis API'))

app.listen(port, () => console.log(`Servidor rodando em http://localhost:${port}`))
