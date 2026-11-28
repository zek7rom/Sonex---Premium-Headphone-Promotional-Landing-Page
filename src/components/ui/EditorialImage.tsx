import { AssetImage } from './AssetImage'
export function EditorialImage({ name, alt, className = '', sizes = '(min-width: 768px) 50vw, 100vw', priority = false, width = 1536, height = 1024 }: { name: string; alt: string; className?: string; sizes?: string; priority?: boolean; width?: number; height?: number }) {
  return <AssetImage src={'/images/' + name + '.webp'} srcSet={'/images/' + name + '-640.webp 640w, /images/' + name + '-960.webp 960w, /images/' + name + '.webp 1536w'} sizes={sizes} alt={alt} width={width} height={height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" className={className} />
}
