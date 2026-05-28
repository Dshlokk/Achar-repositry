'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Package, 
  Settings, 
  Plus, 
  Edit2, 
  Trash2, 
  LogOut,
  Save,
  X,
  Flame
} from 'lucide-react'
import { useAdmin, AdminProvider } from '@/lib/admin-context'
import { AdminLogin } from '@/components/admin-login'
import { type Product, categories } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

function ProductForm({ 
  product, 
  onSave, 
  onCancel 
}: { 
  product?: Product
  onSave: (product: Product) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState<Partial<Product>>(
    product || {
      id: Date.now().toString(),
      name: '',
      slug: '',
      shortDescription: '',
      description: '',
      ingredients: [],
      shelfLife: '',
      storageInstructions: '',
      tasteProfile: '',
      spiceLevel: 3,
      category: 'mango',
      images: [],
      prices: [
        { weight: '250g', price: 199 },
        { weight: '500g', price: 349 },
        { weight: '1kg', price: 599 },
      ],
      isBestSeller: false,
      isOutOfStock: false,
    }
  )

  const [ingredientsText, setIngredientsText] = useState(
    product?.ingredients.join(', ') || ''
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const slug = formData.name?.toLowerCase().replace(/\s+/g, '-') || ''
    onSave({
      ...formData,
      slug,
      ingredients: ingredientsText.split(',').map((i) => i.trim()).filter(Boolean),
    } as Product)
  }

  const updatePrice = (index: number, field: 'weight' | 'price', value: string | number) => {
    const newPrices = [...(formData.prices || [])]
    newPrices[index] = { ...newPrices[index], [field]: value }
    setFormData({ ...formData, prices: newPrices })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Product Name</label>
          <Input
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Category</label>
          <Select
            value={formData.category}
            onValueChange={(value) => setFormData({ ...formData, category: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.filter((c) => c.id !== 'all').map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Short Description</label>
        <Input
          value={formData.shortDescription || ''}
          onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Full Description</label>
        <Textarea
          value={formData.description || ''}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Ingredients (comma separated)</label>
          <Textarea
            value={ingredientsText}
            onChange={(e) => setIngredientsText(e.target.value)}
            rows={3}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Taste Profile</label>
          <Input
            value={formData.tasteProfile || ''}
            onChange={(e) => setFormData({ ...formData, tasteProfile: e.target.value })}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Shelf Life</label>
          <Input
            value={formData.shelfLife || ''}
            onChange={(e) => setFormData({ ...formData, shelfLife: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Spice Level (1-5)</label>
          <Select
            value={formData.spiceLevel?.toString()}
            onValueChange={(value) => setFormData({ ...formData, spiceLevel: parseInt(value) as 1 | 2 | 3 | 4 | 5 })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5].map((level) => (
                <SelectItem key={level} value={level.toString()}>
                  {level} - {level === 1 ? 'Mild' : level === 5 ? 'Very Hot' : `Level ${level}`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-end gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isBestSeller || false}
              onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
              className="w-4 h-4"
            />
            <span className="text-sm">Best Seller</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isOutOfStock || false}
              onChange={(e) => setFormData({ ...formData, isOutOfStock: e.target.checked })}
              className="w-4 h-4"
            />
            <span className="text-sm">Out of Stock</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Storage Instructions</label>
        <Textarea
          value={formData.storageInstructions || ''}
          onChange={(e) => setFormData({ ...formData, storageInstructions: e.target.value })}
          rows={2}
        />
      </div>

      {/* Pricing */}
      <div>
        <label className="block text-sm font-medium mb-3">Pricing</label>
        <div className="space-y-3">
          {formData.prices?.map((price, index) => (
            <div key={index} className="flex gap-3">
              <Input
                placeholder="Weight (e.g., 250g)"
                value={price.weight}
                onChange={(e) => updatePrice(index, 'weight', e.target.value)}
              />
              <Input
                type="number"
                placeholder="Price"
                value={price.price}
                onChange={(e) => updatePrice(index, 'price', parseInt(e.target.value) || 0)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
        <Button type="submit">
          <Save className="h-4 w-4 mr-2" />
          Save Product
        </Button>
      </div>
    </form>
  )
}

function AdminDashboard() {
  const { products, settings, addProduct, updateProduct, deleteProduct, updateSettings, logout } = useAdmin()
  const [activeTab, setActiveTab] = useState<'products' | 'settings'>('products')
  const [isAddingProduct, setIsAddingProduct] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, product)
      setEditingProduct(null)
    } else {
      addProduct(product)
      setIsAddingProduct(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Admin Panel</h1>
          <Button variant="ghost" onClick={logout}>
            <LogOut className="h-5 w-5 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <Button
            variant={activeTab === 'products' ? 'default' : 'outline'}
            onClick={() => setActiveTab('products')}
          >
            <Package className="h-5 w-5 mr-2" />
            Products
          </Button>
          <Button
            variant={activeTab === 'settings' ? 'default' : 'outline'}
            onClick={() => setActiveTab('settings')}
          >
            <Settings className="h-5 w-5 mr-2" />
            Settings
          </Button>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                Products ({products.length})
              </h2>
              <Button onClick={() => setIsAddingProduct(true)}>
                <Plus className="h-5 w-5 mr-2" />
                Add Product
              </Button>
            </div>

            <div className="grid gap-4">
              {products.map((product) => (
                <Card key={product.id} className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <Package className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-foreground">{product.name}</h3>
                        {product.isBestSeller && (
                          <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">
                            Best Seller
                          </span>
                        )}
                        {product.isOutOfStock && (
                          <span className="text-xs bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">
                            Out of Stock
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {product.shortDescription}
                      </p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-sm text-muted-foreground">
                          {categories.find((c) => c.id === product.category)?.name}
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame className="h-3 w-3 text-primary" />
                          <span className="text-sm">{product.spiceLevel}</span>
                        </span>
                        <span className="text-sm font-medium text-primary">
                          From ₹{product.prices[0]?.price}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setEditingProduct(product)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this product?')) {
                            deleteProduct(product.id)
                          }
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-6">Site Settings</h2>
            <Card className="p-6 max-w-xl">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Brand Name</label>
                  <Input
                    value={settings.brandName}
                    onChange={(e) => updateSettings({ brandName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tagline</label>
                  <Input
                    value={settings.tagline}
                    onChange={(e) => updateSettings({ tagline: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">WhatsApp Number</label>
                  <Input
                    value={settings.whatsappNumber}
                    onChange={(e) => updateSettings({ whatsappNumber: e.target.value })}
                    placeholder="919876543210"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Include country code without + (e.g., 919876543210)
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Add Product Dialog */}
      <Dialog open={isAddingProduct} onOpenChange={setIsAddingProduct}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          <ProductForm
            onSave={handleSaveProduct}
            onCancel={() => setIsAddingProduct(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          {editingProduct && (
            <ProductForm
              product={editingProduct}
              onSave={handleSaveProduct}
              onCancel={() => setEditingProduct(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function AdminContent() {
  const { isAuthenticated } = useAdmin()

  if (!isAuthenticated) {
    return <AdminLogin />
  }

  return <AdminDashboard />
}

export default function AdminPage() {
  return (
    <AdminProvider>
      <AdminContent />
    </AdminProvider>
  )
}
