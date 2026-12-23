import { cn } from '../../lib/cn'

/**
 * TEMPORARY placeholder for a Figma SVG that has not been downloaded yet (see asset-manifest.md).
 * It reserves the exact icon footprint with a dashed cyan outline and never draws a substitute icon.
 * It is hidden from assistive technology. Replace each instance with the real SVG once it is verified.
 * `data-asset-pending` holds the Figma node ID so placeholders can be found and replaced.
 */
export interface AssetPlaceholderProps {
  /** Icon width and height in px, matching the Figma node. */
  size: number
  /** Figma node ID from the asset manifest, e.g. "1:8". */
  manifestId: string
  shape?: 'square' | 'circle'
  className?: string
}

export function AssetPlaceholder({ size, manifestId, shape = 'square', className }: AssetPlaceholderProps) {
  return (
    <span
      aria-hidden="true"
      data-asset-pending={manifestId}
      className={cn(
        'inline-block shrink-0 border border-dashed border-accent-cyan/60',
        shape === 'circle' ? 'rounded-full' : 'rounded-xs',
        className,
      )}
      style={{ width: size, height: size }}
    />
  )
}
