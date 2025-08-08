const SavedJobs = () => {
    const jobs = [
        { id: 1, title: "Frontend Developer at TechCorp", link: "#" },
        { id: 2, title: "AI/ML Engineer Intern at AI Innovations", link: "#" }
    ];

    return (
        <div className="bg-white rounded-2xl shadow-lg p-5 transition-all duration-300">
            {/* Heading */}
            <h3 className="text-lg font-semibold mb-4 text-gray-800 border-b border-gray-200 pb-2 flex items-center">
                <span className="text-red-500 mr-2">💼</span> Saved Jobs
            </h3>

            {/* Jobs List */}
            {jobs.length > 0 ? (
                <ul className="space-y-3">
                    {jobs.map(job => (
                        <li
                            key={job.id}
                            className="group flex justify-between items-center p-3 rounded-lg hover:bg-red-50 transition"
                        >
                            <a
                                href={job.link}
                                className="text-gray-800 group-hover:text-red-600 font-medium transition"
                            >
                                {job.title}
                            </a>
                            <span className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition">
                                View →
                            </span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-gray-500 italic">No saved jobs yet.</p>
            )}
        </div>
    );
};

export default SavedJobs;
