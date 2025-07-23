import JobCard from './JobCard';

const dummyJobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "TechCorp",
        location: "Remote",
        type: "Full-Time",
        experience: "1-3 Years",
        skills: ["React", "JavaScript", "Tailwind"],
        logo: "https://source.unsplash.com/40x40/?tech"
    },
    {
        id: 2,
        title: "AI/ML Engineer Intern",
        company: "AI Innovations",
        location: "Hybrid",
        type: "Internship",
        experience: "Fresher",
        skills: ["Python", "TensorFlow", "NLP"],
        logo: "https://source.unsplash.com/40x40/?ai"
    },
    {
        id: 3,
        title: "Cybersecurity Analyst",
        company: "SecureNet",
        location: "On-site",
        type: "Full-Time",
        experience: "3+ Years",
        skills: ["Cybersecurity", "Network Security", "SOC"],
        logo: "https://source.unsplash.com/40x40/?security"
    },
    {
        id: 4,
        title: "Blockchain Developer",
        company: "Web3 Labs",
        location: "Remote",
        type: "Freelance",
        experience: "1-3 Years",
        skills: ["Solidity", "Ethereum", "Smart Contracts"],
        logo: "https://source.unsplash.com/40x40/?blockchain"
    }
];

const JobsList = ({ filters = {} }) => {

    const filteredJobs = dummyJobs.filter(job => {
        const roleMatch = filters.role ? job.title.toLowerCase().includes(filters.role.toLowerCase()) : true;
        const locationMatch = filters.location ? job.location.toLowerCase().includes(filters.location.toLowerCase()) : true;
        const experienceMatch = filters.experience ? job.experience.toLowerCase().includes(filters.experience.toLowerCase()) : true;
        const typeMatch = filters.jobType && filters.jobType.length > 0 ? filters.jobType.includes(job.type) : true;
        const skillsMatch = filters.skills ? job.skills.join(" ").toLowerCase().includes(filters.skills.toLowerCase()) : true;

        return roleMatch && locationMatch && experienceMatch && typeMatch && skillsMatch;
    });

    return (
        <div className="w-full md:w-3/4">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Available Tech Jobs</h2>

            {filteredJobs.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400">No jobs found for the selected filters.</p>
            ) : (
                <div className="space-y-4">
                    {filteredJobs.map(job => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default JobsList;
