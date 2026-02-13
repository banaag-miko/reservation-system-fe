import { useMutation, useQueryClient } from "@tanstack/react-query";
import { confirmReservation } from "../services";

export const useConfirmReservation = () => {
    const queryClient = useQueryClient();
    const { mutateAsync, isPending, isError, error } = useMutation({
        mutationKey: ["confirmReservation"],
        mutationFn: confirmReservation,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["reservations"] });
        },
    });
    return { confirmReservation: mutateAsync, isPending, isError, error };
}