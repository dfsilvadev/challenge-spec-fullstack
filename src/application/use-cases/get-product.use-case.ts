import { IProductRepository } from '../repositories/product.repository'

import { ProductNotFoundError } from '../../@types/errors.types'
import { Product } from '../../@types/product.types'

export class GetProductUseCase {
  constructor(private productRepository: IProductRepository) {}

  execute(sku: number): Product {
    const product = this.productRepository.findBySku(sku)

    if (!product) throw new ProductNotFoundError(sku)

    return product
  }
}
