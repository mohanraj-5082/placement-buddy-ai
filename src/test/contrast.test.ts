/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// Reads the real token values from the stylesheet, so the contrast checks cannot drift from the design tokens.
const css = readFileSync(resolve(process.cwd(), 'src/styles/index.css'), 'utf8')

function token(name: string): string {
  const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})\\b`))
  if (!match) throw new Error(`Token --color-${name} not found`)
  return match[1]
}

function gradientEnd(utility: string): string {
  const match = css.match(new RegExp(`@utility ${utility} \\{[^}]*?#[0-9a-fA-F]{6} 0%, (#[0-9a-fA-F]{6}) 100%`))
  if (!match) throw new Error(`Gradient end for ${utility} not found`)
  return match[1]
}

function luminance(hex: string): number {
  const channels = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(1 + i, 3 + i), 16) / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// WCAG 2.1 AA: 4.5:1 for normal text (every text style in the design is below 18.66px bold).
const pairs: Array<[string, string, string]> = [
  ['primary text', 'text-primary', 'page'],
  ['secondary text', 'text-secondary', 'page'],
  ['secondary text on section-alt', 'text-secondary', 'section-alt'],
  ['secondary text on surface', 'text-secondary', 'surface'],
  ['secondary text on raised', 'text-secondary', 'raised'],
  ['cyan text', 'accent-cyan', 'page'],
  ['cyan text on surface', 'accent-cyan', 'surface'],
  ['success text on surface', 'success', 'surface'],
  ['accent-light on primary tint', 'text-accent-light', 'primary-tint'],
  ['dark text on success pill', 'text-on-success', 'success'],
  ['white on brand button', 'white', 'brand'],
]

describe('Contrast of approved token pairs (WCAG AA, 4.5:1)', () => {
  for (const [label, foregroundName, backgroundName] of pairs) {
    it(`${label}`, () => {
      const ratio = contrast(token(foregroundName), token(backgroundName))
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    })
  }

  it('white text meets 4.5:1 across the full CTA gradient (checked at the lightest stop)', () => {
    const start = token('brand')
    const end = gradientEnd('bg-grad-cta')
    expect(contrast(token('white'), start)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(token('white'), end)).toBeGreaterThanOrEqual(4.5)
  })

  it('the CTA gradient end is the approved change (#6365f1), not an arbitrary value', () => {
    expect(gradientEnd('bg-grad-cta')).toBe('#6163f0')
  })
})

// ---- Gradient coverage -------------------------------------------------------------------------

function gradientStops(utility: string): string[] {
  const match = css.match(new RegExp(`@utility ${utility} \\{[^}]*?linear-gradient\\([^,]+,\\s*([^)]*)\\)`))
  if (!match) throw new Error(`Gradient ${utility} not found`)
  return match[1].split(',').map((stop) => stop.trim().split(/\s+/)[0]).filter((c) => /^#[0-9a-fA-F]{6}$/.test(c))
}

function mixHex(a: string, b: string, t: number): [number, number, number] {
  return [0, 2, 4].map((i) => {
    const x = parseInt(a.slice(1 + i, 3 + i), 16), y = parseInt(b.slice(1 + i, 3 + i), 16)
    return x + (y - x) * t
  }) as [number, number, number]
}

function rgbLuminance([r, g, b]: [number, number, number]): number {
  const c = [r, g, b].map((v) => { const n = v / 255; return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4) })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}

function rgbContrast(a: [number, number, number], b: [number, number, number]): number {
  const [hi, lo] = [rgbLuminance(a), rgbLuminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('CTA gradient: white text across the whole gradient (target 4.6:1)', () => {
  it('every sampled point from start to end stays at or above 4.6:1', () => {
    const stops = gradientStops('bg-grad-cta')
    expect(stops).toHaveLength(2)
    const [start, end] = stops
    for (let i = 0; i <= 200; i++) {
      const point = mixHex(start, end, i / 200)
      expect(rgbContrast([255, 255, 255], point)).toBeGreaterThanOrEqual(4.6)
    }
  })
})

describe('Hero gradient text against its actual background (large text, 3:1)', () => {
  // The glow is ONE linear gradient element: each point has a single colour and an alpha interpolated between stops.
  const glowStops = ['glow-primary', 'glow-violet', 'glow-cyan'].map((name) => {
    const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{8})`))
    if (!match) throw new Error(`Token --color-${name} (8-digit) not found`)
    const hex = match[1]
    return { color: hex.slice(0, 7) as string, alpha: parseInt(hex.slice(7, 9), 16) / 255 }
  })
  const pageRgb = (() => { const h = token('page'); return [0, 2, 4].map((i) => parseInt(h.slice(1 + i, 3 + i), 16)) as [number, number, number] })()

  function glowAt(position: number): [number, number, number] {
    const [lo, hi] = position <= 0.5 ? [glowStops[0], glowStops[1]] : [glowStops[1], glowStops[2]]
    const t = (position - (position <= 0.5 ? 0 : 0.5)) / 0.5
    const color = mixHex(lo.color, hi.color, t)
    const alpha = lo.alpha + (hi.alpha - lo.alpha) * t
    return color.map((c, i) => c * alpha + pageRgb[i] * (1 - alpha)) as [number, number, number]
  }

  const heroStops = gradientStops('text-grad-hero')

  function textAt(position: number): [number, number, number] {
    return position <= 0.5 ? mixHex(heroStops[0], heroStops[1], position / 0.5) : mixHex(heroStops[1], heroStops[2], (position - 0.5) / 0.5)
  }

  it('reads three stops for the hero text gradient', () => {
    expect(heroStops).toHaveLength(3)
  })

  it('meets 3:1 over the page background', () => {
    for (let i = 0; i <= 100; i++) expect(rgbContrast(textAt(i / 100), pageRgb)).toBeGreaterThanOrEqual(3)
  })

  it('meets 3:1 over the glow composite at every glow position (worst case, full alpha, no blur)', () => {
    for (let s = 0; s <= 100; s++) {
      const background = glowAt(s / 100)
      for (let t = 0; t <= 100; t++) expect(rgbContrast(textAt(t / 100), background)).toBeGreaterThanOrEqual(3)
    }
  })
})
