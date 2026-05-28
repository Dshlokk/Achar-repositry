'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { type CartItem, products, defaultSettings } from './data'

interface CartContextType {
  items: CartItem[]
  addToCart: (productId: string, weight: string, price: number) => void
  removeFromCart: (productId: string, weight: string) => void
  updateQuantity: (productId: string, weight: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartCount: () => number
  generateWhatsAppMessage: (customerName: string, customerAddress: string) => string
  getWhatsAppUrl: (customerName: string, customerAddress: string) => string
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('achaar-cart')
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch {
        setItems([])
      }
    }
    setIsHydrated(true)
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('achaar-cart', JSON.stringify(items))
    }
  }, [items, isHydrated])

  const addToCart = (productId: string, weight: string, price: number) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.productId === productId && item.weight === weight
      )
      if (existingItem) {
        return prevItems.map((item) =>
          item.productId === productId && item.weight === weight
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevItems, { productId, weight, quantity: 1, price }]
    })
  }

  const removeFromCart = (productId: string, weight: string) => {
    setItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.productId === productId && item.weight === weight)
      )
    )
  }

  const updateQuantity = (productId: string, weight: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, weight)
      return
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.productId === productId && item.weight === weight
          ? { ...item, quantity }
          : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const getCartTotal = () => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getCartCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0)
  }

  const generateWhatsAppMessage = (customerName: string, customerAddress: string) => {
    if (items.length === 0) return ''

    const productLines = items.map((item) => {
      const product = products.find((p) => p.id === item.productId)
      const itemTotal = item.price * item.quantity
      return `${product?.name || 'Product'} - ${item.weight} × ${item.quantity} = ₹${itemTotal}`
    })

    const total = getCartTotal()

    return `Hello, I would like to order the following products:

${productLines.join('\n')}

*Total Amount: ₹${total}*

*Customer Details:*
Name: ${customerName}
Address: ${customerAddress}

Please confirm availability.`
  }

  const getWhatsAppUrl = (customerName: string, customerAddress: string) => {
    const message = generateWhatsAppMessage(customerName, customerAddress)
    const encodedMessage = encodeURIComponent(message)
    return `https://wa.me/${defaultSettings.whatsappNumber}?text=${encodedMessage}`
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        generateWhatsAppMessage,
        getWhatsAppUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
