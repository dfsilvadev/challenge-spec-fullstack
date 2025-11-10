import { beforeEach, describe, expect, it } from 'vitest'
import { ProductAlreadyExistsError } from '../../@types/errors.types'
import { CreateProductInput } from '../../@types/product.types'
import { db } from '../../application/libs/db'
import { ProductRepository } from '../../application/repositories/product.repository'
import { CreateProductUseCase } from '../../application/use-cases/create-product.use-case'

describe('CreateProductUseCase', () => {
  let createProductUseCase: CreateProductUseCase
  let productRepository: ProductRepository

  beforeEach(() => {
    db.clear()
    productRepository = new ProductRepository()
    createProductUseCase = new CreateProductUseCase(productRepository)
  })

  it('deve criar um produto com sucesso', () => {
    const input: CreateProductInput = {
      sku: 43264,
      name: "L'Oréal Professionnel Expert Absolut Repair Cortex Lipidium",
      inventory: {
        warehouses: [
          { locality: 'SP', quantity: 12, type: 'ECOMMERCE' },
          { locality: 'MOEMA', quantity: 3, type: 'PHYSICAL_STORE' },
        ],
      },
    }

    const product = createProductUseCase.execute(input)

    expect(product).toMatchObject({
      sku: 43264,
      name: "L'Oréal Professionnel Expert Absolut Repair Cortex Lipidium",
      inventory: {
        quantity: 15,
        warehouses: [
          { locality: 'SP', quantity: 12, type: 'ECOMMERCE' },
          { locality: 'MOEMA', quantity: 3, type: 'PHYSICAL_STORE' },
        ],
      },
      isMarketable: true,
    })
  })

  it('deve criar um produto não marketable quando quantity for 0', () => {
    const input: CreateProductInput = {
      sku: 12345,
      name: 'Produto sem estoque',
      inventory: {
        warehouses: [{ locality: 'SP', quantity: 0, type: 'ECOMMERCE' }],
      },
    }

    const product = createProductUseCase.execute(input)

    expect(product.isMarketable).toBe(false)
    expect(product.inventory.quantity).toBe(0)
  })

  it('deve lançar erro ao tentar criar produto com SKU duplicado', () => {
    const input: CreateProductInput = {
      sku: 43264,
      name: 'Produto Teste',
      inventory: {
        warehouses: [{ locality: 'SP', quantity: 10, type: 'ECOMMERCE' }],
      },
    }

    createProductUseCase.execute(input)

    expect(() => createProductUseCase.execute(input)).toThrow(
      ProductAlreadyExistsError,
    )
  })
})
