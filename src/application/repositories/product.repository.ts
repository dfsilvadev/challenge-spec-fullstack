import { Product } from '../../@types/product.types'

import { db } from '../libs/db'

export interface IProductRepository {
  create(product: Product): Product
  findBySku(sku: number): Product | undefined
  exists(sku: number): boolean
  update(sku: number, product: Product): Product
  delete(sku: number): boolean
  findAll(): Product[]
}

export class ProductRepository implements IProductRepository {
  create(product: Product): Product {
    return db.create(product)
  }

  findBySku(sku: number): Product | undefined {
    return db.findBySku(sku)
  }

  exists(sku: number): boolean {
    return db.exists(sku)
  }

  update(sku: number, product: Product): Product {
    return db.update(sku, product)
  }

  delete(sku: number): boolean {
    return db.delete(sku)
  }

  findAll(): Product[] {
    return db.findAll()
  }
}
