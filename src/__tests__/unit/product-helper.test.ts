import { describe, expect, it } from 'vitest'
import { Warehouse } from '../../@types/product.types'
import {
  buildInventory,
  calculateTotalQuantity,
  isProductMarketable,
} from '../../application/libs/product-helper'

describe('Product Helper', () => {
  describe('calculateTotalQuantity', () => {
    it('deve calcular a quantidade total corretamente', () => {
      const warehouses: Warehouse[] = [
        { locality: 'SP', quantity: 12, type: 'ECOMMERCE' },
        { locality: 'MOEMA', quantity: 3, type: 'PHYSICAL_STORE' },
      ]

      const total = calculateTotalQuantity(warehouses)

      expect(total).toBe(15)
    })

    it('deve retornar 0 para array vazio', () => {
      const total = calculateTotalQuantity([])

      expect(total).toBe(0)
    })

    it('deve calcular com apenas um warehouse', () => {
      const warehouses: Warehouse[] = [
        { locality: 'SP', quantity: 10, type: 'ECOMMERCE' },
      ]

      const total = calculateTotalQuantity(warehouses)

      expect(total).toBe(10)
    })
  })

  describe('isProductMarketable', () => {
    it('deve retornar true quando quantidade é maior que 0', () => {
      expect(isProductMarketable(1)).toBe(true)
      expect(isProductMarketable(10)).toBe(true)
      expect(isProductMarketable(100)).toBe(true)
    })

    it('deve retornar false quando quantidade é 0', () => {
      expect(isProductMarketable(0)).toBe(false)
    })

    it('deve retornar false quando quantidade é negativa', () => {
      expect(isProductMarketable(-1)).toBe(false)
    })
  })

  describe('buildInventory', () => {
    it('deve construir inventário com quantidade calculada', () => {
      const warehouses: Warehouse[] = [
        { locality: 'SP', quantity: 12, type: 'ECOMMERCE' },
        { locality: 'MOEMA', quantity: 3, type: 'PHYSICAL_STORE' },
      ]

      const inventory = buildInventory(warehouses)

      expect(inventory).toEqual({
        quantity: 15,
        warehouses,
      })
    })
  })
})
