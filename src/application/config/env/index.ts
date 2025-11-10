import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().default(3333),
  HOST: z.string().default('0.0.0.0'),
})

const _env = envSchema.safeParse(process.env)

if (!_env.success) {
  console.error('❌ Erro nas variáveis de ambiente:', _env.error.format())
  throw new Error('Configuração de ambiente inválida')
}

export const env = _env.data
