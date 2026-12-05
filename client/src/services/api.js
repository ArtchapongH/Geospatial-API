import axios from "axios";

const API_URL = process.env.VITE_API_URL;

export const fetchPoints = async() => {
    try{
        const response = await axios.get(`${API_URL}/api/tha_admin`);

        return response.data;
    }catch(error){
        console.error("Error fetching points:", error);
        throw error;
    }
   
}