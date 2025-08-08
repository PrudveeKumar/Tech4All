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
    <div className="bg-white p-6 rounded-xl border border-red-200 shadow-md mb-8">
      <h3 className="text-lg font-bold mb-4 text-black">
        Filter Internships
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="flex flex-col">
          <label htmlFor="search" className="text-sm font-medium text-black mb-1">
            Search
          </label>
          <input
            id="search"
            type="text"
            placeholder="Title, company, keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-3 border border-red-300 rounded-lg text-sm bg-white text-black focus:outline-none focus:ring-2 focus:ring-red-500 transition"
          />
        </div>

        {/* Type */}
        <div className="flex flex-col">
          <label htmlFor="type" className="text-sm font-medium text-black mb-1">
            Job Type
          </label>
          <input
            id="type"
            type="text"
            placeholder="Intern, Full-time..."
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="p-3 border border-red-300 rounded-lg text-sm bg-white text-black focus:outline-none focus:ring-2 focus:ring-red-500 transition"
          />
        </div>

        {/* Location */}
        <div className="flex flex-col">
          <label htmlFor="location" className="text-sm font-medium text-black mb-1">
            Location
          </label>
          <input
            id="location"
            type="text"
            placeholder="City, Remote..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="p-3 border border-red-300 rounded-lg text-sm bg-white text-black focus:outline-none focus:ring-2 focus:ring-red-500 transition"
          />
        </div>

        {/* Experience */}
        <div className="flex flex-col">
          <label htmlFor="experience" className="text-sm font-medium text-black mb-1">
            Experience
          </label>
          <input
            id="experience"
            type="text"
            placeholder="Fresher, 2+ yrs..."
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="p-3 border border-red-300 rounded-lg text-sm bg-white text-black focus:outline-none focus:ring-2 focus:ring-red-500 transition"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-end gap-3 md:col-span-3">
          <button
            onClick={handleFilter}
            className="flex-1 md:flex-initial bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg text-sm font-semibold transition-shadow shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            Apply Filters
          </button>
          <button
            onClick={handleClear}
            className="flex-1 md:flex-initial bg-white border border-red-400 text-red-600 hover:bg-red-50 px-5 py-3 rounded-lg text-sm font-semibold transition"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobFilters;
