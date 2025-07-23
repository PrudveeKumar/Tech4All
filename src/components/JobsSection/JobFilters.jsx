// import { useState } from "react";

// const JobFilters = ({ onFilterChange }) => {
//     const [filters, setFilters] = useState({
//         role: "",
//         location: "",
//         experience: "",
//         jobType: [],
//         skills: ""
//     });

//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setFilters({ ...filters, [name]: value });
//         onFilterChange({ ...filters, [name]: value });
//     };

//     const handleCheckboxChange = (e) => {
//         const { value, checked } = e.target;
//         let updatedJobType = [...filters.jobType];

//         if (checked) {
//             updatedJobType.push(value);
//         } else {
//             updatedJobType = updatedJobType.filter((type) => type !== value);
//         }

//         setFilters({ ...filters, jobType: updatedJobType });
//         onFilterChange({ ...filters, jobType: updatedJobType });
//     };

//     return (
//         <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg shadow-md w-full md:w-1/4 mb-8 md:mb-0">
//             <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Filter Jobs</h3>

//             {/* Role/Title */}
//             <input
//                 type="text"
//                 name="role"
//                 placeholder="Search Role or Title"
//                 value={filters.role}
//                 onChange={handleInputChange}
//                 className="w-full mb-3 px-3 py-2 border rounded text-sm"
//             />

//             {/* Location */}
//             <select
//                 name="location"
//                 value={filters.location}
//                 onChange={handleInputChange}
//                 className="w-full mb-3 px-3 py-2 border rounded text-sm"
//             >
//                 <option value="">Location</option>
//                 <option value="remote">Remote</option>
//                 <option value="hybrid">Hybrid</option>
//                 <option value="onsite">On-site</option>
//             </select>

//             {/* Experience */}
//             <select
//                 name="experience"
//                 value={filters.experience}
//                 onChange={handleInputChange}
//                 className="w-full mb-3 px-3 py-2 border rounded text-sm"
//             >
//                 <option value="">Experience</option>
//                 <option value="fresher">Fresher</option>
//                 <option value="0-1">0-1 Years</option>
//                 <option value="1-3">1-3 Years</option>
//                 <option value="3+">3+ Years</option>
//             </select>

//             {/* Job Type Checkboxes */}
//             <div className="mb-3 text-sm">
//                 <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Job Type:</label>
//                 <label className="block mb-1">
//                     <input
//                         type="checkbox"
//                         value="Full-Time"
//                         onChange={handleCheckboxChange}
//                         checked={filters.jobType.includes("Full-Time")}
//                         className="mr-2"
//                     />
//                     Full-Time
//                 </label>
//                 <label className="block mb-1">
//                     <input
//                         type="checkbox"
//                         value="Internship"
//                         onChange={handleCheckboxChange}
//                         checked={filters.jobType.includes("Internship")}
//                         className="mr-2"
//                     />
//                     Internship
//                 </label>
//                 <label className="block mb-1">
//                     <input
//                         type="checkbox"
//                         value="Freelance"
//                         onChange={handleCheckboxChange}
//                         checked={filters.jobType.includes("Freelance")}
//                         className="mr-2"
//                     />
//                     Freelance
//                 </label>
//                 <label className="block">
//                     <input
//                         type="checkbox"
//                         value="Contract"
//                         onChange={handleCheckboxChange}
//                         checked={filters.jobType.includes("Contract")}
//                         className="mr-2"
//                     />
//                     Contract
//                 </label>
//             </div>

//             {/* Skills */}
//             <input
//                 type="text"
//                 name="skills"
//                 placeholder="Search Skills (AI, React)"
//                 value={filters.skills}
//                 onChange={handleInputChange}
//                 className="w-full mb-3 px-3 py-2 border rounded text-sm"
//             />
//         </div>
//     );
// };

// export default JobFilters;import { useState } from "react";
import { useState } from "react";

const JobFilters = ({ onFilterChange }) => {
    const [type, setType] = useState("");
    const [location, setLocation] = useState("");
    const [experience, setExperience] = useState("");

    const handleFilter = () => {
        onFilterChange({ type, location, experience });
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Filter Jobs</h3>

            <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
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
            </div>
        </div>
    );
};

export default JobFilters;
