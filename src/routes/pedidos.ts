import { FastifyInstance } from 'fastify'
import { pedidoService } from '../services/pedidoService'

export async function pedidoRoutes(app: FastifyInstance) {
  app.post('/pedidos', async (req: any) => {
    const { clienteId, produtosIds } = req.body
    return pedidoService.create(clienteId, produtosIds)
  })

  app.get('/pedidos', async () => pedidoService.findAll())

  app.get('/pedidos/:id', async (req: any) => {
    return pedidoService.findById(req.params.id)
  })
}
