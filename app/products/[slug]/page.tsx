'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import { ShoppingCart, Minus, Plus, Flame, Clock, Package, ChevronLeft } from 'lucide-react'
import { products } from '@/lib/data'
import { useCart } from '@/lib/cart-context'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useToast } from '@/components/ui/use-toast'
import { ToastAction } from '@/components/ui/toast'

function SpiceLevelIndicator({ level }: { level: number }) {
  return (
    <div className="flex gap-1" aria-label={`Spice level ${level} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Flame
          key={i}
          className={`h-5 w-5 ${
            i <= level ? 'text-primary fill-primary' : 'text-muted-foreground/30'
          }`}
        />
      ))}
    </div>
  )
}

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const product = products.find((p) => p.slug === resolvedParams.slug)
  
  const [selectedWeight, setSelectedWeight] = useState(product?.prices[0])
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const { addToCart } = useCart()
  const { toast } = useToast()

  if (!product) {
    notFound()
  }

  const handleAddToCart = () => {
    if (!selectedWeight) return
    for (let i = 0; i < quantity; i++) {
      addToCart(product.id, selectedWeight.weight, selectedWeight.price)
    }
    toast({
      title: 'Added to Cart',
      description: `${product.name} (${selectedWeight.weight}) × ${quantity} has been added to your cart.`,
      action: (
        <ToastAction altText="View Cart" asChild>
          <Link href="/cart">View Cart</Link>
        </ToastAction>
      ),
    })
    setQuantity(1)
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  // Placeholder images for the product gallery
  const imageUrls = [
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=800&fit=crop&q=80',
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&h=800&fit=crop&q=80',
    'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=800&fit=crop&q=80',
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Products
          </Link>
        </nav>

        {/* Product Detail */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted mb-4">
              <Image
                src={imageUrls[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.isBestSeller && (
                <span className="absolute top-4 left-4 bg-secondary text-secondary-foreground text-sm font-bold px-4 py-2 rounded-full">
                  Best Seller
                </span>
              )}
            </div>
            <div className="flex gap-3">
              {imageUrls.map((url, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={url}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              {product.name}
            </h1>
            <p className="text-muted-foreground text-lg mb-6">{product.description}</p>

            {/* Spice Level */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-foreground font-medium">Spice Level:</span>
              <SpiceLevelIndicator level={product.spiceLevel} />
              <span className="text-muted-foreground text-sm">
                ({product.spiceLevel === 1 ? 'Mild' : product.spiceLevel === 5 ? 'Very Hot' : `Level ${product.spiceLevel}`})
              </span>
            </div>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <Card className="p-4 flex items-center gap-3">
                <Clock className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Shelf Life</p>
                  <p className="font-medium text-foreground">{product.shelfLife}</p>
                </div>
              </Card>
              <Card className="p-4 flex items-center gap-3">
                <Package className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Taste</p>
                  <p className="font-medium text-foreground text-sm">{product.tasteProfile}</p>
                </div>
              </Card>
            </div>

            {/* Weight Selection */}
            <div className="mb-6">
              <label className="block text-foreground font-medium mb-3">Select Weight</label>
              <div className="flex flex-wrap gap-3">
                {product.prices.map((option) => (
                  <button
                    key={option.weight}
                    onClick={() => setSelectedWeight(option)}
                    className={`px-6 py-3 rounded-xl border-2 transition-all ${
                      selectedWeight?.weight === option.weight
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:border-primary bg-card'
                    }`}
                  >
                    <span className="font-medium">{option.weight}</span>
                    <span className="ml-2 text-sm opacity-80">₹{option.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Display */}
            <div className="mb-6">
              <span className="text-3xl font-bold text-primary">
                ₹{selectedWeight?.price || product.prices[0].price}
              </span>
              <span className="text-muted-foreground ml-2">
                for {selectedWeight?.weight || product.prices[0].weight}
              </span>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border rounded-xl overflow-hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-5 w-5" />
                </Button>
                <span className="px-6 font-medium text-lg">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={product.isOutOfStock}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {product.isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </Button>
            </div>

            {/* Product Details Accordion */}
            <div className="space-y-4">
              <details className="group border rounded-xl overflow-hidden" open>
                <summary className="cursor-pointer p-4 bg-muted font-medium flex justify-between items-center">
                  Ingredients
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="p-4 bg-card">
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {product.ingredients.map((ingredient) => (
                      <li key={ingredient}>{ingredient}</li>
                    ))}
                  </ul>
                </div>
              </details>

              <details className="group border rounded-xl overflow-hidden">
                <summary className="cursor-pointer p-4 bg-muted font-medium flex justify-between items-center">
                  Storage Instructions
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="p-4 bg-card">
                  <p className="text-muted-foreground">{product.storageInstructions}</p>
                </div>
              </details>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-balance">
              You May Also Like
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
