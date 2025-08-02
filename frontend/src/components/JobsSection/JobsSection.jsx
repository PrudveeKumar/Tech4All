import { useState, useEffect } from "react";
import axios from "axios";
import JobFilters from "./JobFilters";
import JobsList from "./JobsList";

const JobsSection = () => {
    const [allJobs, setAllJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch internships from your API
    useEffect(() => {
        const fetchInternships = async () => {
            try {
                setLoading(true);
                const response = await axios.get('http://localhost:5000/api/internships');
                
                if (response.data.success) {
                    // Transform internship data to match your component's expected format
                    const transformedJobs = response.data.data.map(internship => ({
                        id: internship._id,
                        title: internship.title,
                        company: internship.companyName,
                        location: internship.location || 'Not specified',
                        type: 'Internship',
                        experience: internship.experienceLevel || 'Fresher',
                        description: internship.description,
                        applyLink: internship.applyLink,
                        companyLogo: internship.companyLogoUrl,
                        source: internship.source || 'Direct'
                    }));
                    
                    setAllJobs(transformedJobs);
                    setFilteredJobs(transformedJobs);
                } else {
                    setError('Failed to fetch internships');
                }
            } catch (err) {
                console.error('Error fetching internships:', err);
                setError('Failed to load internships. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchInternships();
    }, []);

    const handleFilterChange = ({ type, location, experience, search }) => {
        const filtered = allJobs.filter(job => {
            const typeMatch = type ? job.type.toLowerCase().includes(type.toLowerCase()) : true;
            const locationMatch = location ? job.location.toLowerCase().includes(location.toLowerCase()) : true;
            const expMatch = experience ? job.experience.toLowerCase().includes(experience.toLowerCase()) : true;
            const searchMatch = search ? 
                job.title.toLowerCase().includes(search.toLowerCase()) ||
                job.company.toLowerCase().includes(search.toLowerCase()) ||
                job.description.toLowerCase().includes(search.toLowerCase()) : true;
            
            return typeMatch && locationMatch && expMatch && searchMatch;
        });

        setFilteredJobs(filtered);
    };

    if (loading) {
        return (
            <div className="pt-24 px-4 max-w-5xl mx-auto">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    <span className="ml-4 text-gray-600">Loading internships...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="pt-24 px-4 max-w-5xl mx-auto">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-24 px-4 max-w-5xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                🔍 Explore Tech Internships ({filteredJobs.length} available)
            </h1>
            
            <JobFilters onFilterChange={handleFilterChange} />
            <JobsList jobs={filteredJobs} />
        </div>
    );
};

export default JobsSection;
