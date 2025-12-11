
import client, { setAuthToken } from '../utils/strapi';

export const loginUser = async (identifier, password) => {
    try {
        // 1. Authenticate with Strapi
        console.log(`Attempting login for identifier: "${identifier}"`);
        const response = await client.fetch('auth/local', {
            method: 'POST',
            body: JSON.stringify({ identifier, password }),
            headers: { 'Content-Type': 'application/json' }
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || 'Login failed');
        }

        const { jwt, user } = await response.json();

        // 2. Set auth token for subsequent requests
        setAuthToken(jwt);

        // 3. Fetch full user details including populated relations
        const fullUser = await client.fetch('users/me?populate=*').then(res => res.json());

        // 4. Determine role (check if user has a doctor profile)
        let role = 'patient';
        let doctorId = null;

        // Check if user has a doctor relation
        if (fullUser.doctor) {
            role = 'doctor';
            doctorId = fullUser.doctor.id || fullUser.doctor;
        }

        // If doctor, verify
        if (role === 'doctor' && doctorId) {
            try {
                // Using collection to verify doctor exists
                const doctorResponse = await client.collection('doctors').findOne(doctorId);
                console.log('Doctor profile loaded:', doctorResponse);
                localStorage.setItem('doctorId', doctorId);
            } catch (err) {
                console.warn('Could not fetch doctor profile:', err);
            }
        }

        return {
            user: fullUser,
            jwt,
            role,
            doctorId,
        };
    } catch (error) {
        console.error('Login error:', error);
        if (error.response && typeof error.response.json === 'function') {
            try {
                const errorData = await error.response.json();
                throw new Error(errorData.error?.message || error.message);
            } catch (jsonError) {
                if (jsonError.message !== error.message) throw jsonError;
            }
        }
        throw error;
    }
};

export const registerUser = async (userData) => {
    try {
        const { username, email, password, role, department } = userData;

        // 1. Register user with Strapi
        const response = await client.fetch('auth/local/register', {
            method: 'POST',
            body: JSON.stringify({ username, email, password }),
            headers: { 'Content-Type': 'application/json' }
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || 'Registration failed');
        }

        const { jwt, user } = await response.json();
        setAuthToken(jwt);

        // 2. If doctor, create doctor profile
        if (role === 'doctor') {
            const deptMap = {
                'Cardiology': 4,
                'Pediatrics': 10,
                'Neurology': 6,
                'General Medicine': 12,
                'Ophthalmology': 7,
                'Dermatology': 8,
                'Orthopedics': 9,
            };

            const departmentId = deptMap[department] || 4;
            const defaultImageId = 12;

            // Create doctor profile
            const doctorPayload = {

                name: username,
                mail: email,
                specialty: department,
                credential: 'MBBS',
                password: password,
                // image: defaultImageId, // Removed to avoid 400 error if image 12 is missing. Frontend has fallback.
                publishedAt: new Date(), // Automatically publish the doctor profile

            };

            const createdDoctor = await client.collection('doctors').create(doctorPayload);
            // Strapi client V5 might return data inside .data or directly. 
            // V4 usually returned { data: { id: ... } } for create.
            const doctorData = createdDoctor.data || createdDoctor;
            const doctorId = doctorData.id;

            console.log("Doctor created with ID:", doctorId);
            await client.fetch(`users/${user.id}`, {
                method: 'PUT',
                body: JSON.stringify({ doctor: doctorId }),
                headers: { 'Content-Type': 'application/json' }
            });


            try {

                await client.collection('doctors').update(doctorId, {
                    department: departmentId
                });
            } catch (err) {
                console.warn('Failed to link department:', err);
            }

            localStorage.setItem('doctorId', doctorId);

            return {
                user: { ...user, doctor: doctorId },
                jwt,
                role: 'doctor',
                doctorId,
            };
        }

        return {
            user,
            jwt,
            role: 'patient',
            doctorId: null,
        };
    } catch (error) {
        console.error('Registration error:', error);
        // Attempt to extract Strapi error message if available
        if (error.response && typeof error.response.json === 'function') {
            try {
                const errorData = await error.response.json();
                throw new Error(errorData.error?.message || error.message);
            } catch (jsonError) {
                // If parsing fails, throw original or simple error
                if (jsonError.message !== error.message) throw jsonError; // threw the new parsed error
            }
        }
        throw error;
    }
};

/**
 * Check if user is authenticated
 * @returns {Promise<boolean>}
 */
export const checkAuth = async () => {
    const token = localStorage.getItem('authToken');
    if (!token) return false;

    try {
        setAuthToken(token);
        const res = await client.fetch('users/me?populate=*');
        if (!res.ok) throw new Error();
        return true;
    } catch (error) {
        // Token is invalid
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        return false;
    }
};

/**
 * Logout user
 */
export const logoutUser = () => {
    setAuthToken(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('doctorId');
};
