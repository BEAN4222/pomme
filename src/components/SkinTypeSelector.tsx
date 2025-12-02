interface SkinTypeSelectorProps {
  types?: string[];
}

export function SkinTypeSelector({ 
  types = ['Oily', 'Normal', 'Combination', 'Dry', 'Sensitive'] 
}: SkinTypeSelectorProps) {
  return (
    <div className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-gray-600 mb-4">Skin types</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {types.map((type) => (
            <button
              key={type}
              className="px-6 py-2 bg-gray-300 rounded-full hover:bg-gray-400 transition-colors"
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
