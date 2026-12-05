import axios from "axios";

// Create React App only inlines REACT_APP_* variables at build time.
// On Vercel the API is served from the same origin at /api.
const API_URL = process.env.REACT_APP_API_URL || "";

export const fetchPoints = async () => {
    try {
        const response = await axios.get(`${API_URL}/api/tha_admin`);
        return response.data;
    } catch (error) {
        console.error("Error fetching points:", error);
        throw error;
    }
};
