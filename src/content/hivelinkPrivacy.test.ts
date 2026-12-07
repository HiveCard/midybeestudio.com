/// <reference types="vite/client" />
import { describe, it, expect } from 'vitest'
import * as privacy from './hivelink'

const sources = import.meta.glob(['../pages/HivelinkPrivacy.tsx', '../pages/HivelinkDataDeletion.tsx'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

describe('HiveLink privacy content matches the app', () => {
  const all = JSON.stringify(privacy)
  const pages = (sources['../pages/HivelinkPrivacy.tsx'] ?? '') + (sources['../pages/HivelinkDataDeletion.tsx'] ?? '')

  it('names the services the app really uses, not the retired Overpass', () => {
    expect(all + pages).not.toMatch(/Overpass/i)
    for (const name of ['Firebase', 'Google Maps', 'Google Places', 'Mapbox', 'OpenStreetMap', 'Crashlytics']) {
      expect(all).toContain(name)
    }
  })

  it('states the real deletion timings: 24 hours abandoned, 90 days bug reports', () => {
    expect(all).toMatch(/24 hours with no sign of life/)
    expect(all).toMatch(/90 days/)
    expect(all + pages).not.toMatch(/within 60 seconds|every 10 minutes|within 10 minutes/)
  })

  it('does not claim server checks the rules do not make', () => {
    expect(pages).not.toMatch(/±60 s|one write per second/)
  })

  it('does not claim nothing stays on the phone (the Ride Log does)', () => {
    expect(pages).not.toMatch(/not on our servers, and not on your\s+phone/)
  })

  it('lists the current signal names', () => {
    expect(all).not.toMatch(/LOW BATT|CAUTION/)
    expect(all).toMatch(/HAZARD/)
  })
})
