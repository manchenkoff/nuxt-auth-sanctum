import { describe, expect, it } from 'vitest'
import { getByPath } from '../../../src/runtime/utils/getByPath'

describe('getByPath', () => {
  it.each([
    ['token', { token: 'abc' }],
    ['access_token', { access_token: 'abc' }],
    ['data.token', { data: { token: 'abc' } }],
    ['data.auth.access_token', { data: { auth: { access_token: 'abc' } } }],
    ['data.0.token', { data: [{ token: 'abc' }] }],
  ] as const)('resolves %s', (path, source) => {
    expect(getByPath(source, path)).toBe('abc')
  })

  it.each([
    ['token', undefined],
    ['token', {}],
    ['data.token', { data: null }],
    ['data.token', { data: 'abc' }],
    ['data.toString', { data: {} }],
    ['', { '': 'abc' }],
    [' ', { ' ': 'abc' }],
    ['.token', { '': { token: 'abc' } }],
    ['data..token', { data: { '': { token: 'abc' } } }],
    ['data.', { data: { '': 'abc' } }],
  ] as const)('returns undefined for unresolved path "%s"', (path, source) => {
    expect(getByPath(source, path)).toBeUndefined()
  })
})
