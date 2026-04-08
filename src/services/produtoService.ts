import { prisma } from '../lib/prisma'

export const produtoService = {
  create: (data: { nome: string; preco: number }) => {
    return prisma.produto.create({ data })
  },
  findAll: () => prisma.produto.findMany(),
  findById: (id: string) => prisma.produto.findUnique({ where: { id } })
}