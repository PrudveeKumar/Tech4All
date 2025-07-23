import { useState } from "react";
import JobFilters from "./JobFilters";
import JobsList from "./JobsList";

const JobsSection = () => {
    const allJobs = [
        { id: 1, title: "Frontend Developer", company: "Google", location: "Remote", type: "Full-time", experience: "2+ yrs" },
        { id: 2, title: "AI Intern", company: "OpenAI", location: "San Francisco", type: "Intern", experience: "Fresher" },
        { id: 3, title: "Cybersecurity Analyst", company: "Cisco", location: "Remote", type: "Full-time", experience: "1+ yrs" },
        { id: 4, title: "Blockchain Developer", company: "Binance", location: "Singapore", type: "Full-time", experience: "3+ yrs" },
        { id: 5, title: "ML Researcher", company: "Meta AI", location: "London", type: "Full-time", experience: "PhD or 3+ yrs" },
    ];

    const [filteredJobs, setFilteredJobs] = useState(allJobs);

    const handleFilterChange = ({ type, location, experience }) => {
        const filtered = allJobs.filter(job => {
            const typeMatch = type ? job.type.toLowerCase().includes(type.toLowerCase()) : true;
            const locationMatch = location ? job.location.toLowerCase().includes(location.toLowerCase()) : true;
            const expMatch = experience ? job.experience.toLowerCase().includes(experience.toLowerCase()) : true;
            return typeMatch && locationMatch && expMatch;
        });

        setFilteredJobs(filtered);
    };

    return (
        <div className="pt-24 px-4 max-w-5xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-white">🔍 Explore Tech Jobs</h1>
            
            <JobFilters onFilterChange={handleFilterChange} />
            <JobsList jobs={filteredJobs} />
        </div>
    );
};

export default JobsSection;
