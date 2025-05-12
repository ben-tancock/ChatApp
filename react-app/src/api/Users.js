import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Function to fetch users
export const fetchUsers = async () => {
  await delay(10000);
  try {
    const response = await axios.get('http://localhost:5000/api/users');
    console.log("RESPONSE!!!");
    return response.data; // Return the fetched data
  } catch (err) {
    console.error("Error fetching users:", err);
    throw err; // Re-throw the error for the caller to handle
  }
};