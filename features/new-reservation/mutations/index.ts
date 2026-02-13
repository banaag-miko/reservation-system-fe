import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createReservation } from "../services";
import { ReservationFormData } from "../schemas";
import { ApiResponse } from "@/lib/@types";

export const useCreateReservation = () => {
    const queryClient = useQueryClient();
    const { mutateAsync, isPending, isError, error } = useMutation<ApiResponse<ReservationResponse>, Error, ReservationFormData>({
        mutationKey: ["createReservation"],
        mutationFn: createReservation,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["reservations"] });
        },
    });
    return { createReservation: mutateAsync, isPending, isError, error };
}