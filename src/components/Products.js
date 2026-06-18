"use client"

import ProductCard from "./ProductCard"

const Products = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="w-full py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">No Products Available</h2>
        <p className="text-gray-600">Check back soon for amazing rental items!</p>
      </div>
    )
  }

  return (
    <div id="shop" className="w-full max-w-7xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">Available Items</h2>
      <p className="text-gray-600 text-center mb-8">Browse our collection of items available for rent</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Products
