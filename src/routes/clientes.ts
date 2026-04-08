import { FastifyInstance } from 'fastify'
import { clienteService } from '../services/clienteService'

export async function clienteRoutes(app: FastifyInstance) {
  app.post('/clientes', async (req, reply) => {
    const cliente = await clienteService.create(req.body as any)
    return reply.send(cliente)
  })

  app.get('/clientes', async () => clienteService.findAll())

  app.get('/clientes/:id', async (req: any) => {
    return clienteService.findById(req.params.id)
  })
}