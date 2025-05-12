import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL;


// Function to fetch directories for FileStructure
export const fetchDirectories = async (filename:string) => {
	try {
		const response = await axios.get(`${API_BASE_URL}/directories/${filename}`);
		return response.data; // Return the fetched data
	} catch (err) {
		console.error('Error fetching directories:', err);
		throw err; // Re-throw the error for the caller to handle
	}
};
