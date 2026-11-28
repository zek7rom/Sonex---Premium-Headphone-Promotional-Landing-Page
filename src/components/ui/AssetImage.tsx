import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import type { ImgHTMLAttributes } from 'react'
export function AssetImage({ alt, className = '', ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failedSource, setFailedSource] = useState<string | null>(null)
  if (failedSource === props.src) return <div className={'image-fallback ' + className} role="img" aria-label={alt}><ImageOff size={30} aria-hidden="true" /><span>Image unavailable</span><small>SONEX demonstration asset</small></div>
  return <img {...props} alt={alt} className={className} onError={() => setFailedSource(props.src ?? '')} />
}
