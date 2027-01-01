import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { applyUpdatesInBackground, offerUpdate } from './appUpdate'

function sendToBackground() {
  vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden')
  document.dispatchEvent(new Event('visibilitychange'))
}

describe('a pending app update', () => {
  const apply = vi.fn()
  let stop = () => {}

  beforeEach(async () => {
    apply.mockClear()
    vi.stubGlobal('matchMedia', () => ({ matches: false }))
    localStorage.setItem('tap-bpm-settings', JSON.stringify({ showVisualizer: false }))
    HTMLCanvasElement.prototype.getContext = vi.fn(() => null)
    stop = applyUpdatesInBackground()
    const { default: App } = await import('./App')
    render(<App />)
    act(() => offerUpdate(apply))
  })
  afterEach(() => {
    stop()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('applies in the background when nothing has been tapped', () => {
    sendToBackground()

    expect(apply).toHaveBeenCalledOnce()
  })

  it('waits while a tempo is on screen', () => {
    fireEvent.keyDown(window, { key: 'a' })
    sendToBackground()

    expect(apply).not.toHaveBeenCalled()
  })

  it("doesn't count keys pressed on the toast as taps", () => {
    fireEvent.keyDown(screen.getByRole('button', { name: 'Not now' }), { key: 'Enter' })
    sendToBackground()

    expect(apply).toHaveBeenCalledOnce()
  })
})
