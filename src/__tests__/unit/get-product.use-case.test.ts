import { beforeEach, describe, expect, it } from 'vitest'
import { ProductNotFoundError } from '../../@types/errors.types'
import { CreateProductInput } from '../../@types/product.types'
import { db } from '../../application/libs/db'
import { ProductRepository } from '../../application/repositories/product.repository'
import { CreateProductUseCase } from '../../application/use-cases/create-product.use-case'
import { GetProductUseCase } from '../../application/use-cases/get-product.use-case'

describe('GetProductUseCase', () => {
  let getProductUseCase: GetProductUseCase
  let createProductUseCase: CreateProductUseCase
  let productRepository: ProductRepository

  beforeEach(() => {
    db.clear()
    productRepository = new ProductRepository()
    getProductUseCase = new GetProductUseCase(productRepository)
    createProductUseCase = new CreateProductUseCase(productRepository)
  })

  it('deve buscar um produto existente por SKU', () => {
    const input: CreateProductInput = {
      sku: 43264,
      name: "L'Oréal Professionnel",
      inventory: {
        warehouses: [
          { locality: 'SP', quantity: 12, type: 'ECOMMERCE' },
          { locality: 'MOEMA', quantity: 3, type: 'PHYSICAL_STORE' },
        ],
      },
    }

    createProductUseCase.execute(input)
    const product = getProductUseCase.execute(43264)

    expect(product).toMatchObject({
      sku: 43264,
      name: "L'Oréal Professionnel",
      inventory: {
        quantity: 15,
      },
      isMarketable: true,
    })
  })

  it('deve lançar erro ao buscar produto inexistente', () => {
    expect(() => getProductUseCase.execute(99999)).toThrow(ProductNotFoundError)
  })
})
