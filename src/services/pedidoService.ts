import { prisma } from '../lib/prisma'

export const pedidoService = {
  async create(clienteId: string, produtosIds: string[]) {
    if (!produtosIds || produtosIds.length === 0) {
      throw new Error('Pedido deve ter pelo menos um produto')
    }

    const cliente = await prisma.cliente.findUnique({
      where: { id: clienteId }
    })

    if (!cliente) {
      throw new Error('Cliente não existe')
    }

    const idsUnicos = [...new Set(produtosIds)]

    const produtos = await prisma.produto.findMany({
      where: { id: { in: idsUnicos } }
    })

    if (produtos.length !== idsUnicos.length) {
      throw new Error('Produto inexistente')
    }

    const valorTotal = produtos.reduce(
      (total, p) => total + Number(p.preco),
      0
    )

    return prisma.pedido.create({
      data: {
        clienteId,
        valorTotal,
        produtos: {
          connect: idsUnicos.map(id => ({ id }))
        }
      },
      include: {
        cliente: true,
        produtos: true
      }
    })
  },

  findAll: () =>
    prisma.pedido.findMany({
      include: { cliente: true, produtos: true }
    }),

  findById: (id: string) =>
    prisma.pedido.findUnique({
      where: { id },
      include: { cliente: true, produtos: true }
    })
}
