import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Testing Library's automatic cleanup needs global hooks, which are disabled here, so clean up explicitly.
afterEach(() => {
  cleanup()
})
