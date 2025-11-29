import axios, { AxiosInstance } from "axios";
import { toast } from 'react-toastify';

import { BOOKING } from "@/utils/constants";
import { Booking } from "@/types/booking";


const API_URI = process.env.NEXT_PUBLIC_API_BASE_URL;


const axiosInstance: AxiosInstance = axios.create({
    baseURL: API_URI,
});


export const handleAxiosError = (error: unknown) => {
    if (axios.isAxiosError(error)) {
        console.error("Axios Error:", error.response?.data?.message);
        toast.error(error.response?.data?.message || "API Error");
    } else {
        console.error("Unexpected Error:", error);
        toast.error("Something went wrong. Please try again.");
    }
};

const createBooking = async (bookingData: Booking) => {
    try {
        const response = await axiosInstance.post(`${BOOKING}/`, bookingData);
        return response.data;
    } catch (error: unknown) {
        handleAxiosError(error)
    }
};

const listBooking = async () => {
    try {
        const response = await axiosInstance.get(`${BOOKING}/`);
        return response.data;
    } catch (error: unknown) {
        handleAxiosError(error)
    }
};


const bookingApi = { createBooking, listBooking };


export default bookingApi;