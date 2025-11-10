import { Product } from '../../@types/product.types'

/**
 * Simulação de banco de dados em memória
 * Armazena produtos usando o SKU como chave única
 */
class Database {
  private products: Map<number, Product>

  constructor() {
    this.products = new Map()
  }

  /**
   * Cria um novo produto no banco de dados
   */
  create(product: Product): Product {
    this.products.set(product.sku, product)
    return product
  }

  /**
   * Busca um produto pelo SKU
   */
  findBySku(sku: number): Product | undefined {
    return this.products.get(sku)
  }

  /**
   * Verifica se um produto existe pelo SKU
   */
  exists(sku: number): boolean {
    return this.products.has(sku)
  }

  /**
   * Atualiza um produto existente
   */
  update(sku: number, product: Product): Product {
    this.products.set(sku, product)
    return product
  }

  /**
   * Deleta um produto pelo SKU
   */
  delete(sku: number): boolean {
    return this.products.delete(sku)
  }

  /**
   * Lista todos os produtos
   */
  findAll(): Product[] {
    return Array.from(this.products.values())
  }

  /**
   * Limpa todos os produtos (útil para testes)
   */
  clear(): void {
    this.products.clear()
  }

  /**
   * Retorna o número total de produtos
   */
  count(): number {
    return this.products.size
  }
}

// Exporta uma instância única (Singleton)
export const db = new Database()
