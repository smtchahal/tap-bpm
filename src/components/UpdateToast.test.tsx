import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { offerUpdate } from '../appUpdate'
import { UpdateToast } from './UpdateToast'

describe('UpdateToast', () => {
  it('shows nothing until an update is ready', () => {
    render(<UpdateToast />)

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('updates from its button', () => {
    const apply = vi.fn<() => void>()
    render(<UpdateToast />)
    act(() => offerUpdate(apply))
    expect(screen.getByRole('status')).toHaveTextContent(/new version/i)

    fireEvent.click(screen.getByRole('button', { name: /update/i }))

    expect(apply).toHaveBeenCalledOnce()
  })

  it('goes away when dismissed, without updating', () => {
    const apply = vi.fn<() => void>()
    render(<UpdateToast />)
    act(() => offerUpdate(apply))

    fireEvent.click(screen.getByRole('button', { name: /not now/i }))

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(apply).not.toHaveBeenCalled()
  })
})
