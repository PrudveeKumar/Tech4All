const SavedJobs = () => {
    const jobs = [
        { id: 1, title: "Frontend Developer at TechCorp", link: "#" },
        { id: 2, title: "AI/ML Engineer Intern at AI Innovations", link: "#" }
    ];

    return (
        <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-black">💼 Saved Jobs</h3>
            <ul className="space-y-2">
                {jobs.map(job => (
                    <li key={job.id} className="border-b pb-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition">
                        <a href={job.link} className="text-blue-600 dark:text-blue-400 hover:underline">
                            {job.title}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SavedJobs;
