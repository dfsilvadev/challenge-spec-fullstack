import { FastifyInstance } from 'fastify'
import { ProductController } from '../controllers/product.controller'

export async function productRoutes(app: FastifyInstance) {
  const productController = new ProductController()

  app.post('/products', async (request, reply) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return productController.create(request as any, reply)
  })

  app.get('/products/:sku', async (request, reply) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return productController.get(request as any, reply)
  })

  app.put('/products/:sku', async (request, reply) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return productController.update(request as any, reply)
  })

  app.delete('/products/:sku', async (request, reply) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return productController.delete(request as any, reply)
  })
}
