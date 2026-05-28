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
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            {customer ? 'Update Details' : 'Customer Details'}
          </DialogTitle>
          <DialogDescription>
            {customer 
              ? 'Update your information for future orders.' 
              : 'Save your information for faster checkout via WhatsApp.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="name"
                placeholder="John Doe"
                className="pl-10"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Delivery Address</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea
                id="address"
                placeholder="Enter your full delivery address"
                className="pl-10 min-h-[100px]"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button type="submit" className="w-full">
              <Save className="h-4 w-4 mr-2" />
              {customer ? 'Update Details' : 'Save Details'}
            </Button>
            
            {customer && (
              <Button 
                type="button" 
                variant="outline" 
                className="w-full text-destructive hover:text-destructive"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Clear My Details
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
