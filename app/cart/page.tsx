'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, MessageCircle, User, MapPin } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { useCustomer } from '@/lib/customer-context'
import { products } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useState, useEffect } from 'react'
import { useToast } from '@/components/ui/use-toast'

function CartItem({ 
  productId, 
  weight, 
  quantity, 
  price 
}: { 
  productId: string
  weight: string
  quantity: number
  price: number 
}) {
  const { updateQuantity, removeFromCart } = useCart()
  const product = products.find((p) => p.id === productId)

  if (!product) return null

  const itemTotal = price * quantity

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
    >
      <Card className="p-4 md:p-6">
        <div className="flex gap-4">
          {/* Product Image */}
          <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden bg-muted shrink-0">
            <Image
              src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&h=200&fit=crop&q=80"
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <Link 
              href={`/products/${product.slug}`}
              className="hover:text-primary transition-colors"
            >
              <h3 className="font-bold text-foreground text-lg line-clamp-1">
                {product.name}
              </h3>
            </Link>
            <p className="text-muted-foreground text-sm mt-1">{weight}</p>
            <p className="text-primary font-medium mt-2">₹{price} each</p>

            {/* Mobile Price */}
            <p className="text-foreground font-bold mt-2 md:hidden">
              ₹{itemTotal}
            </p>

            {/* Quantity Controls */}
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center border rounded-lg overflow-hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => updateQuantity(productId, weight, quantity - 1)}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => updateQuantity(productId, weight, quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive hover:text-destructive"
                onClick={() => removeFromCart(productId, weight)}
              >
                <Trash2 className="h-5 w-5" />
                <span className="sr-only">Remove item</span>
              </Button>
            </div>
          </div>

          {/* Desktop Price */}
          <div className="hidden md:flex flex-col items-end justify-between">
            <p className="text-xl font-bold text-foreground">₹{itemTotal}</p>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-20"
    >
      <div className="w-32 h-32 mx-auto mb-8 bg-muted rounded-full flex items-center justify-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-4">Your cart is empty</h2>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        Looks like you haven&apos;t added any pickles to your cart yet. 
        Explore our delicious collection!
      </p>
      <Link href="/products">
        <Button size="lg">
          Browse Products
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </Link>
    </motion.div>
  )
}

export default function CartPage() {
  const { items, getCartTotal, clearCart, getWhatsAppUrl } = useCart()
  const { customer, isHydrated } = useCustomer()
  const { toast } = useToast()
  const total = getCartTotal()

  const [name, setName] = useState('')
  const [address, setAddress] = useState('')

  useEffect(() => {
    if (isHydrated && customer) {
      setName(customer.name)
      setAddress(customer.address)
    }
  }, [isHydrated, customer])

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !address) {
      toast({
        title: 'Error',
        description: 'Please provide your name and address to complete the order.',
        variant: 'destructive',
      })
      return
    }

    const whatsappUrl = getWhatsAppUrl(name, address)
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-center"
          >
            Your Cart
          </motion.h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-foreground">
                  {items.length} {items.length === 1 ? 'Item' : 'Items'}
                </h2>
                <Button variant="ghost" size="sm" onClick={clearCart}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Cart
                </Button>
              </div>
              
              {items.map((item) => (
                <CartItem
                  key={`${item.productId}-${item.weight}`}
                  {...item}
                />
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>
                  
                  {/* Items Breakdown */}
                  <div className="space-y-3 mb-6">
                    {items.map((item) => {
                      const product = products.find((p) => p.id === item.productId)
                      return (
                        <div key={`${item.productId}-${item.weight}`} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            {product?.name} ({item.weight}) × {item.quantity}
                          </span>
                          <span className="text-foreground">₹{item.price * item.quantity}</span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-medium text-foreground">Total</span>
                      <span className="text-2xl font-bold text-primary">₹{total}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Shipping will be calculated via WhatsApp
                    </p>
                  </div>

                  {/* Checkout Form */}
                  <form onSubmit={handleCheckout} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Your Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="name"
                          placeholder="John Doe"
                          className="pl-9"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Delivery Address
                      </Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Textarea
                          id="address"
                          placeholder="Enter your full address"
                          className="pl-9 min-h-[80px]"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Buy on WhatsApp
                    </Button>
                  </form>

                  <p className="text-center text-xs text-muted-foreground mt-4">
                    You will be redirected to WhatsApp to complete your order
                  </p>

                  {/* Continue Shopping */}
                  <Link href="/products" className="block mt-4">
                    <Button variant="outline" className="w-full">
                      Continue Shopping
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
