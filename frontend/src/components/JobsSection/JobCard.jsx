import BookmarkButton from '../BookmarkButton';

const JobCard = ({ job }) => {
    const handleApply = () => {
        if (job.applyLink) {
            window.open(job.applyLink, '_blank');
        }
    };

    // Fallback image for companies without logos
    const defaultLogo = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=0066cc&color=ffffff&size=40`;

    return (
        <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white dark:bg-gray-900 flex flex-col md:flex-row items-start md:items-center justify-between">
            
            {/* Left Side: Info */}
            <div className="flex items-start md:items-center">
                <img 
                    src={job.companyLogo || defaultLogo} 
                    alt={job.company} 
                    className="w-10 h-10 rounded mr-4 object-cover"
                    onError={(e) => {
                        e.target.src = defaultLogo;
                    }}
                />
                
                <div className="flex-1">
                    <h3 className="text-md md:text-lg font-bold text-gray-800 dark:text-white">{job.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{job.company} • {job.location}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{job.type} • {job.experience}</p>
                    
                    {job.source && (
                        <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                            Source: {job.source}
                        </p>
                    )}

                    {job.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                            {job.description.length > 150 
                                ? `${job.description.substring(0, 150)}...` 
                                : job.description
                            }
                        </p>
                    )}
                </div>
            </div>

            {/* Right Side: Apply */}
            <div className="mt-4 md:mt-0 md:ml-4 flex flex-col items-end">
                <div className="flex items-center gap-2 mb-2">
                    <BookmarkButton 
                        item={{
                            _id: job._id || job.id,
                            title: job.title,
                            description: job.description,
                            companyName: job.company,
                            location: job.location,
                            applyLink: job.applyLink,
                            companyLogo: job.companyLogo,
                            type: job.type,
                            experience: job.experience,
                            source: job.source,
                            createdAt: job.createdAt
                        }}
                        itemType="internship" 
                        userId="default-user"
                        size="small"
                    />
                    <button
                        onClick={handleApply}
                        disabled={!job.applyLink}
                        className={`px-4 py-2 rounded text-sm transition ${
                            job.applyLink
                                ? 'bg-blue-600 text-white hover:bg-blue-700'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                    >
                        {job.applyLink ? 'Apply Now' : 'No Link Available'}
                    </button>
                </div>
                
                {job.createdAt && (
                    <p className="text-xs text-gray-500 mt-2">
                        Posted: {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                )}
            </div>
        </div>
    );
};

export default JobCard;
