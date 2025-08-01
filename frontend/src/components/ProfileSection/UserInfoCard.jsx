import { useAuth } from '../../context/AuthContext';
import useUserProfile from '../../hooks/useUserProfile';
import { Calendar, Mail, User, Loader, MapPin, Phone, Briefcase, GraduationCap, Github, Linkedin, Globe, Twitter } from 'lucide-react';
import { useState } from 'react';
import ProfileEditForm from './ProfileEditForm';

const UserInfoCard = () => {
    const { user } = useAuth();
    const { profile, loading, error, fetchProfile } = useUserProfile();
    const [showEditForm, setShowEditForm] = useState(false);

    // Debug logging
    console.log('UserInfoCard - Auth user:', user);
    console.log('UserInfoCard - Profile data:', profile);
    console.log('UserInfoCard - Loading:', loading);
    console.log('UserInfoCard - Error:', error);

    // Use profile data if available, fallback to user data from auth context
    const userData = profile || user;

    // Format the member since date
    const formatMemberSince = (createdAt) => {
        if (!createdAt) return '2025';
        try {
            const date = new Date(createdAt);
            return date.getFullYear();
        } catch {
            return '2025';
        }
    };

    // Get user's initials for avatar fallback
    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    const handleEditSuccess = () => {
        fetchProfile(); // Refresh the profile data
    };

    if (loading) {
        return (
            <div className="bg-gray-900 text-white p-6 rounded-lg shadow-md w-full md:w-1/3 flex items-center justify-center">
                <Loader className="animate-spin" size={32} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gray-900 text-white p-6 rounded-lg shadow-md w-full md:w-1/3">
                <div className="text-red-400 text-center">
                    <p>Error loading profile</p>
                    <p className="text-sm">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-900 text-white p-6 rounded-lg shadow-md w-full md:w-1/3">
            {/* Profile Picture */}
            <div className="flex justify-center mb-4">
                {userData?.picture ? (
                    <img
                        src={userData.picture}
                        alt="User"
                        className="rounded-full w-24 h-24 object-cover border-2 border-blue-500"
                    />
                ) : (
                    <div className="rounded-full w-24 h-24 bg-blue-600 flex items-center justify-center text-2xl font-bold">
                        {getInitials(userData?.name)}
                    </div>
                )}
            </div>

            {/* User Info */}
            <h2 className="text-xl font-semibold text-center mb-2">
                {userData?.name || 'Anonymous User'}
            </h2>
            
            {/* Job Title & Company */}
            {userData?.jobTitle && (
                <div className="text-center text-blue-400 text-sm mb-2">
                    {userData.jobTitle} {userData?.company && `at ${userData.company}`}
                </div>
            )}
            
            {/* Bio */}
            {userData?.bio && (
                <p className="text-gray-300 text-sm text-center mb-4 italic">
                    "{userData.bio}"
                </p>
            )}
            
            <div className="flex items-center justify-center text-gray-400 text-sm mb-4">
                <Mail size={16} className="mr-2" />
                <p>{userData?.email || 'No email provided'}</p>
            </div>

            <div className="mt-4 space-y-2 text-sm text-gray-300">
                {/* Phone */}
                {userData?.phone && (
                    <div className="flex items-center">
                        <Phone size={16} className="mr-2" />
                        <span>{userData.phone}</span>
                    </div>
                )}
                
                {/* Location */}
                {(userData?.location?.city || userData?.location?.country) && (
                    <div className="flex items-center">
                        <MapPin size={16} className="mr-2" />
                        <span>
                            {userData.location.city}
                            {userData.location.city && userData.location.country && ', '}
                            {userData.location.country}
                        </span>
                    </div>
                )}
                
                {/* Experience */}
                {userData?.experience && (
                    <div className="flex items-center">
                        <Briefcase size={16} className="mr-2" />
                        <span><strong>Experience:</strong> {userData.experience}</span>
                    </div>
                )}
                
                {/* Education */}
                {userData?.education?.degree && (
                    <div className="flex items-center">
                        <GraduationCap size={16} className="mr-2" />
                        <span>
                            {userData.education.degree}
                            {userData.education.institution && ` - ${userData.education.institution}`}
                        </span>
                    </div>
                )}
                
                <div className="flex items-center">
                    <User size={16} className="mr-2" />
                    <span><strong>User ID:</strong> {userData?._id?.slice(-6) || 'N/A'}</span>
                </div>
                
                <div className="flex items-center">
                    <Calendar size={16} className="mr-2" />
                    <span><strong>Member since:</strong> {formatMemberSince(userData?.createdAt)}</span>
                </div>
            </div>

            {/* Social Links */}
            {userData?.socialLinks && Object.values(userData.socialLinks).some(link => link) && (
                <div className="mt-4">
                    <h4 className="text-sm font-semibold mb-2">Social Links</h4>
                    <div className="flex space-x-3">
                        {userData.socialLinks.linkedin && (
                            <a href={userData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                                <Linkedin size={18} />
                            </a>
                        )}
                        {userData.socialLinks.github && (
                            <a href={userData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-300">
                                <Github size={18} />
                            </a>
                        )}
                        {userData.socialLinks.twitter && (
                            <a href={userData.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                                <Twitter size={18} />
                            </a>
                        )}
                        {userData.socialLinks.portfolio && (
                            <a href={userData.socialLinks.portfolio} target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300">
                                <Globe size={18} />
                            </a>
                        )}
                    </div>
                </div>
            )}

            {/* Skills */}
            {userData?.skills && userData.skills.length > 0 && (
                <div className="mt-4">
                    <h4 className="text-sm font-semibold mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-1">
                        {userData.skills.slice(0, 6).map((skill, index) => (
                            <span key={index} className="bg-blue-600 text-xs px-2 py-1 rounded">
                                {skill}
                            </span>
                        ))}
                        {userData.skills.length > 6 && (
                            <span className="text-xs text-gray-400">+{userData.skills.length - 6} more</span>
                        )}
                    </div>
                </div>
            )}

            {/* Account Type Badge & Edit Button */}
            <div className="mt-4 text-center space-y-2">
                <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-xs">
                    {userData?.name ? 'Active Member' : 'Guest User'}
                </span>
                
                <button
                    onClick={() => setShowEditForm(true)}
                    className="block w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded text-sm transition"
                >
                    Edit Profile
                </button>
            </div>
            
            {/* Edit Form Modal */}
            {showEditForm && (
                <ProfileEditForm
                    userData={userData}
                    onClose={() => setShowEditForm(false)}
                    onSave={handleEditSuccess}
                />
            )}
        </div>
    );
};

export default UserInfoCard;
