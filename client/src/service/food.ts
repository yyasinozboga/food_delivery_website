import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { IFood, IFoodData } from "../types";
import api from "./axios";

const foodService = {
  create: (body: IFoodData) =>
    api.post<IFood>("foods/partner", body, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  get: () => api.get<IFood[]>("foods/partner"),
};

export const useCreateFood = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["foods"],
    mutationFn: foodService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["foods"] });
    },
  });
};

export const useGetFoods = () => {
  const { isPending, error, data } = useQuery({
    queryKey: ["restaurant"],
    queryFn: foodService.get,
  });

  return { isPending, error, foods: data };
};
