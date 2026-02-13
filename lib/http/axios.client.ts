import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from "axios";

export type ApiError = {
  status?: number;
  message: string;
  url?: string;
  method?: string;
};

const toApiError = (error: unknown): ApiError => {
  if (axios.isAxiosError(error)) {
    return {
      status: error.response?.status,
      message: error.response?.data?.message || error.message || "Request failed",
      url: error.config?.url,
      method: error.config?.method?.toUpperCase(),
    };
  }
  return { message: (error as Error)?.message ?? "Unknown error" };
};

export function createApi(baseURL: string) {
  const instance: AxiosInstance = axios.create({
    baseURL,
    timeout: 20_000,
    headers: { Accept: "application/json" },
  });

  const resolveData = async <T>(request: Promise<any>): Promise<T> => {
    try {
      const response = await request;
      return response.data;
    } catch (err) {
      throw toApiError(err);
    }
  };

  return {
    instance,
    get: <T>(url: string, config?: AxiosRequestConfig) =>
      resolveData<T>(instance.get<T>(url, config)),
    post: <T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) =>
      resolveData<T>(instance.post<T>(url, body, config)),
    put: <T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) =>
      resolveData<T>(instance.put<T>(url, body, config)),
    patch: <T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) =>
      resolveData<T>(instance.patch<T>(url, body, config)),
    del: <T>(url: string, config?: AxiosRequestConfig) =>
      resolveData<T>(instance.delete<T>(url, config)),
  };
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

export const apiClient = createApi(BASE_URL);
