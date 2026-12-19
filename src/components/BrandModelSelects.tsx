'use client'

import { useEffect, useState } from 'react'
import type { Brand, Model } from '@/payload-types'
import { Select } from './ui'

type ModelOption = Pick<Model, 'id' | 'name'>

type BrandModelSelectsProps = {
  brands: Pick<Brand, 'id' | 'name'>[]
  initialBrand?: string
  initialModel?: string
  initialModels?: ModelOption[]
  showLabels?: boolean
}

export function BrandModelSelects({
  brands,
  initialBrand = '',
  initialModel = '',
  initialModels = [],
  showLabels = false,
}: BrandModelSelectsProps) {
  const [brand, setBrand] = useState(initialBrand)
  const [model, setModel] = useState(initialModel)
  const [models, setModels] = useState<ModelOption[] | 'loading' | 'error'>(initialModels)
  const loading = models === 'loading'

  useEffect(() => {
    if (!loading) return
    const controller = new AbortController()

    async function loadModels() {
      try {
        const params = new URLSearchParams({ brand })
        const response = await fetch(`/api/vehicle-models?${params}`, { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const options: ModelOption[] = await response.json()
        if (!controller.signal.aborted) setModels(options)
      } catch {
        if (!controller.signal.aborted) setModels('error')
      }
    }

    void loadModels()
    return () => controller.abort()
  }, [brand, loading])

  function changeBrand(value: string) {
    setBrand(value)
    setModel('')
    setModels(value ? 'loading' : [])
  }

  const options = Array.isArray(models) ? models : []
  let placeholder = showLabels ? 'Wszystkie modele' : 'Model'
  if (loading) placeholder = 'Ładowanie modeli…'
  else if (models === 'error') placeholder = 'Błąd pobierania modeli'
  else if (brand && !options.length) placeholder = 'Brak modeli'

  const labelClass = showLabels ? 'block text-sm font-semibold' : undefined

  return (
    <>
      <label className={labelClass}>
        {showLabels && <span className="mb-2 block">Marka</span>}
        <Select
          name="brand"
          aria-label="Marka"
          value={brand}
          onChange={(event) => changeBrand(event.target.value)}
        >
          <option value="">{showLabels ? 'Wszystkie marki' : 'Marka'}</option>
          {brands.map(({ id, name }) => (
            <option key={id} value={name}>
              {name}
            </option>
          ))}
        </Select>
      </label>

      <div>
        <label className={labelClass}>
          {showLabels && <span className="mb-2 block">Model</span>}
          <Select
            name="model"
            aria-label="Model"
            value={model}
            onChange={(event) => setModel(event.target.value)}
            disabled={!brand || !options.length}
            aria-busy={loading}
            className="disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500"
          >
            <option value="">{placeholder}</option>
            {options.map(({ id, name }) => (
              <option key={id} value={name}>
                {name}
              </option>
            ))}
          </Select>
        </label>
        {models === 'error' && (
          <button
            type="button"
            className="mt-1 text-sm text-brand hover:underline"
            onClick={() => setModels('loading')}
          >
            Spróbuj ponownie
          </button>
        )}
      </div>
    </>
  )
}
