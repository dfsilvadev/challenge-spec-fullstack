import { FastifyInstance } from 'fastify'
import { productRoutes } from './product.routes'

export async function routes(app: FastifyInstance) {
  app.get('/', async () => {
    return {
      message: 'API de Gestão de Produtos',
      version: '1.0.0',
      status: 'online',
    }
  })

  // Health check
  app.get('/health', async () => {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    }
  })

  await app.register(productRoutes)
}
