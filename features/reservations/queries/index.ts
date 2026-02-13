import { IQueryParams } from "@/lib/@types";
import { useQuery } from "@tanstack/react-query";
import { fetchReservations } from "../services";


export const useFetchReservations = (params: IQueryParams) => {
    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ["reservations", JSON.stringify(params)],
        queryFn: () => fetchReservations(params),
        retry: false,
        enabled: !!params,
        staleTime: 30000,
        refetchInterval: 30000,
    });
    return { data, isLoading, isError, error, refetch };
};