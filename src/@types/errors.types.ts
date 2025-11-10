export class ProductAlreadyExistsError extends Error {
  constructor(sku: number) {
    super(`Produto com SKU ${sku} já existe`)
    this.name = 'ProductAlreadyExistsError'
  }
}

export class ProductNotFoundError extends Error {
  constructor(sku: number) {
    super(`Produto com SKU ${sku} não encontrado`)
    this.name = 'ProductNotFoundError'
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ValidationError'
  }
}
