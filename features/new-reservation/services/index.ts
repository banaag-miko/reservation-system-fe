import { ApiResponse } from "@/lib/@types";
import { ReservationFormData } from "../schemas";
import { apiClient } from "@/lib/http/axios.client";


export const createReservation = async (data: ReservationFormData): Promise<ApiResponse<ReservationResponse>> => {
    try {
        const response = await apiClient.post<ApiResponse<ReservationResponse>, ReservationFormData>("/reservations", data);
        return response;
    } catch (error) {
        throw error;
    }
}