import { beforeEach, describe, expect, it } from 'vitest'
import { ProductNotFoundError } from '../../@types/errors.types'
import { CreateProductInput } from '../../@types/product.types'
import { db } from '../../application/libs/db'
import { ProductRepository } from '../../application/repositories/product.repository'
import { CreateProductUseCase } from '../../application/use-cases/create-product.use-case'
import { UpdateProductUseCase } from '../../application/use-cases/update-product.use-case'

describe('UpdateProductUseCase', () => {
  let updateProductUseCase: UpdateProductUseCase
  let createProductUseCase: CreateProductUseCase
  let productRepository: ProductRepository

  beforeEach(() => {
    db.clear()
    productRepository = new ProductRepository()
    updateProductUseCase = new UpdateProductUseCase(productRepository)
    createProductUseCase = new CreateProductUseCase(productRepository)
  })

  it('deve atualizar um produto existente', () => {
    const input: CreateProductInput = {
      sku: 43264,
      name: 'Produto Original',
      inventory: {
        warehouses: [{ locality: 'SP', quantity: 10, type: 'ECOMMERCE' }],
      },
    }

    createProductUseCase.execute(input)

    const updated = updateProductUseCase.execute(43264, {
      name: 'Produto Atualizado',
      inventory: {
        warehouses: [{ locality: 'RJ', quantity: 20, type: 'ECOMMERCE' }],
      },
    })

    expect(updated).toMatchObject({
      sku: 43264,
      name: 'Produto Atualizado',
      inventory: {
        quantity: 20,
        warehouses: [{ locality: 'RJ', quantity: 20, type: 'ECOMMERCE' }],
      },
      isMarketable: true,
    })
  })

  it('deve atualizar apenas o nome', () => {
    const input: CreateProductInput = {
      sku: 43264,
      name: 'Produto Original',
      inventory: {
        warehouses: [{ locality: 'SP', quantity: 10, type: 'ECOMMERCE' }],
      },
    }

    createProductUseCase.execute(input)

    const updated = updateProductUseCase.execute(43264, {
      name: 'Novo Nome',
    })

    expect(updated.name).toBe('Novo Nome')
    expect(updated.inventory.quantity).toBe(10)
  })

  it('deve recalcular isMarketable ao atualizar', () => {
    const input: CreateProductInput = {
      sku: 43264,
      name: 'Produto',
      inventory: {
        warehouses: [{ locality: 'SP', quantity: 10, type: 'ECOMMERCE' }],
      },
    }

    createProductUseCase.execute(input)

    const updated = updateProductUseCase.execute(43264, {
      inventory: {
        warehouses: [{ locality: 'SP', quantity: 0, type: 'ECOMMERCE' }],
      },
    })

    expect(updated.isMarketable).toBe(false)
    expect(updated.inventory.quantity).toBe(0)
  })

  it('deve lançar erro ao tentar atualizar produto inexistente', () => {
    expect(() =>
      updateProductUseCase.execute(99999, { name: 'Teste' }),
    ).toThrow(ProductNotFoundError)
  })
})
