import { expect, it } from 'vitest'
import manifest from './fixtures/insurance-logos.json'
import { insuranceLogo } from './insuranceLogos'

it('maps all imported Klingo images and preserves initials for every missing logo', () => {
  expect(manifest.operators).toHaveLength(54)
  let count = 0
  for (const operator of manifest.operators) {
    const logo = insuranceLogo(operator.name)
    if (operator.status === 'no_logo') {
      expect(logo).toBeUndefined()
      continue
    }
    count++
    expect(logo).toBe(`/insurance/${operator.file}`)
  }
  expect(count).toBe(32)
})
