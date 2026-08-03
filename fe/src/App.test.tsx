import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ status: 'ok' }),
        }),
      ) as unknown as typeof fetch,
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders the heading', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /fullstack ci\/cd playground/i }),
    ).toBeInTheDocument()
  })

  it('shows API status once the health check resolves', async () => {
    render(<App />)
    await waitFor(() =>
      expect(screen.getByTestId('api-status')).toHaveTextContent('API status: ok'),
    )
  })

  it('increments the counter on click', async () => {
    const user = userEvent.setup()
    render(<App />)
    const button = screen.getByRole('button', { name: /count is 0/i })
    await user.click(button)
    expect(screen.getByRole('button', { name: /count is 1/i })).toBeInTheDocument()
  })
})
