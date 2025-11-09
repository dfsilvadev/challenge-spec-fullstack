export type WarehouseType = 'ECOMMERCE' | 'PHYSICAL_STORE'

export interface Warehouse {
  locality: string
  quantity: number
  type: WarehouseType
}

export interface Inventory {
  quantity: number
  warehouses: Warehouse[]
}

export interface Product {
  sku: number
  name: string
  inventory: Inventory
  isMarketable: boolean
}

export interface CreateProductInput {
  sku: number
  name: string
  inventory: {
    warehouses: Warehouse[]
  }
}

export interface UpdateProductInput {
  name?: string
  inventory?: {
    warehouses: Warehouse[]
  }
}
