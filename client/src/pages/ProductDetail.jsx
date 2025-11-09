import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchAPI } from '../utils/api';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import VariantSelector from '../components/VariantSelector';
import EMIPlanCard from '../components/EMIPlanCard';
import { FaRupeeSign, FaCheck } from 'react-icons/fa';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [plans, setPlans] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch product + EMI plans
  useEffect(() => {
    async function load() {
      try {
        const prod = await fetchAPI(`/products/${slug}`);
        setProduct(prod);
        setSelectedVariant(prod.variants[0]?.storage);

        const emi = await fetchAPI(`/products/${slug}/emiplans`);
        setPlans(emi);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!product) return null;

  // Filter plans based on selected variant
  const filteredPlans = plans.filter(p => p.variantKey === selectedVariant);

  const selectedVariantData = product.variants.find(v => v.storage === selectedVariant);
  const discountPercentage = selectedVariantData?.mrp 
    ? Math.round(((selectedVariantData.mrp - selectedVariantData.price) / selectedVariantData.mrp) * 100)
    : 0;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6">
      <div className="flex flex-col lg:flex-row gap-8 mb-8">
        {/* Left Column - Product Image and Details */}
        <div className="w-full lg:w-2/5">
          {/* Product Image */}
          <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-auto object-contain rounded-lg"
              style={{ maxHeight: '400px' }}
            />
          </div>
          
          {/* Product Details */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>
            <p className="text-gray-600 mb-6">{product.description}</p>
            
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Select Variant</h3>
              <VariantSelector
                variants={product.variants}
                selectedVariant={selectedVariant}
                onChange={setSelectedVariant}
              />
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-baseline gap-2 mb-1">
                {selectedVariantData?.mrp && (
                  <span className="text-gray-500 line-through">
                    <FaRupeeSign className="inline -mt-1 mr-0.5" size={14} />
                    {selectedVariantData.mrp.toLocaleString()}
                  </span>
                )}
                <span className="text-2xl font-bold text-gray-900">
                  <FaRupeeSign className="inline -mt-1 mr-0.5" size={18} />
                  {selectedVariantData?.price.toLocaleString()}
                </span>
                {discountPercentage > 0 && (
                  <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-800 text-sm font-medium rounded">
                    {discountPercentage}% off
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500">Inclusive of all taxes</p>
            </div>
          </div>
        </div>
        
        {/* Right Column - EMI Plans */}
        <div className="w-full lg:w-3/5">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Available EMI Plans</h2>
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {filteredPlans.length > 0 ? (
                filteredPlans.map(plan => (
                  <EMIPlanCard
                    key={plan._id}
                    plan={plan}
                    selected={selectedPlan?._id === plan._id}
                    onSelect={() => setSelectedPlan(plan)}
                  />
                ))
              ) : (
                <p className="text-gray-500">No EMI plans available for this variant.</p>
              )}
            </div>
          </div>
          
          {/* Sticky Footer */}
          <div className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg transition-all duration-300 transform ${
            selectedPlan ? 'translate-y-0' : 'translate-y-full'
          }`} style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}>
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center">
              <div className="mb-3 sm:mb-0">
                <p className="text-sm text-gray-600">
                  {selectedPlan ? 'Selected Plan' : 'No plan selected'}
                </p>
                <p className="font-medium">
                  {selectedPlan ? (
                    <>
                      <FaRupeeSign className="inline -mt-1 mr-1" />
                      {selectedPlan.monthlyPayment.toLocaleString()}/month for {selectedPlan.tenure} months
                    </>
                  ) : (
                    <span className="text-gray-500">Select an EMI plan to continue</span>
                  )}
                </p>
              </div>
              <button
                onClick={() => {
                  if (selectedPlan) {
                    alert(`Selected Plan:\n${selectedVariant} - ₹${selectedPlan.monthlyPayment}/month for ${selectedPlan.tenure} months`);
                  }
                }}
                disabled={!selectedPlan}
                className={`w-full sm:w-auto font-medium py-3 px-8 rounded-lg transition-colors ${
                  selectedPlan 
                    ? 'bg-green-600 hover:bg-green-700 text-white cursor-pointer' 
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                {selectedPlan ? 'Proceed with Selected Plan' : 'Select a Plan to Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
