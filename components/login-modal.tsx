'use client'

import { useState, useEffect } from 'react'
import { User, MapPin, Save, LogOut } from 'lucide-react'
import { useCustomer } from '@/lib/customer-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface LoginModalProps {
  children: React.ReactNode
}

export function LoginModal({ children }: LoginModalProps) {
  const { customer, login, logout, isHydrated } = useCustomer()
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    if (isHydrated && customer) {
      setName(customer.name)
      setAddress(customer.address)
    }
  }, [isHydrated, customer])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !address) {
      toast({
        title: 'Error',
        description: 'Please fill in all fields',
        variant: 'destructive',
      })
      return
    }

    login({ name, address })
    toast({
      title: 'Success',
      description: 'Your details have been saved.',
    })
    setIsOpen(false)
  }

  const handleLogout = () => {
    logout()
    setName('')
    setAddress('')
    toast({
      title: 'Logged Out',
      description: 'Your details have been cleared.',
    })
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="w-[95vw] max-w-md rounded-2xl p-4 sm:p-6">
        <DialogHeader className="space-y-2 sm:space-y-3">
          <DialogTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <User className="h-5 w-5 text-primary" />
            {customer ? 'Update Details' : 'Customer Details'}
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm">
            {customer 
              ? 'Update your information for future orders.' 
              : 'Save your information for faster checkout via WhatsApp.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2 sm:py-4">
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="name" className="text-xs sm:text-sm">Full Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 sm:top-3 h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
              <Input
                id="name"
                placeholder="John Doe"
                className="pl-9 text-sm sm:text-base h-9 sm:h-10"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="address" className="text-xs sm:text-sm">Delivery Address</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 sm:top-3 h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
              <Textarea
                id="address"
                placeholder="Enter your full delivery address"
                className="pl-9 min-h-[80px] sm:min-h-[100px] text-sm sm:text-base py-2"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <Button type="submit" className="w-full h-10 sm:h-11 font-semibold">
              <Save className="h-4 w-4 mr-2" />
              {customer ? 'Update Details' : 'Save Details'}
            </Button>
            
            {customer && (
              <Button 
                type="button" 
                variant="ghost" 
                className="w-full h-10 text-destructive hover:bg-destructive/5 text-xs sm:text-sm"
                onClick={handleLogout}
              >
                <LogOut className="h-3.5 w-3.5 mr-2" />
                Clear My Details
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
