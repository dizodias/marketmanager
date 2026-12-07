import { describe, expect, it } from 'vitest'
import { httpStatusTone, inventoryActionTone } from './monitorFriendly'

describe('monitor tones', () => {
  it('maps HTTP status codes to UI tones', () => {
    expect(httpStatusTone(200)).toBe('success')
    expect(httpStatusTone(204)).toBe('success')
    expect(httpStatusTone(302)).toBe('neutral')
    expect(httpStatusTone(404)).toBe('warning')
    expect(httpStatusTone(500)).toBe('danger')
  })

  it('maps inventory actions to UI tones', () => {
    expect(inventoryActionTone('STOCK_RECEIVED')).toBe('success')
    expect(inventoryActionTone('STOCK_ADJUSTED')).toBe('neutral')
    expect(inventoryActionTone('LOSS')).toBe('danger')
  })
})
