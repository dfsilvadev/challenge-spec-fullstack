import { beforeEach, describe, expect, it } from 'vitest'
import { app } from '../../app'
import { db } from '../../application/libs/db'

describe('Product Routes (E2E)', () => {
  beforeEach(() => {
    db.clear()
  })

  describe('POST /products', () => {
    it('deve criar um produto com sucesso', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/products',
        payload: {
          sku: 43264,
          name: "L'Oréal Professionnel Expert Absolut Repair Cortex Lipidium",
          inventory: {
            warehouses: [
              { locality: 'SP', quantity: 12, type: 'ECOMMERCE' },
              { locality: 'MOEMA', quantity: 3, type: 'PHYSICAL_STORE' },
            ],
          },
        },
      })

      expect(response.statusCode).toBe(201)
      const body = JSON.parse(response.body)
      expect(body.message).toBe('Produto criado com sucesso')
      expect(body.data).toMatchObject({
        sku: 43264,
        inventory: {
          quantity: 15,
        },
        isMarketable: true,
      })
    })

    it('deve retornar erro 409 ao criar produto com SKU duplicado', async () => {
      const payload = {
        sku: 43264,
        name: 'Produto Teste',
        inventory: {
          warehouses: [{ locality: 'SP', quantity: 10, type: 'ECOMMERCE' }],
        },
      }

      await app.inject({
        method: 'POST',
        url: '/products',
        payload,
      })

      const response = await app.inject({
        method: 'POST',
        url: '/products',
        payload,
      })

      expect(response.statusCode).toBe(409)
      const body = JSON.parse(response.body)
      expect(body.error).toBe('Conflict')
    })

    it('deve retornar erro 400 com dados inválidos', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/products',
        payload: {
          sku: -1,
          name: '',
          inventory: {
            warehouses: [],
          },
        },
      })

      expect(response.statusCode).toBe(400)
    })
  })

  describe('GET /products/:sku', () => {
    it('deve buscar um produto existente', async () => {
      await app.inject({
        method: 'POST',
        url: '/products',
        payload: {
          sku: 43264,
          name: 'Produto Teste',
          inventory: {
            warehouses: [{ locality: 'SP', quantity: 15, type: 'ECOMMERCE' }],
          },
        },
      })

      const response = await app.inject({
        method: 'GET',
        url: '/products/43264',
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.body)
      expect(body.data.sku).toBe(43264)
      expect(body.data.inventory.quantity).toBe(15)
      expect(body.data.isMarketable).toBe(true)
    })

    it('deve retornar erro 404 para produto inexistente', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/products/99999',
      })

      expect(response.statusCode).toBe(404)
      const body = JSON.parse(response.body)
      expect(body.error).toBe('Not Found')
    })
  })

  describe('PUT /products/:sku', () => {
    it('deve atualizar um produto existente', async () => {
      await app.inject({
        method: 'POST',
        url: '/products',
        payload: {
          sku: 43264,
          name: 'Produto Original',
          inventory: {
            warehouses: [{ locality: 'SP', quantity: 10, type: 'ECOMMERCE' }],
          },
        },
      })

      const response = await app.inject({
        method: 'PUT',
        url: '/products/43264',
        payload: {
          name: 'Produto Atualizado',
          inventory: {
            warehouses: [
              { locality: 'RJ', quantity: 20, type: 'PHYSICAL_STORE' },
            ],
          },
        },
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.body)
      expect(body.data.name).toBe('Produto Atualizado')
      expect(body.data.inventory.quantity).toBe(20)
    })

    it('deve retornar erro 404 ao atualizar produto inexistente', async () => {
      const response = await app.inject({
        method: 'PUT',
        url: '/products/99999',
        payload: {
          name: 'Teste',
        },
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('DELETE /products/:sku', () => {
    it('deve deletar um produto existente', async () => {
      await app.inject({
        method: 'POST',
        url: '/products',
        payload: {
          sku: 43264,
          name: 'Produto para deletar',
          inventory: {
            warehouses: [{ locality: 'SP', quantity: 10, type: 'ECOMMERCE' }],
          },
        },
      })

      const response = await app.inject({
        method: 'DELETE',
        url: '/products/43264',
      })

      expect(response.statusCode).toBe(200)

      // Verifica se o produto foi realmente deletado
      const getResponse = await app.inject({
        method: 'GET',
        url: '/products/43264',
      })

      expect(getResponse.statusCode).toBe(404)
    })

    it('deve retornar erro 404 ao deletar produto inexistente', async () => {
      const response = await app.inject({
        method: 'DELETE',
        url: '/products/99999',
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('Health Check', () => {
    it('deve retornar status da API', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/health',
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.body)
      expect(body.status).toBe('ok')
    })
  })
})
