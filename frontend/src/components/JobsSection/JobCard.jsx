const JobCard = ({ job }) => {
    return (
        <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white dark:bg-gray-900 flex flex-col md:flex-row items-start md:items-center justify-between">
            
            {/* Left Side: Info */}
            <div className="flex items-start md:items-center">
                <img src={job.logo} alt={job.company} className="w-10 h-10 rounded mr-4 object-cover" />
                
                <div>
                    <h3 className="text-md md:text-lg font-bold text-gray-800 dark:text-white">{job.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{job.company} • {job.location}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{job.type} • {job.experience}</p>

                    <div className="mt-2 flex flex-wrap gap-2">
                        {job.skills.map((skill, index) => (
                            <span key={index} className="bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-300 px-2 py-1 text-xs rounded">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Side: Apply */}
            <div className="mt-4 md:mt-0 md:ml-4">
                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm transition"
                >
                    Apply Now
                </button>
            </div>
        </div>
    );
};

export default JobCard;
