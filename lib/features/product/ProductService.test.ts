import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ProductService } from './ProductService'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler'

const PRODUCT_ID = UuidHandler.idCreator()
const ITEM_ID = UuidHandler.idCreator()

const mockProductRepo = {
  create: vi.fn(),
  update: vi.fn(),
  getById: vi.fn(),
  getAll: vi.fn(),
  delete: vi.fn(),
  getAllScoped: vi.fn(),
  getByIdScoped: vi.fn(),
}

const mockItemRepo = {
  create: vi.fn(),
  update: vi.fn(),
  getById: vi.fn(),
  getAll: vi.fn(),
  delete: vi.fn(),
  getByFK: vi.fn(),
  getAllScoped: vi.fn(),
  getByIdScoped: vi.fn(),
  getByFKScoped: vi.fn(),
}

const mockHandleSingleReuse = vi.fn()
const mockSyncImageOnUpdate = vi.fn()

function makeService() {
  return new ProductService(
    mockProductRepo as any,
    mockItemRepo as any,
    mockHandleSingleReuse,
    mockSyncImageOnUpdate
  )
}

describe('ProductService', () => {
  let service: ProductService

  beforeEach(() => {
    vi.clearAllMocks()
    service = makeService()
  })

  describe('productCreate', () => {
    it('creates a product and items correctly', async () => {
      mockProductRepo.create.mockResolvedValue({ productId: PRODUCT_ID, picture: 'pic.jpg', title: 'T', infoHeader: 'H', infoBody: 'B', enabled: true })
      mockItemRepo.create.mockResolvedValue({ itemId: ITEM_ID, productId: PRODUCT_ID, text: 'IT', picture: 'Ipic.jpg', enabled: true })

      const result = await service.productCreate({ picture: 'pic.jpg', title: 'T', infoHeader: 'H', infoBody: 'B', enabled: true, items: [{ text: 'IT', picture: 'Ipic.jpg' }] })

      expect(mockProductRepo.create).toHaveBeenCalledOnce()
      expect(mockItemRepo.create).toHaveBeenCalledOnce()
      expect(result.productId).toBe(PRODUCT_ID)
      expect(result.Items).toHaveLength(1)
    })
  })

  describe('productUpdate', () => {
    it('updates product and handles images', async () => {
      mockProductRepo.getById.mockResolvedValue({ productId: PRODUCT_ID, picture: 'old.jpg', title: 'T', infoHeader: 'H', infoBody: 'B', enabled: true })
      mockProductRepo.update.mockResolvedValue({ productId: PRODUCT_ID, picture: 'new.jpg', title: 'T', infoHeader: 'H', infoBody: 'B', enabled: true })

      const result = await service.productUpdate(PRODUCT_ID, { picture: 'new.jpg', title: 'T2', infoHeader: 'H2', infoBody: 'B2', enabled: true, useImg: true, saver: false })

      expect(mockHandleSingleReuse).toHaveBeenCalledWith('new.jpg')
      expect(mockSyncImageOnUpdate).toHaveBeenCalledWith('old.jpg', false)
      expect(result.picture).toBe('new.jpg')
    })
  })

  describe('productDelete', () => {
    it('deletes product and its items, cleaning up images', async () => {
      mockProductRepo.getById.mockResolvedValue({ productId: PRODUCT_ID, picture: 'pic.jpg', title: 'T' })
      mockItemRepo.getByFK.mockResolvedValue([{ itemId: ITEM_ID, picture: 'ipic.jpg' }])
      
      mockProductRepo.delete.mockResolvedValue(undefined)
      mockItemRepo.delete.mockResolvedValue(undefined)

      const result = await service.productDelete(PRODUCT_ID, true)

      expect(mockProductRepo.delete).toHaveBeenCalledWith(PRODUCT_ID)
      expect(mockItemRepo.delete).toHaveBeenCalledWith(ITEM_ID)
      expect(mockSyncImageOnUpdate).toHaveBeenCalledWith('pic.jpg', true)
      expect(mockSyncImageOnUpdate).toHaveBeenCalledWith('ipic.jpg', true)
      expect(result).toContain('eliminado exitosamente')
    })
  })
})
