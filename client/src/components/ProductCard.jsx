import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';

export default function ProductCard({ product }) {
  const { slug, name, image, basePrice, originalPrice, rating, reviews } = product;
  const discount = originalPrice ? Math.round(((originalPrice - basePrice) / originalPrice) * 100) : 0;
  
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
      <div className="relative">
        <Link to={`/products/${slug}`}>
          <img 
            src={image} 
            alt={name} 
            className="w-full h-56 object-cover group-hover:opacity-90 transition-opacity"
            loading="lazy"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {discount > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              {discount}% OFF
            </span>
          )}
          {product.isNew && (
            <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
              New
            </span>
          )}
        </div>
        
        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
            <Heart className="h-4 w-4 text-gray-600" />
          </button>
          <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
            <ShoppingCart className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <h2 className="font-medium text-gray-900 mb-1 line-clamp-1">{name}</h2>
        
        {/* Rating */}
        {rating && (
          <div className="flex items-center mb-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-4 w-4 ${i < Math.floor(rating) ? 'fill-current' : ''}`} 
                />
              ))}
            </div>
            {reviews && (
              <span className="text-xs text-gray-500 ml-1">({reviews})</span>
            )}
          </div>
        )}
        
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-lg font-bold text-gray-900">₹{basePrice.toLocaleString()}</span>
            {originalPrice && (
              <span className="ml-2 text-sm text-gray-500 line-through">₹{originalPrice.toLocaleString()}</span>
            )}
          </div>
          <Link
            to={`/products/${slug}`}
            className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
          >
            View Details
          </Link>
        </div>
        
        <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
