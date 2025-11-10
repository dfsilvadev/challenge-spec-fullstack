import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'

import { ProductController } from '../controllers/product.controller'

import {
  CreateProductSchema,
  GetProductParamsSchema,
  UpdateProductSchema,
} from '../schemas/product.schema'

export async function productRoutes(app: FastifyInstance) {
  const productController = new ProductController()

  app.post<{ Body: CreateProductSchema }>(
    '/products',
    async (
      request: FastifyRequest<{ Body: CreateProductSchema }>,
      reply: FastifyReply,
    ) => {
      return productController.create(request, reply)
    },
  )

  app.get<{ Params: GetProductParamsSchema }>(
    '/products/:sku',
    async (
      request: FastifyRequest<{ Params: GetProductParamsSchema }>,
      reply: FastifyReply,
    ) => {
      return productController.get(request, reply)
    },
  )

  app.put<{ Params: GetProductParamsSchema; Body: UpdateProductSchema }>(
    '/products/:sku',
    async (
      request: FastifyRequest<{
        Params: GetProductParamsSchema
        Body: UpdateProductSchema
      }>,
      reply: FastifyReply,
    ) => {
      return productController.update(request, reply)
    },
  )

  app.delete<{ Params: GetProductParamsSchema }>(
    '/products/:sku',
    async (
      request: FastifyRequest<{ Params: GetProductParamsSchema }>,
      reply: FastifyReply,
    ) => {
      return productController.delete(request, reply)
    },
  )
}
