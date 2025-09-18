'use client'

import { useState } from 'react'
import { Minus, Plus, Trash2, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface PricingItem {
  id: string
  name: string
  description: string
  price: number
  quantity: number
  isRequired: boolean
  category: 'service' | 'merchandise'
}

interface PricingSummaryProps {
  items: PricingItem[]
  subtotal: number
  tax: number
  total: number
  onQuantityChange?: (id: string, quantity: number) => void
  onRemoveItem?: (id: string) => void
  onApplyPromo?: (code: string) => void
}

export function PricingSummary({
  items,
  subtotal,
  tax,
  total,
  onQuantityChange,
  onRemoveItem,
  onApplyPromo
}: PricingSummaryProps) {
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity >= 0) {
      onQuantityChange?.(id, newQuantity)
    }
  }

  const handleRemoveItem = (id: string) => {
    onRemoveItem?.(id)
  }

  const handleApplyPromo = () => {
    if (promoCode.trim()) {
      onApplyPromo?.(promoCode)
      setPromoApplied(true)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Pricing Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Promo Code */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Promo Code</label>
          <div className="flex gap-2">
            <Input
              placeholder="Enter code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              disabled={promoApplied}
            />
            <Button
              size="sm"
              variant="outline"
              onClick={handleApplyPromo}
              disabled={promoApplied || !promoCode.trim()}
            >
              <Tag className="h-4 w-4" />
            </Button>
          </div>
          {promoApplied && (
            <p className="text-sm text-green-600">Promo code applied!</p>
          )}
        </div>

        {/* Items List */}
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2 border-b">
              <div className="flex-1">
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-gray-500">{item.description}</p>
                <p className="text-sm font-medium">{formatPrice(item.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                {!item.isRequired && (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 0}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="text-sm w-8 text-center">{item.quantity}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleRemoveItem(item.id)}
                      disabled={item.isRequired}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </>
                )}
                {item.isRequired && (
                  <span className="text-xs text-gray-500">Required</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="space-y-2 pt-4 border-t">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="flex justify-between font-medium text-lg pt-2 border-t">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        {/* Payment Options */}
        <div className="space-y-2 pt-4">
          <h4 className="font-medium text-sm">Payment Options</h4>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="payment" className="rounded-full" />
              <span>Pay in Full</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="payment" className="rounded-full" />
              <span>Payment Plan (6-12 months)</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="payment" className="rounded-full" />
              <span>Insurance Assignment</span>
            </label>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}





