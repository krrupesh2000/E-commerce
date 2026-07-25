import axios from "axios";

const BaseUrl = "https://api.escuelajs.co/api/v1";

export const getAllCategories = async () => {
  const url = `${BaseUrl}/categories`;
  try {
    const { data } = await axios.get(url);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }
};
