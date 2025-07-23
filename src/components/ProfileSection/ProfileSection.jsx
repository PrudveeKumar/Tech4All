import UserInfoCard from './UserInfoCard';
import SavedArticles from './SavedArticles';
import SavedJobs from './SavedJobs';

const ProfileSection = () => {
    return (
        <div className="max-w-6xl mx-auto p-4 mt-16">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 dark:text-white">My Profile</h1>

            <div className="md:flex md:space-x-8">
                <UserInfoCard />
                
                <div className="flex-1 space-y-8 mt-8 md:mt-0">
                    <SavedArticles />
                    <SavedJobs />
                </div>
            </div>
        </div>
    );
};

export default ProfileSection;
