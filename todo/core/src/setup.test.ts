import { expect, test } from 'vitest'

test('an absent item is undefined', () => {
  const items: string[] = []
  const first: string | undefined = items[0]
  expect(first).toBeUndefined()
})
