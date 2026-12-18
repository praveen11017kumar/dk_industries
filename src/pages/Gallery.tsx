import { useState } from 'react'

import { Container } from '../components/Container'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { images, type ImageKey } from '../content'
import { useTitle } from '../lib/useTitle'

type GalleryItem = { name: string; image: ImageKey }

const galleryItems: GalleryItem[] = [
  { name: 'Limestone', image: 'lime_stone' },
  { name: 'Limestone Powder', image: 'lime_stone_powder' },
  { name: 'Quick Lime', image: 'quick_lime' },
  { name: 'Quick Lime Lumps', image: 'quick_lime_lumps' },
  { name: 'Quick Lime Powder', image: 'quick_lime_powder' },
  { name: 'Hydrated Lime', image: 'hydrated_lime' },
  { name: 'PCC', image: 'pcc_lime' },
  { name: 'Lime Stone Grit', image: 'lime_stone_grit' },
  { name: 'Bagged Lime Inventory', image: 'bagged_lime_inventory' },
  { name: 'Dispatch Bay', image: 'dispatch_bay' },
  { name: 'Logistics Access Yard', image: 'logistics_access_yard' },
  { name: 'Storage Warehouse', image: 'storage_warehouse' },
]

export function Gallery() {
  useTitle('Gallery')
  const [selected, setSelected] = useState<GalleryItem | null>(null)

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={{ sans: 'Few glimpse of our work, site and products' }}
        lead="Explore our lime products and the industries they serve."
      />
      <section className="py-16 lg:py-24" aria-label="Industry and product images">
        <Container>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
            {galleryItems.map((item) => (
              <button
                key={item.image}
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`View ${item.name} image`}
                className="group block w-full rounded-[14px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sea"
              >
                <Photo name={item.image} alt="" className="aspect-[4/3] rounded-[14px]" />
                <span className="mt-3 block text-[15px] font-medium text-ink">{item.name}</span>
              </button>
            ))}
          </div>
        </Container>
      </section>
      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.name ?? 'Image preview'}
      >
        {selected && (
          <img
            src={images[selected.image]}
            alt={selected.name}
            className="mx-auto max-h-[70vh] w-full rounded-[12px] object-contain"
          />
        )}
      </Modal>
    </>
  )
}
