const DeviceCategories = ({ categories, selectedCategory, onSelect }) => {
    return (
        <div className="flex flex-wrap gap-3 my-6">
            {categories.map((category, index) => (
                <button
                    key={index}
                    onClick={() => onSelect(category)}
                    className={`px-4 py-2 text-sm rounded-full border transition 
                        ${selectedCategory === category 
                            ? 'bg-blue-600 text-white border-blue-600' 
                            : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'}
                    `}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default DeviceCategories;
