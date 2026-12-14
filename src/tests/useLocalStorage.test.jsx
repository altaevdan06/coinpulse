import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useLocalStorage } from '../hooks/useLocalStorage'

describe('useLocalStorage hook', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('reads initial value and updates localStorage on state change', () => {
    const { result } = renderHook(() => useLocalStorage('test_key', ['bitcoin']))
    expect(result.current[0]).toEqual(['bitcoin'])

    act(() => {
      result.current[1](['bitcoin', 'solana'])
    })

    expect(result.current[0]).toEqual(['bitcoin', 'solana'])
    expect(JSON.parse(window.localStorage.getItem('test_key'))).toEqual(['bitcoin', 'solana'])
  })
})