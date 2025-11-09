import { FaRupeeSign, FaCheck } from 'react-icons/fa';

export default function EMIPlanCard({ plan, selected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className={`relative cursor-pointer border-2 rounded-xl p-4 transition-colors ${
        selected
          ? 'border-green-500 bg-green-50'
          : 'border-gray-200 hover:border-green-300'
      }`}
    >
      {selected && (
        <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1">
          <FaCheck size={12} />
        </div>
      )}
      
      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-2xl font-bold text-gray-900">
          <FaRupeeSign className="inline -mt-1 mr-0.5" size={18} />
          {plan.monthlyPayment.toLocaleString()}
        </span>
        <span className="text-gray-500">/month</span>
      </div>
      
      <div className="flex flex-wrap gap-2 text-sm text-gray-600 mb-2">
        <span className="px-2 py-0.5 bg-gray-100 rounded">
          {plan.tenure} months
        </span>
        <span className="px-2 py-0.5 bg-gray-100 rounded">
          {plan.interestRate}% interest
        </span>
      </div>
      
      {plan.cashback && (
        <div className="mt-2 text-sm">
          <span className="text-green-600 font-medium">
            + <FaRupeeSign className="inline -mt-0.5 mr-0.5" size={10} />
            {plan.cashback.amount} cashback
          </span>
          <span className="text-gray-500 ml-1">{plan.cashback.condition}</span>
        </div>
      )}
      
      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-500">
          Total amount: <FaRupeeSign className="inline -mt-0.5 mr-0.5" size={10} />
          {(plan.monthlyPayment * plan.tenure).toLocaleString()}
        </p>
      </div>
    </div>
  );
}
