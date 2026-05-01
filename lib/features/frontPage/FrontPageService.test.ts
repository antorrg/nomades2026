import { describe, it, expect, beforeEach, vi } from 'vitest'
import { FrontPageService } from './FrontPageService'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler'

const TEST_ID = UuidHandler.idCreator()

const mockRepo = {
  create: vi.fn(),
  update: vi.fn(),
  getById: vi.fn(),
  getAll: vi.fn(),
  delete: vi.fn(),
  getAllScoped: vi.fn(),
  getByIdScoped: vi.fn(),
}

const mockHandleSingleReuse = vi.fn()
const mockSyncImageOnUpdate = vi.fn()

function makeService() {
  return new FrontPageService(
    mockRepo as any,
    mockHandleSingleReuse,
    mockSyncImageOnUpdate
  )
}

describe('FrontPageService', () => {
  let service: FrontPageService

  beforeEach(() => {
    vi.clearAllMocks()
    service = makeService()
  })

  describe('save', () => {
    it('creates a front page and reuses image if useImg is true', async () => {
      mockRepo.create.mockResolvedValue({ id: TEST_ID, picture: 'pic.jpg', title: 'T', info_header: 'H', description: 'D', enabled: true })
      mockHandleSingleReuse.mockResolvedValue('ok')

      const result = await service.save({ picture: 'pic.jpg', title: 'T', infoHeader: 'H', description: 'D', enabled: true, useImg: true })

      expect(mockRepo.create).toHaveBeenCalledOnce()
      expect(mockHandleSingleReuse).toHaveBeenCalledWith('pic.jpg')
      expect(result.id).toBe(TEST_ID)
    })
  })

  describe('update', () => {
    it('updates front page and syncs old image', async () => {
      mockRepo.getById.mockResolvedValue({ id: TEST_ID, picture: 'old.jpg', title: 'T', info_header: 'H', description: 'D', enabled: true })
      mockRepo.update.mockResolvedValue({ id: TEST_ID, picture: 'new.jpg', title: 'T', info_header: 'H', description: 'D', enabled: true })

      const result = await service.update(TEST_ID, { picture: 'new.jpg', title: 'T2', infoHeader: 'H2', description: 'D2', enabled: true, useImg: true, saver: false })

      expect(mockHandleSingleReuse).toHaveBeenCalledWith('new.jpg')
      expect(mockSyncImageOnUpdate).toHaveBeenCalledWith('old.jpg', false)
      expect(result.picture).toBe('new.jpg')
    })

    it('throws NOT_FOUND if item does not exist', async () => {
      mockRepo.getById.mockResolvedValue(null)
      await expect(service.update('bad-id', { picture: '', title: '', infoHeader: '', description: '', enabled: true, useImg: false, saver: false }))
        .rejects.toMatchObject({ code: ErrorCode.NOT_FOUND })
    })
  })

  describe('delete', () => {
    it('deletes front page and syncs image', async () => {
      mockRepo.getById.mockResolvedValue({ id: TEST_ID, picture: 'pic.jpg', title: 'T' })
      mockRepo.delete.mockResolvedValue(undefined)

      const result = await service.delete(TEST_ID, true)

      expect(mockRepo.delete).toHaveBeenCalledWith(TEST_ID)
      expect(mockSyncImageOnUpdate).toHaveBeenCalledWith('pic.jpg', true)
      expect(result).toContain('eliminada exitosamente')
    })
  })

  describe('getById', () => {
    it('returns public mapped front page', async () => {
      mockRepo.getById.mockResolvedValue({ id: TEST_ID, picture: 'pic.jpg', title: 'T', info_header: 'H', description: 'D', enabled: true })
      const result = await service.getById(TEST_ID)
      expect(result).toEqual({ id: TEST_ID, picture: 'pic.jpg', title: 'T', infoHeader: 'H', description: 'D', enabled: true })
    })
  })
})
