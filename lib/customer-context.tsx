'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

interface Customer {
  name: string
  address: string
}

interface CustomerContextType {
  customer: Customer | null
  login: (customer: Customer) => void
  logout: () => void
  isHydrated: boolean
}

const CustomerContext = createContext<CustomerContextType | undefined>(undefined)

export function CustomerProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    const savedCustomer = localStorage.getItem('achaar-customer')
    if (savedCustomer) {
      try {
        setCustomer(JSON.parse(savedCustomer))
      } catch {
        setCustomer(null)
      }
    }
    setIsHydrated(true)
  }, [])

  const login = (newCustomer: Customer) => {
    setCustomer(newCustomer)
    localStorage.setItem('achaar-customer', JSON.stringify(newCustomer))
  }

  const logout = () => {
    setCustomer(null)
    localStorage.removeItem('achaar-customer')
  }

  return (
    <CustomerContext.Provider value={{ customer, login, logout, isHydrated }}>
      {children}
    </CustomerContext.Provider>
  )
}

export function useCustomer() {
  const context = useContext(CustomerContext)
  if (context === undefined) {
    throw new Error('useCustomer must be used within a CustomerProvider')
  }
  return context
}
