/// <reference types="vite/client" />
import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { hivelink } from './work'
import HivelinkProduct from '../pages/HivelinkProduct'

vi.mock('vite-react-ssg', () => ({ Head: () => null }))

const PLAY = 'https://play.google.com/store/apps/details?id=com.midybee.hivelink'
const APP_STORE = 'https://apps.apple.com/app/id6840786338'

// Every source file except tests, as raw text, to catch stale copy anywhere.
const sources = import.meta.glob(['../**/*.{ts,tsx}', '!../**/*.test.{ts,tsx}'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

describe('HiveLink is presented as a released app', () => {
  it('links to Google Play and the App Store', () => {
    expect(hivelink.stores).toEqual([
      { name: 'App Store', url: APP_STORE },
      { name: 'Google Play', url: PLAY },
    ])
  })

  it('no page still calls HiveLink a test build', () => {
    const stale = Object.entries(sources)
      .filter(([, text]) => /internal testing|testing it internally|Public downloads are currently unavailable/i.test(text))
      .map(([path]) => path)
    expect(stale).toEqual([])
  })

  it('states the current rider limits, not the old 20', () => {
    const text = JSON.stringify(hivelink)
    expect(text).not.toMatch(/20 riders/)
    expect(text).toMatch(/10 riders/)
    expect(text).toMatch(/50/)
  })

  it('the product page shows both store buttons and the app screenshots', () => {
    render(
      <MemoryRouter>
        <HivelinkProduct />
      </MemoryRouter>,
    )
    const stores = screen.getByRole('group', { name: 'Download HiveLink' })
    const hrefs = within(stores).getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual([APP_STORE, PLAY])
    const shots = screen.getAllByRole('img').map((img) => img.getAttribute('src'))
    expect(shots).toEqual(expect.arrayContaining(hivelink.screenshots.map((s) => s.src)))
    expect(hivelink.screenshots.length).toBe(5)
  })
})
