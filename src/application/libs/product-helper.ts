import { Inventory, Warehouse } from '../../@types/product.types'

export function calculateTotalQuantity(warehouses: Warehouse[]): number {
  return warehouses.reduce((total, warehouse) => total + warehouse.quantity, 0)
}

export function isProductMarketable(quantity: number): boolean {
  return quantity > 0
}

export function buildInventory(warehouses: Warehouse[]): Inventory {
  const quantity = calculateTotalQuantity(warehouses)
  return {
    quantity,
    warehouses,
  }
}
