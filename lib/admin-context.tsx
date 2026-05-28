'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { type Product, type SiteSettings, products as initialProducts, defaultSettings } from './data'

interface AdminContextType {
  products: Product[]
  settings: SiteSettings
  addProduct: (product: Product) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  updateSettings: (settings: Partial<SiteSettings>) => void
  isAuthenticated: boolean
  login: (password: string) => boolean
  logout: () => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

const ADMIN_PASSWORD = 'admin123' // In production, use proper auth

export function AdminProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('achaar-products')
    const savedSettings = localStorage.getItem('achaar-settings')
    const savedAuth = localStorage.getItem('achaar-admin-auth')

    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts))
      } catch {
        setProducts(initialProducts)
      }
    }

    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings))
      } catch {
        setSettings(defaultSettings)
      }
    }

    if (savedAuth === 'true') {
      setIsAuthenticated(true)
    }

    setIsHydrated(true)
  }, [])

  // Save to localStorage
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('achaar-products', JSON.stringify(products))
    }
  }, [products, isHydrated])

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('achaar-settings', JSON.stringify(settings))
    }
  }, [settings, isHydrated])

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, product])
  }

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    )
  }

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const updateSettings = (updates: Partial<SiteSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }))
  }

  const login = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      localStorage.setItem('achaar-admin-auth', 'true')
      return true
    }
    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('achaar-admin-auth')
  }

  return (
    <AdminContext.Provider
      value={{
        products,
        settings,
        addProduct,
        updateProduct,
        deleteProduct,
        updateSettings,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider')
  }
  return context
}
