import { FastifyInstance } from 'fastify'
import { produtoService } from '../services/produtoService'

export async function produtoRoutes(app: FastifyInstance) {
  app.post('/produtos', async (req, reply) => {
    const produto = await produtoService.create(req.body as any)
    return reply.send(produto)
  })

  app.get('/produtos', async () => produtoService.findAll())

  app.get('/produtos/:id', async (req: any) => {
    return produtoService.findById(req.params.id)
  })
}