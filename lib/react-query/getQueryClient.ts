import { cache } from "react";
import { QueryClient } from "@tanstack/react-query";
import { queryDefaults } from "./config";
export const getQueryClient = cache(() => {
  return new QueryClient({
    defaultOptions: queryDefaults,
  });
});
