import { describe, expect, it } from 'vitest'
import { categoryLabel, productTypeLabel, translateCatalogDescription } from './catalogLabels'

const dictionary = {
  'catalog.categories.BEB.name': 'Beverages',
  'catalog.productTypes.KG.name': 'Sold by weight',
  'catalog.categories.BEB.description': 'Drinks and juices',
}
// Mimics i18next: returns defaultValue when the key is missing.
const t = (key, { defaultValue } = {}) => dictionary[key] ?? defaultValue

describe('catalog labels', () => {
  it('uses the translation when the code is known', () => {
    expect(categoryLabel(t, { code: 'BEB', name: 'Bebidas' })).toBe('Beverages')
    expect(productTypeLabel(t, { code: 'KG', name: 'Quilo' })).toBe('Sold by weight')
  })

  it('falls back to the stored name, then the code', () => {
    expect(categoryLabel(t, { code: 'LIMP', name: 'Limpeza' })).toBe('Limpeza')
    expect(categoryLabel(t, { code: 'LIMP' })).toBe('LIMP')
  })

  it('shows a dash for missing values', () => {
    expect(categoryLabel(t, null)).toBe('—')
    expect(productTypeLabel(t, undefined)).toBe('—')
  })

  it('translates descriptions with the same fallback rules', () => {
    expect(translateCatalogDescription(t, 'categories', 'BEB', 'Bebidas')).toBe('Drinks and juices')
    expect(translateCatalogDescription(t, 'categories', 'LIMP', 'Produtos de limpeza')).toBe(
      'Produtos de limpeza',
    )
    expect(translateCatalogDescription(t, 'categories', null, undefined)).toBe('')
  })
})
