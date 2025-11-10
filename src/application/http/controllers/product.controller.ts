import { FastifyReply, FastifyRequest } from 'fastify'

import {
  ProductAlreadyExistsError,
  ProductNotFoundError,
} from '../../../@types/errors.types'

import { ProductRepository } from '../../repositories/product.repository'

import { CreateProductUseCase } from '../../use-cases/create-product.use-case'
import { DeleteProductUseCase } from '../../use-cases/delete-product.use-case'
import { GetProductUseCase } from '../../use-cases/get-product.use-case'
import { UpdateProductUseCase } from '../../use-cases/update-product.use-case'

import { SUCCESS_MESSAGES } from '../constants/success-messages'

import {
  CreateProductSchema,
  GetProductParamsSchema,
  UpdateProductSchema,
  createProductSchema,
  getProductParamsSchema,
  updateProductSchema,
} from '../schemas/product.schema'

export class ProductController {
  private productRepository: ProductRepository
  private createProductUseCase: CreateProductUseCase
  private getProductUseCase: GetProductUseCase
  private updateProductUseCase: UpdateProductUseCase
  private deleteProductUseCase: DeleteProductUseCase

  constructor() {
    this.productRepository = new ProductRepository()
    this.createProductUseCase = new CreateProductUseCase(this.productRepository)
    this.getProductUseCase = new GetProductUseCase(this.productRepository)
    this.updateProductUseCase = new UpdateProductUseCase(this.productRepository)
    this.deleteProductUseCase = new DeleteProductUseCase(this.productRepository)
  }

  async create(
    request: FastifyRequest<{ Body: CreateProductSchema }>,
    reply: FastifyReply,
  ) {
    try {
      const data = createProductSchema.parse(request.body)

      const product = this.createProductUseCase.execute(data)

      return reply.status(201).send({
        message: SUCCESS_MESSAGES.PRODUCT_CREATED,
        data: product,
      })
    } catch (error) {
      if (error instanceof ProductAlreadyExistsError) {
        return reply.status(409).send({
          error: 'Conflict',
          message: error.message,
        })
      }

      if (error instanceof Error && error.name === 'ZodError') {
        return reply.status(400).send({
          error: 'Validation Error',
          message: 'Dados inválidos',
          details: error,
        })
      }

      return reply.status(500).send({
        error: 'Internal Server Error',
        message: 'Erro ao criar produto',
      })
    }
  }

  async get(
    request: FastifyRequest<{ Params: GetProductParamsSchema }>,
    reply: FastifyReply,
  ) {
    try {
      const { sku } = getProductParamsSchema.parse(request.params)

      const product = this.getProductUseCase.execute(sku)

      return reply.status(200).send({
        message: SUCCESS_MESSAGES.PRODUCT_RETRIEVED,
        data: product,
      })
    } catch (error) {
      if (error instanceof ProductNotFoundError) {
        return reply.status(404).send({
          error: 'Not Found',
          message: error.message,
        })
      }

      return reply.status(500).send({
        error: 'Internal Server Error',
        message: 'Erro ao buscar produto',
      })
    }
  }

  async update(
    request: FastifyRequest<{
      Params: GetProductParamsSchema
      Body: UpdateProductSchema
    }>,
    reply: FastifyReply,
  ) {
    try {
      const { sku } = getProductParamsSchema.parse(request.params)
      const data = updateProductSchema.parse(request.body)

      const product = this.updateProductUseCase.execute(sku, data)

      return reply.status(200).send({
        message: SUCCESS_MESSAGES.PRODUCT_UPDATED,
        data: product,
      })
    } catch (error) {
      if (error instanceof ProductNotFoundError) {
        return reply.status(404).send({
          error: 'Not Found',
          message: error.message,
        })
      }

      if (error instanceof Error && error.name === 'ZodError') {
        return reply.status(400).send({
          error: 'Validation Error',
          message: 'Dados inválidos',
          details: error,
        })
      }

      return reply.status(500).send({
        error: 'Internal Server Error',
        message: 'Erro ao atualizar produto',
      })
    }
  }

  async delete(
    request: FastifyRequest<{ Params: GetProductParamsSchema }>,
    reply: FastifyReply,
  ) {
    try {
      const { sku } = getProductParamsSchema.parse(request.params)

      this.deleteProductUseCase.execute(sku)

      return reply.status(200).send({
        message: SUCCESS_MESSAGES.PRODUCT_DELETED,
      })
    } catch (error) {
      if (error instanceof ProductNotFoundError) {
        return reply.status(404).send({
          error: 'Not Found',
          message: error.message,
        })
      }

      return reply.status(500).send({
        error: 'Internal Server Error',
        message: 'Erro ao deletar produto',
      })
    }
  }
}
