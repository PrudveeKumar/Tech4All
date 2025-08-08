import { useAuth } from '../../context/AuthContext';
import useUserProfile from '../../hooks/useUserProfile';
import { Calendar, Mail, User, Loader, MapPin, Phone, Briefcase, GraduationCap, Github, Linkedin, Globe, Twitter } from 'lucide-react';
import { useState } from 'react';
import ProfileEditForm from './ProfileEditForm';

const UserInfoCard = () => {
    const { user } = useAuth();
    const { profile, loading, error, fetchProfile } = useUserProfile();
    const [showEditForm, setShowEditForm] = useState(false);

    const userData = profile || user;

    const formatMemberSince = (createdAt) => {
        if (!createdAt) return '2025';
        try {
            return new Date(createdAt).getFullYear();
        } catch {
            return '2025';
        }
    };

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    const handleEditSuccess = () => {
        fetchProfile();
    };

    if (loading) {
        return (
            <div className="bg-white p-6 rounded-2xl shadow-sm w-full md:w-1/3 flex items-center justify-center">
                <Loader className="animate-spin text-red-500" size={28} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-white p-6 rounded-2xl shadow-sm w-full md:w-1/3">
                <div className="text-red-500 text-center">
                    <p className="font-medium">Error loading profile</p>
                    <p className="text-sm">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-sm transition-all duration-300 border border-gray-100">
            
            {/* Profile Picture */}
            <div className="flex justify-center mb-4">
                {userData?.picture ? (
                    <img
                        src={userData.picture}
                        alt="User"
                        className="rounded-full w-28 h-28 object-cover border-2 border-red-400 shadow-sm"
                    />
                ) : (
                    <div className="rounded-full w-28 h-28 bg-red-400 flex items-center justify-center text-2xl font-bold text-white shadow-sm">
                        {getInitials(userData?.name)}
                    </div>
                )}
            </div>

            {/* Name */}
            <h2 className="text-xl font-semibold text-center mb-1">
                {userData?.name || 'Anonymous User'}
            </h2>

            {/* Job Title */}
            {userData?.jobTitle && (
                <p className="text-center text-gray-500 text-sm mb-3">
                    {userData.jobTitle} {userData?.company && `at ${userData.company}`}
                </p>
            )}

            {/* Bio */}
            {userData?.bio && (
                <p className="text-gray-600 text-sm text-center mb-5 italic">
                    "{userData.bio}"
                </p>
            )}

            {/* Contact */}
            <div className="flex items-center justify-center text-gray-600 text-sm mb-5">
                <Mail size={16} className="mr-2 text-red-500" />
                <p>{userData?.email || 'No email provided'}</p>
            </div>

            {/* Additional Info */}
            <div className="mt-2 space-y-3 text-sm border-t pt-4 border-gray-100">
                {userData?.phone && (
                    <InfoItem icon={<Phone size={16} />} text={userData.phone} />
                )}
                {(userData?.location?.city || userData?.location?.country) && (
                    <InfoItem 
                        icon={<MapPin size={16} />} 
                        text={`${userData.location.city || ''}${userData.location.city && userData.location.country ? ', ' : ''}${userData.location.country || ''}`} 
                    />
                )}
                {userData?.experience && (
                    <InfoItem icon={<Briefcase size={16} />} text={`Experience: ${userData.experience}`} />
                )}
                {userData?.education?.degree && (
                    <InfoItem 
                        icon={<GraduationCap size={16} />} 
                        text={`${userData.education.degree}${userData.education.institution ? ` - ${userData.education.institution}` : ''}`} 
                    />
                )}
                <InfoItem icon={<User size={16} />} text={`User ID: ${userData?._id?.slice(-6) || 'N/A'}`} />
                <InfoItem icon={<Calendar size={16} />} text={`Member since: ${formatMemberSince(userData?.createdAt)}`} />
            </div>

            {/* Social Links */}
            {userData?.socialLinks && Object.values(userData.socialLinks).some(link => link) && (
                <div className="mt-5 border-t pt-4 border-gray-100">
                    <h4 className="text-sm font-semibold mb-2">Social Links</h4>
                    <div className="flex space-x-4">
                        <SocialIcon href={userData.socialLinks.linkedin} icon={<Linkedin size={18} />} />
                        <SocialIcon href={userData.socialLinks.github} icon={<Github size={18} />} />
                        <SocialIcon href={userData.socialLinks.twitter} icon={<Twitter size={18} />} />
                        <SocialIcon href={userData.socialLinks.portfolio} icon={<Globe size={18} />} />
                    </div>
                </div>
            )}

            {/* Skills */}
            {userData?.skills && userData.skills.length > 0 && (
                <div className="mt-5 border-t pt-4 border-gray-100">
                    <h4 className="text-sm font-semibold mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                        {userData.skills.slice(0, 6).map((skill, index) => (
                            <span key={index} className="bg-red-50 text-red-700 text-xs px-2 py-1 rounded-full">
                                {skill}
                            </span>
                        ))}
                        {userData.skills.length > 6 && (
                            <span className="text-xs text-gray-400">+{userData.skills.length - 6} more</span>
                        )}
                    </div>
                </div>
            )}

            {/* Badge & Edit Button */}
            <div className="mt-6 text-center space-y-3">
                <span className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-sm">
                    {userData?.name ? 'Active Member' : 'Guest User'}
                </span>
                <button
                    onClick={() => setShowEditForm(true)}
                    className="block w-full bg-gray-50 hover:bg-gray-100 text-gray-800 py-2 px-4 rounded-lg text-sm font-medium transition"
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

// Small components for cleaner JSX
const InfoItem = ({ icon, text }) => (
    <div className="flex items-center text-gray-600">
        <span className="mr-2 text-red-500">{icon}</span>
        <span>{text}</span>
    </div>
);

const SocialIcon = ({ href, icon }) =>
    href ? (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-red-500 transition"
        >
            {icon}
        </a>
    ) : null;

export default UserInfoCard;
