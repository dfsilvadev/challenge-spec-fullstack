import { z } from 'zod'

export const warehouseSchema = z.object({
  locality: z.string().min(1, 'Localidade é obrigatória'),
  quantity: z.number().int().min(0, 'Quantidade deve ser maior ou igual a 0'),
  type: z.enum(['ECOMMERCE', 'PHYSICAL_STORE'], {
    errorMap: () => ({
      message: 'Tipo deve ser ECOMMERCE ou PHYSICAL_STORE',
    }),
  }),
})

export const createProductSchema = z.object({
  sku: z.number().int().positive('SKU deve ser um número positivo'),
  name: z.string().min(1, 'Nome é obrigatório'),
  inventory: z.object({
    warehouses: z
      .array(warehouseSchema)
      .min(1, 'Pelo menos um warehouse é obrigatório'),
  }),
})

export const updateProductSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').optional(),
  inventory: z
    .object({
      warehouses: z
        .array(warehouseSchema)
        .min(1, 'Pelo menos um warehouse é obrigatório'),
    })
    .optional(),
})

export const getProductParamsSchema = z.object({
  sku: z.coerce.number().int().positive('SKU deve ser um número positivo'),
})

export type CreateProductSchema = z.infer<typeof createProductSchema>
export type UpdateProductSchema = z.infer<typeof updateProductSchema>
export type GetProductParamsSchema = z.infer<typeof getProductParamsSchema>
