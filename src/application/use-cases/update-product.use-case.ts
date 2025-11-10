import { IProductRepository } from '../repositories/product.repository'

import { ProductNotFoundError } from '../../@types/errors.types'
import { Product, UpdateProductInput } from '../../@types/product.types'

import { buildInventory, isProductMarketable } from '../libs/product-helper'

export class UpdateProductUseCase {
  constructor(private productRepository: IProductRepository) {}

  execute(sku: number, input: UpdateProductInput): Product {
    const existingProduct = this.productRepository.findBySku(sku)

    if (!existingProduct) throw new ProductNotFoundError(sku)

    const updatedProduct: Product = {
      sku: existingProduct.sku,
      name: input.name ?? existingProduct.name,
      inventory: input.inventory
        ? buildInventory(input.inventory.warehouses)
        : existingProduct.inventory,
      isMarketable: false,
    }

    updatedProduct.isMarketable = isProductMarketable(
      updatedProduct.inventory.quantity,
    )

    return this.productRepository.update(sku, updatedProduct)
  }
}
