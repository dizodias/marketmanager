import { describe, expect, it } from 'vitest'
import { isValidSkuFormat, suggestSkuFromProductName } from './skuSuggestion'

describe('suggestSkuFromProductName', () => {
  it('builds a readable SKU from category and product words', () => {
    expect(suggestSkuFromProductName('Arroz Branco Tipo 1 5kg', { categoryCode: 'GRAOS' })).toBe(
      'GRAO-ARR-BRA-TIPO-1',
    )
  })

  it('drops accents and stop words', () => {
    expect(suggestSkuFromProductName('Café Torrado e Moído', { categoryCode: 'BEB' })).toBe(
      'BEB-CAFE-TOR-MOI',
    )
  })

  it('adds a numeric suffix when the SKU is already taken', () => {
    expect(suggestSkuFromProductName('Leite')).toBe('LEITE')
    expect(suggestSkuFromProductName('Leite', { existingSkus: ['LEITE'] })).toBe('LEITE-01')
    expect(suggestSkuFromProductName('Leite', { existingSkus: ['leite', 'LEITE-01'] })).toBe('LEITE-02')
  })

  it('ignores the SKU of the product being edited', () => {
    expect(
      suggestSkuFromProductName('Leite', { existingSkus: ['LEITE'], excludeSku: 'leite' }),
    ).toBe('LEITE')
  })

  it('returns an empty suggestion for names that are too short', () => {
    expect(suggestSkuFromProductName('')).toBe('')
    expect(suggestSkuFromProductName('a')).toBe('')
    expect(suggestSkuFromProductName(null)).toBe('')
  })

  it('always produces a valid SKU', () => {
    const names = ['Detergente Líquido Neutro 500ml', 'Pão Francês', 'Água Mineral sem Gás 1,5L']
    for (const name of names) {
      expect(isValidSkuFormat(suggestSkuFromProductName(name, { categoryCode: 'MERCEARIA' }))).toBe(true)
    }
  })
})

describe('isValidSkuFormat', () => {
  it('accepts 3 to 50 alphanumeric characters with dashes', () => {
    expect(isValidSkuFormat('ARZ-BRA-01')).toBe(true)
    expect(isValidSkuFormat('abc-1')).toBe(true)
  })

  it('rejects SKUs that are too short, too long or start with a dash', () => {
    expect(isValidSkuFormat('ab')).toBe(false)
    expect(isValidSkuFormat('A'.repeat(51))).toBe(false)
    expect(isValidSkuFormat('-ABC')).toBe(false)
    expect(isValidSkuFormat(undefined)).toBe(false)
  })
})
