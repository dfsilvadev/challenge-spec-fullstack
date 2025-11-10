import { app } from './app'
import { env } from './application/config/env'

async function start() {
  try {
    await app.listen({
      host: env.HOST,
      port: env.PORT,
    })

    console.log(`🚀 Servidor rodando em http://${env.HOST}:${env.PORT}`)
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error)
    process.exit(1)
  }
}

// Graceful shutdown
const signals = ['SIGINT', 'SIGTERM']

signals.forEach((signal) => {
  process.on(signal, async () => {
    console.log(`\n Recebido sinal ${signal}, fechando servidor...`)
    await app.close()
    console.log('Servidor fechado com sucesso')
    process.exit(0)
  })
})

start()
