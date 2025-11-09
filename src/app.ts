import cors from '@fastify/cors'
import fastify from 'fastify'
import { ZodError } from 'zod'
import { routes } from './application/http/routes'

export const app = fastify({
  logger: process.env.NODE_ENV === 'production' ? { level: 'info' } : true,
})

// Registrar plugins
app.register(cors, {
  origin: true,
})

// Registrar rotas
app.register(routes)

// Global error handler
app.setErrorHandler((error, _request, reply) => {
  if (error instanceof ZodError) {
    return reply.status(400).send({
      error: 'Validation Error',
      message: 'Dados inválidos',
      issues: error.format(),
    })
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error(error)
  } else {
    console.error(error)
  }

  return reply.status(500).send({
    error: 'Internal Server Error',
    message: 'Erro interno do servidor',
  })
})
