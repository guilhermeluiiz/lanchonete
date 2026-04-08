import Fastify from 'fastify'
import { clienteRoutes } from './routes/clientes'
import { produtoRoutes } from './routes/produtos'
import { pedidoRoutes } from './routes/pedidos'

const app = Fastify()

app.register(clienteRoutes)
app.register(produtoRoutes)
app.register(pedidoRoutes)

app.listen({ port: 3000 }).then(() => {
  console.log('Servidor rodando em http://localhost:3000')
})
