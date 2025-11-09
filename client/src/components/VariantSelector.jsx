export default function VariantSelector({ variants, selectedVariant, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {variants.map(v => (
        <button
          key={v.storage}
          onClick={() => onChange(v.storage)}
          className={`px-3 py-1 border rounded-md transition ${
            selectedVariant === v.storage
              ? 'bg-blue-600 text-white border-blue-600'
              : 'border-gray-300 text-gray-700 hover:border-blue-400'
          }`}
        >
          {v.storage} ({v.color})
        </button>
      ))}
    </div>
  );
}
