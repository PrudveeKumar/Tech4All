import BookmarkButton from '../BookmarkButton';

const JobCard = ({ job }) => {
  const handleApply = () => {
    if (job.applyLink) {
      window.open(job.applyLink, '_blank');
    }
  };

  const defaultLogo = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    job.company
  )}&background=ffffff&color=111111&size=40`;

  return (
    <div className="border border-red-200 rounded-xl p-6 shadow-md hover:shadow-lg transition bg-white flex flex-col md:flex-row items-start md:items-center justify-between">

      {/* --- LEFT: Job Info --- */}
      <div className="flex items-start md:items-center">
        <img
          src={job.companyLogo || defaultLogo}
          alt={job.company}
          className="w-12 h-12 rounded-full mr-4 border border-red-300 object-cover"
          onError={(e) => {
            e.target.src = defaultLogo;
          }}
        />

        <div className="flex-1">
          <h3 className="text-lg font-bold text-black">{job.title}</h3>
          <p className="text-sm text-black">{job.company} • {job.location}</p>
          <p className="text-xs text-black mt-1">{job.type} • {job.experience}</p>

          {job.source && (
            <p className="text-xs text-red-500 mt-1 font-medium">
              Source: {job.source}
            </p>
          )}

          {job.description && (
            <p className="text-sm text-black mt-2 line-clamp-2">
              {job.description.length > 150
                ? `${job.description.substring(0, 150)}...`
                : job.description}
            </p>
          )}
        </div>
      </div>

      {/* --- RIGHT: Actions --- */}
      <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-end">
        <div className="flex items-center gap-3 mb-2">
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
            className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
              job.applyLink
                ? 'bg-red-600 text-white hover:bg-red-700'
                : 'bg-red-100 text-red-400 cursor-not-allowed'
            }`}
          >
            {job.applyLink ? 'Apply Now' : 'No Link Available'}
          </button>
        </div>

        {job.createdAt && (
          <p className="text-xs text-red-400 mt-1 italic">
            Posted: {new Date(job.createdAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
};

export default JobCard;
