import { variants } from '../../data/product'
import type { VariantId } from '../../data/product'
export function ColorSelector({ selected, onChange }: { selected: VariantId; onChange: (id: VariantId) => void }) {
  return <fieldset className="color-selector"><legend>Choose your finish <span aria-live="polite">{variants.find(v => v.id === selected)!.name}</span></legend><div className="swatches">{variants.map(variant => <label className={'swatch' + (selected === variant.id ? ' selected' : '')} key={variant.id}>
    <input type="radio" name="color" value={variant.id} checked={selected === variant.id} onChange={() => onChange(variant.id)} aria-label={variant.name} />
    <span style={{ backgroundColor: variant.color }} aria-hidden="true" />
  </label>)}</div></fieldset>
}
