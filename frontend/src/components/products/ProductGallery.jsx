import { motion } from 'framer-motion'
import { useState } from 'react'

function ProductGallery({ product }) {
  const MotionDiv = motion.div
  const images = [product.image, product.image, product.image]
  const [selectedImage, setSelectedImage] = useState(images[0])

  return (
    <div className="grid gap-4 lg:grid-cols-[100px_minmax(0,1fr)]">
      <div className="flex gap-3 overflow-x-auto lg:flex-col">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            onClick={() => setSelectedImage(image)}
            className={`overflow-hidden rounded-[22px] border ${selectedImage === image ? 'border-blue-500' : 'border-slate-200 dark:border-white/10'}`}
          >
            <img src={image} alt="thumb" className="h-20 w-20 object-cover" />
          </button>
        ))}
      </div>
      <MotionDiv whileHover={{ scale: 1.02 }} className="overflow-hidden rounded-[32px] border border-slate-200/80 bg-white/80 p-4 shadow-[0_18px_50px_rgba(148,163,184,0.16)] dark:border-white/8 dark:bg-white/6">
        <div className="group overflow-hidden rounded-[28px] bg-slate-100 dark:bg-slate-900/80">
          <img src={selectedImage} alt={product.name} className="h-[520px] w-full object-cover transition duration-500 group-hover:scale-[1.08]" />
        </div>
      </MotionDiv>
    </div>
  )
}

export default ProductGallery
