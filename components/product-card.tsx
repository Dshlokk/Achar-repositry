'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingCart, Eye, Flame } from 'lucide-react'
import { type Product } from '@/lib/data'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useToast } from '@/components/ui/use-toast'
import { ToastAction } from '@/components/ui/toast'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface ProductCardProps {
  product: Product
}

function SpiceLevelIndicator({ level }: { level: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Spice level ${level} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Flame
          key={i}
          className={`h-4 w-4 ${
            i <= level ? 'text-primary fill-primary' : 'text-muted-foreground/30'
          }`}
        />
      ))}
    </div>
  )
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedWeight, setSelectedWeight] = useState(product.prices[0])
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)
  const { addToCart } = useCart()
  const { toast } = useToast()

  const handleAddToCart = () => {
    addToCart(product.id, selectedWeight.weight, selectedWeight.price)
    toast({
      title: 'Added to Cart',
      description: `${product.name} (${selectedWeight.weight}) has been added to your cart.`,
      action: (
        <ToastAction altText="View Cart" asChild>
          <Link href="/cart">View Cart</Link>
        </ToastAction>
      ),
    })
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Card className="group overflow-hidden bg-card hover:shadow-xl transition-all duration-300">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={`https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=400&fit=crop&q=80`}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.isBestSeller && (
                <span className="bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  Best Seller
                </span>
              )}
              {product.isOutOfStock && (
                <span className="bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-full">
                  Out of Stock
                </span>
              )}
            </div>
            {/* Quick View Button */}
            <Button
              variant="secondary"
              size="sm"
              className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => setIsQuickViewOpen(true)}
            >
              <Eye className="h-4 w-4 mr-2" />
              Quick View
            </Button>
          </div>

          {/* Content */}
          <div className="p-4">
            <Link href={`/products/${product.slug}`}>
              <h3 className="font-bold text-lg text-foreground hover:text-primary transition-colors line-clamp-1">
                {product.name}
              </h3>
            </Link>
            <p className="text-muted-foreground text-sm mt-1 line-clamp-2">
              {product.shortDescription}
            </p>

            {/* Spice Level */}
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Spice:</span>
              <SpiceLevelIndicator level={product.spiceLevel} />
            </div>

            {/* Weight Options */}
            <div className="mt-3 flex flex-wrap gap-2">
              {product.prices.map((option) => (
                <button
                  key={option.weight}
                  onClick={() => setSelectedWeight(option)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    selectedWeight.weight === option.weight
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  {option.weight}
                </button>
              ))}
            </div>

            {/* Price and Add to Cart */}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xl font-bold text-primary">
                ₹{selectedWeight.price}
              </span>
              <Button
                size="sm"
                onClick={handleAddToCart}
                disabled={product.isOutOfStock}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Quick View Dialog */}
      <Dialog open={isQuickViewOpen} onOpenChange={setIsQuickViewOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{product.name}</DialogTitle>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
              <Image
                src={`https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=600&fit=crop&q=80`}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-muted-foreground mb-4">{product.description}</p>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm text-muted-foreground">Spice Level:</span>
                <SpiceLevelIndicator level={product.spiceLevel} />
              </div>
              <p className="text-sm mb-2">
                <strong>Taste:</strong> {product.tasteProfile}
              </p>
              <p className="text-sm mb-4">
                <strong>Shelf Life:</strong> {product.shelfLife}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {product.prices.map((option) => (
                  <button
                    key={option.weight}
                    onClick={() => setSelectedWeight(option)}
                    className={`text-sm px-4 py-2 rounded-full border transition-colors ${
                      selectedWeight.weight === option.weight
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    {option.weight} - ₹{option.price}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <Button onClick={handleAddToCart} className="flex-1">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
                <Link href={`/products/${product.slug}`}>
                  <Button variant="outline">View Details</Button>
                </Link>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
