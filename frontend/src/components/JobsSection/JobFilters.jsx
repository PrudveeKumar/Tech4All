import { useState } from "react";

const JobFilters = ({ onFilterChange }) => {
    const [search, setSearch] = useState("");
    const [type, setType] = useState("");
    const [location, setLocation] = useState("");
    const [experience, setExperience] = useState("");

    const handleFilter = () => {
        onFilterChange({ search, type, location, experience });
    };

    const handleClear = () => {
        setSearch("");
        setType("");
        setLocation("");
        setExperience("");
        onFilterChange({ search: "", type: "", location: "", experience: "" });
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Filter Internships</h3>

            <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
                <input
                    type="text"
                    placeholder="Search by title, company, or keywords..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="p-2 border rounded w-full text-sm"
                />
                <input
                    type="text"
                    placeholder="Job Type (e.g. Intern, Full-time)"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="p-2 border rounded w-full text-sm"
                />
                <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="p-2 border rounded w-full text-sm"
                />
                <input
                    type="text"
                    placeholder="Experience (e.g. Fresher, 2+ yrs)"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="p-2 border rounded w-full text-sm"
                />
                <button
                    onClick={handleFilter}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
                >
                    Apply
                </button>
                <button
                    onClick={handleClear}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded text-sm transition-colors"
                >
                    Clear
                </button>
            </div>
        </div>
    );
};

export default JobFilters;
