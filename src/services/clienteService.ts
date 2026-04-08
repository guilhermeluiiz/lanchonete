import { prisma } from '../lib/prisma'

export const clienteService = {
  create: (data: { nome: string; email: string }) => {
    return prisma.cliente.create({ data })
  },
  findAll: () => prisma.cliente.findMany(),
  findById: (id: string) => prisma.cliente.findUnique({ where: { id } })
}