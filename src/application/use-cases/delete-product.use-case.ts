import { IProductRepository } from '../repositories/product.repository'

import { ProductNotFoundError } from '../../@types/errors.types'

export class DeleteProductUseCase {
  constructor(private productRepository: IProductRepository) {}

  execute(sku: number): void {
    if (!this.productRepository.exists(sku)) throw new ProductNotFoundError(sku)

    this.productRepository.delete(sku)
  }
}
