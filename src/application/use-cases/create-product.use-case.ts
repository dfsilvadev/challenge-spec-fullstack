import { IProductRepository } from '../repositories/product.repository'

import { ProductAlreadyExistsError } from '../../@types/errors.types'
import { CreateProductInput, Product } from '../../@types/product.types'

import { buildInventory, isProductMarketable } from '../libs/product-helper'

export class CreateProductUseCase {
  constructor(private productRepository: IProductRepository) {}

  execute(input: CreateProductInput): Product {
    if (this.productRepository.exists(input.sku))
      throw new ProductAlreadyExistsError(input.sku)

    const inventory = buildInventory(input.inventory.warehouses)
    const isMarketable = isProductMarketable(inventory.quantity)

    const product: Product = {
      sku: input.sku,
      name: input.name,
      inventory,
      isMarketable,
    }

    return this.productRepository.create(product)
  }
}
