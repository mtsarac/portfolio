import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { cvFiles } from './cvFiles'

const publicDir = fileURLToPath(new URL('../../../public', import.meta.url))

describe('cvFiles', () => {
  it('point to PDFs that exist in public/', () => {
    const missing = Object.values(cvFiles).filter((href) => !existsSync(`${publicDir}${href}`))

    expect(missing).toEqual([])
  })
})
