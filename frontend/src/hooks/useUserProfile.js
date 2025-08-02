import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const useUserProfile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user, updateUser } = useAuth();

    const fetchProfile = useCallback(async () => {
        if (!user?.token) {
            console.log('No token available:', user);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            console.log('Fetching profile with token:', user.token?.substring(0, 20) + '...');
            
            const response = await axios.get('http://localhost:5000/api/users/profile', {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            });
            
            console.log('Profile fetched successfully:', response.data);
            setProfile(response.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching profile:', err);
            console.error('Error response:', err.response?.data);
            console.error('Error status:', err.response?.status);
            setError(err.response?.data?.message || 'Failed to fetch profile');
        } finally {
            setLoading(false);
        }
    }, [user?.token]); // Move dependency here

    const updateProfile = useCallback(async (updatedData) => {
        if (!user?.token) {
            throw new Error('No authentication token');
        }

        try {
            const response = await axios.put('http://localhost:5000/api/users/profile', updatedData, {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            });
            
            setProfile(response.data);
            updateUser(response.data); // Update auth context
            return response.data;
        } catch (err) {
            console.error('Error updating profile:', err);
            throw err;
        }
    }, [user?.token, updateUser]);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]); // Use fetchProfile as dependency instead

    return {
        profile,
        loading,
        error,
        fetchProfile,
        updateProfile
    };
};

export default useUserProfile;
