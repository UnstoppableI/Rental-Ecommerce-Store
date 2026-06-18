"use client"

import Link from "next/link"
import { useSelector, useDispatch } from "react-redux"
import { removeFromCart, updateCartQuantity } from "@/redux/bazarSlice"
import { Trash2, Plus, Minus } from "lucide-react"
import { toast } from "react-toastify"

const Cart = () => {
  const dispatch = useDispatch()
  const products = useSelector((state) => state.bazar.product)

  const handleRemove = (id) => {
    dispatch(removeFromCart(id))
    toast.success("Item removed from cart", { position: "top-right" })
  }

  const handleQuantityChange = (id, quantity) => {
    if (quantity < 1) {
      handleRemove(id)
    } else {
      dispatch(updateCartQuantity({ id, quantity }))
    }
  }

  const totalPrice = products.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0)

  if (!products || products.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">Add some amazing items to get started!</p>
          <Link 
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {products.map((product) => (
              <div key={product.id} className="flex gap-4 p-6 border-b last:border-b-0">
                {/* Product Image */}
                <div className="w-24 h-24 flex-shrink-0">
                  <img 
                    src={product.image || "https://via.placeholder.com/100"} 
                    alt={product.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <p className="text-lg font-bold text-blue-600">₹{product.price}</p>
                </div>

                {/* Quantity & Remove */}
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => handleRemove(product.id)}
                    className="text-red-500 hover:text-red-700 transition-colors mb-4"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-2 border rounded-lg">
                    <button
                      onClick={() => handleQuantityChange(product.id, (product.quantity || 1) - 1)}
                      className="p-1 hover:bg-gray-100"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-semibold">{product.quantity || 1}</span>
                    <button
                      onClick={() => handleQuantityChange(product.id, (product.quantity || 1) + 1)}
                      className="p-1 hover:bg-gray-100"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">₹{totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax (10%)</span>
                <span className="font-semibold">₹{(totalPrice * 0.1).toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>₹{(totalPrice * 1.1).toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors mb-3">
              Proceed to Checkout
            </button>

            <Link
              href="/"
              className="block w-full text-center text-blue-600 hover:text-blue-700 font-semibold py-2 border border-blue-600 rounded-lg transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
