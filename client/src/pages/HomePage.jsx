import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAPI } from '../utils/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { Smartphone, Headphones, Laptop, Watch, ArrowRight } from 'lucide-react';

const categories = [
  { name: 'Smartphones', icon: Smartphone, count: '100+' },
  { name: 'Audio', icon: Headphones, count: '50+' },
  { name: 'Laptops', icon: Laptop, count: '30+' },
  { name: 'Wearables', icon: Watch, count: '40+' },
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [productsData, featuredData] = await Promise.all([
          fetchAPI('/products'),
          fetchAPI('/products?featured=true')
        ]);
        setProducts(productsData.items);
        setFeaturedProducts(featuredData.items || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to 1Fi Store</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">Discover the latest tech gadgets at the best prices</p>
            <Link 
              to="/" 
              className="inline-flex items-center bg-white text-blue-700 px-8 py-3 rounded-full font-medium text-lg hover:bg-gray-100 transition-colors"
            >
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <div className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
              <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.slice(0, 4).map(product => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* All Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Latest Products</h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(product => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to find your next tech gadget?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">Join thousands of satisfied customers who trust 1Fi Store for the latest tech products.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/" 
              className="bg-white text-blue-700 px-8 py-3 rounded-full font-medium text-lg hover:bg-gray-100 transition-colors inline-block"
            >
              Shop Now
            </Link>
            <Link 
              to="/" 
              className="border-2 border-white text-white px-8 py-3 rounded-full font-medium text-lg hover:bg-white hover:bg-opacity-10 transition-colors inline-block"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
