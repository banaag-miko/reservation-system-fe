import { apiClient, ApiError } from "@/lib/http/axios.client"
import { Reservation } from "../types";
import { ApiResponse, IQueryParams, PaginatedApiResponse } from "@/lib/@types";
import { PinFormData } from "../schemas";


export const fetchReservations = async (params: IQueryParams): Promise<PaginatedApiResponse<Reservation>> => {
    try {
        const data = await apiClient.get<PaginatedApiResponse<Reservation>>("/reservations", { params });
        return data;
    } catch (error) {
        throw error;
    }

}

export const confirmReservation = async (pin: PinFormData): Promise<ApiResponse<ReservationResponse>> => {
    try {
        const response = await apiClient.post<ApiResponse<ReservationResponse>, PinFormData>("/reservations/confirm", { pinCode: pin.pinCode });
        return response;
    } catch (error) {
        throw error as ApiError;
    }
}