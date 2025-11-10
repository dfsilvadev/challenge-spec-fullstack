import { beforeEach, describe, expect, it } from 'vitest'
import { ProductNotFoundError } from '../../@types/errors.types'
import { CreateProductInput } from '../../@types/product.types'
import { db } from '../../application/libs/db'
import { ProductRepository } from '../../application/repositories/product.repository'
import { CreateProductUseCase } from '../../application/use-cases/create-product.use-case'
import { DeleteProductUseCase } from '../../application/use-cases/delete-product.use-case'

describe('DeleteProductUseCase', () => {
  let deleteProductUseCase: DeleteProductUseCase
  let createProductUseCase: CreateProductUseCase
  let productRepository: ProductRepository

  beforeEach(() => {
    db.clear()
    productRepository = new ProductRepository()
    deleteProductUseCase = new DeleteProductUseCase(productRepository)
    createProductUseCase = new CreateProductUseCase(productRepository)
  })

  it('deve deletar um produto existente', () => {
    const input: CreateProductInput = {
      sku: 43264,
      name: 'Produto para deletar',
      inventory: {
        warehouses: [{ locality: 'SP', quantity: 10, type: 'ECOMMERCE' }],
      },
    }

    createProductUseCase.execute(input)

    expect(productRepository.exists(43264)).toBe(true)

    deleteProductUseCase.execute(43264)

    expect(productRepository.exists(43264)).toBe(false)
  })

  it('deve lançar erro ao tentar deletar produto inexistente', () => {
    expect(() => deleteProductUseCase.execute(99999)).toThrow(
      ProductNotFoundError,
    )
  })
})
