import UserInfoCard from './UserInfoCard';
import SavedArticles from './SavedArticles';
import SavedJobs from './SavedJobs';

const ProfileSection = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-10">
            {/* Page Title */}
            <h1 className="text-3xl font-bold mb-8 text-gray-800 flex items-center">
                <span className="text-red-500 mr-2">👤</span> Profile
            </h1>

            {/* Layout */}
            <div className="md:flex md:space-x-8">
                {/* Left Column - User Info */}
                <div className="md:w-1/3">
                    <UserInfoCard />
                </div>

                {/* Right Column - Saved Content */}
                <div className="flex-1 mt-8 md:mt-0 space-y-8">
                    <SavedArticles />
                    <SavedJobs />
                </div>
            </div>
        </div>
    );
};

export default ProfileSection;
