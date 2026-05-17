import axios from "axios";

const API_URL = "http://localhost:3000/products";

export const fetchProducts = async (params: any) => {
    const { data } = await axios.get(API_URL, { params });
    return data;
};