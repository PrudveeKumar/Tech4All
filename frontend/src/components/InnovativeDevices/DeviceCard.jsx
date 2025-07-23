const DeviceCard = ({ device }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition cursor-pointer w-60 flex-shrink-0">
            <img 
                src={device.image} 
                alt={device.name} 
                className="w-full h-40 object-cover rounded-md mb-3"
            />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {device.name}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                {device.description}
            </p>
            <a 
                href={device.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-2 inline-block text-blue-500 dark:text-blue-400 text-sm hover:underline"
            >
                Learn More →
            </a>
        </div>
    );
};

export default DeviceCard;
