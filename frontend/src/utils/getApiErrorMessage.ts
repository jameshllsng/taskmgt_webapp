import axios from "axios";

type ApiErrorData = {
  message?: string;
};

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError<ApiErrorData>(error)) {
    return error.response?.data?.message ?? fallback;
  }
  return fallback;
};
